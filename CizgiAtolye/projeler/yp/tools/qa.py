import asyncio,sys,json
from playwright.async_api import async_playwright
JS=r"""(t)=>{render(t);const R=e=>{if(!e)return null;let v=e;while(v&&v.tagName!=='svg'){if(getComputedStyle(v).display==='none'||v.getAttribute('opacity')==='0')return null;v=v.parentElement}const r=e.getBoundingClientRect();return r.width*r.height>4?{l:r.left,t:r.top,r:r.right,b:r.bottom}:null};
const U=ids=>{let a=null;ids.forEach(i=>{const r=R(document.getElementById(i));if(!r)return;a=a?{l:Math.min(a.l,r.l),t:Math.min(a.t,r.t),r:Math.max(a.r,r.r),b:Math.max(a.b,r.b)}:r});return a};
const F={Pofi:[['PeyeL','PeyeR','PeyesClosed','PeyesHappy'],'slotP'],Pitir:[['TeyeS','TeyeC','TeyeH'],'slotT'],Fistik:[['Dew0','Dew1','Deh0','Deh1','Dec0','Dec1'],'slotD'],Mirmir:[['cEyeL','cEyeR'],'slotC']};
const host=[...$('stageChars').children,...$('stageFront').children].map(c=>c.id);const out=[];
const ov=(f,c)=>{const w=Math.min(f.r,c.r)-Math.max(f.l,c.l),h=Math.min(f.b,c.b)-Math.max(f.t,c.t);return w>0&&h>0?w*h/((f.r-f.l)*(f.b-f.t)):0};
for(const k in F){const f=U(F[k][0]);if(!f)continue;const cx=(f.l+f.r)/2,cy=(f.t+f.b)/2;
 const vis=f.r>0&&f.l<1080&&f.b>0&&f.t<1920;if(vis&&(f.l<0||f.r>1080||f.t<330||f.b>1920))out.push(k+' KENAR');if(!vis)continue;
 const cov=[['ALTYAZI',R($('capBox'))],['BASLIK',R($('ttl'))],['ENDC',R($('endC'))]];[...$('fx').children].forEach((c,i)=>cov.push(['fx'+i,R(c)]));
 const my=host.indexOf(F[k][1]);host.forEach((id,i)=>{if(i<=my)return;if(id==='robot')return;
  if(id==='rbFront'){cov.push(['robot',R($('rbFront'))]);return}
  const bodyId={slotP:'PfaceClip',slotT:'Tfront',slotD:'Dbody',slotC:'catHead',slotB:'ballG'}[id];const b=R($(bodyId));if(b){const sh={l:b.l+(b.r-b.l)*.1,r:b.r-(b.r-b.l)*.1,t:b.t+(b.b-b.t)*.1,b:b.b};cov.push([id,sh])}
  [...$(id).querySelectorAll('circle[id$="handL"],circle[id$="handR"]')].forEach(h=>cov.push([h.id,R(h)]))});
 const myh={Pofi:['PhandL','PhandR'],Pitir:['ThandL','ThandR']}[k]||[];myh.forEach(h=>{const r=R($(h));if(r&&my>=0)cov.push(['own:'+h,r])});
 for(const [n,c] of cov){if(!c)continue;const o=ov(f,c);if(o>.12)out.push(k+' <- '+n)}}
return out}"""
async def main():
    st=float(sys.argv[1]) if len(sys.argv)>1 else .2
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto('file:///home/claude/ts/ts.html');D=await pg.evaluate('D')
        hits={};t=0
        while t<D:
            for h in await pg.evaluate(JS,t):hits.setdefault(h,[]).append(round(t,1))
            t+=st
        await br.close()
    for k,ts in sorted(hits.items(),key=lambda x:x[1][0]):
        rng=[];a=b=ts[0]
        for x in ts[1:]:
            if x-b>st*1.5:rng.append((a,b));a=x
            b=x
        rng.append((a,b));print(k,' '.join(f'{a}-{b}' for a,b in rng))
    if not hits:print('TEMIZ')
asyncio.run(main())
