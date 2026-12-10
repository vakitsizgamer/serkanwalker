"""Otomatik kadraj kontrolü (3D oda sahneleri: ss, ss2...).
Her karakterin ekrandaki GERÇEK kutusunu (DOM getBoundingClientRect) ölçer ve
  - üst üste binme (iki karakterin GERÇEKTEN boyanmış pikselleri > ~1600 px² kesişiyorsa)
  - kenardan kesilme (kutunun %20'den fazlası kadraj dışında)
  - telefonda küçük kalma (Pofi/Pıtır boyu < 230 px)
durumlarını zaman aralığı olarak raporlar.
Sahnede kopya karakter varsa sayfa window.QA_SLOTS={anahtar:id} tanımlar, onlar da denetlenir.
Kullanım: python3 qa3d.py <proje_klasörü> [adım=0.25] [izinli aralıklar 'T-B:24.7-31,P-T:0-1']
"""
import sys, os, json, asyncio
from playwright.async_api import async_playwright
D = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
STEP = float(sys.argv[2]) if len(sys.argv) > 2 else .25
ALLOW = []
if len(sys.argv) > 3:
    for a in sys.argv[3].split(','):
        pr, rng = a.split(':'); t0, t1 = map(float, rng.split('-')); ALLOW.append((set(pr.split('-')), t0, t1))
CH = os.environ.get('CHROMIUM', '/opt/pw-browsers/chromium')
SLOTS = {'P': 'slotP', 'T': 'slotT', 'B': 'slotB', 'N': 'slotN', 'D': 'slotD', 'C': 'slotC'}
NAME = {'P': 'Pofi', 'T': 'Pıtır', 'B': 'Bıdık', 'N': 'Dino', 'D': 'Fıstık', 'C': 'Mırmır'}
JS = """(t)=>{render(t);const SL=Object.assign(%s,window.QA_SLOTS||{});const r={};for(const [k,id] of Object.entries(SL)){const e=document.getElementById(id);if(!e||e.style.display==='none'){continue}
 let L=1e9,T=1e9,R=-1e9,B=-1e9;for(const c of e.children){if((c.id||'').startsWith('sh')||(c.getAttribute('fill')||'').includes('shadow'))continue;if(c.style&&c.style.display==='none')continue;const b=c.getBoundingClientRect();if(b.width<2)continue;L=Math.min(L,b.left);T=Math.min(T,b.top);R=Math.max(R,b.right);B=Math.max(B,b.bottom)}
 if(R>L)r[k]=[L,T,R,B]}
 const ov={};const ks=Object.keys(r);const owner=(el)=>{for(const k of ks){const q=document.getElementById(SL[k]);if(q&&q.contains(el))return k}return null};
 for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=r[ks[i]],b=r[ks[j]];const x0=Math.max(a[0],b[0],0),x1=Math.min(a[2],b[2],1080),y0=Math.max(a[1],b[1],0),y1=Math.min(a[3],b[3],1920);if(x1-x0<4||y1-y0<4)continue;
  let n=0;for(let x=x0+5;x<x1;x+=10)for(let y=y0+5;y<y1;y+=10){const es=document.elementsFromPoint(x,y);let A=false,Bq=false;for(const e of es){if((e.id||'').startsWith('sh')||(e.getAttribute&&(e.getAttribute('fill')||'').includes('shadow')))continue;const o=owner(e);if(o===ks[i])A=true;else if(o===ks[j])Bq=true}if(A&&Bq)n++}
  if(n*100>1600)ov[ks[i]+'|'+ks[j]]=n*100}
 return {r,ov}}""" % json.dumps(SLOTS)

def merge(ts):
    out = []
    for t in ts:
        if out and t - out[-1][1] <= STEP * 1.5: out[-1][1] = t
        else: out.append([t, t])
    return out

async def main():
    dur = json.load(open(os.path.join(D, 'data.json')))['D']
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=CH)
        pg = await br.new_page(viewport={'width': 1080, 'height': 1920})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + os.path.join(D, 'index.html')); await pg.wait_for_timeout(500)
        issues = {}
        t = 0.0
        while t < dur - .5:
            res = await pg.evaluate(JS, t); r = res['r']
            for k, a in r.items():
                aw, ah = a[2] - a[0], a[3] - a[1]
                vis_w = max(0, min(a[2], 1080) - max(a[0], 0))
                if a[1] < 1900 and vis_w < aw * .8 and vis_w > 0: issues.setdefault(f'{NAME.get(k,k)} kenardan kesik', []).append(t)
                if k in ('P','T','Q','TM','TA') and 0 < vis_w and ah < 230: issues.setdefault(f'{NAME.get(k,k)} telefonda küçük', []).append(t)
            for pr, area in res['ov'].items():
                a, b = pr.split('|')
                if not any({a, b} == s_ and t0 <= t <= t1 for s_, t0, t1 in ALLOW):
                    issues.setdefault(f'{NAME.get(a,a)} + {NAME.get(b,b)} üst üste', []).append(t)
            t = round(t + STEP, 3)
        await br.close()
    print('JS hataları:', errs[:3] or 'yok')
    if not issues: print('Sorun bulunmadı.')
    for k, ts in sorted(issues.items(), key=lambda x: -len(x[1])):
        print(f'{k}: ' + ', '.join(f'{a:.2f}' if a == b else f'{a:.2f}-{b:.2f}' for a, b in merge(ts)))

asyncio.run(main())
