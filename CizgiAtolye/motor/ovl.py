import asyncio,json,sys
from playwright.async_api import async_playwright
JS='''(a)=>{const out=[];for(let t=a[0];t<a[1];t+=a[2]){render(t);const sc=sceneOut(t);const o=POSC;
 const bb={};for(const k of ['P','T','B','D','C','N']){if(!o[k].vis)continue;const e=$('slot'+k);if(e.style.display==='none')continue;const r=e.getBoundingClientRect();if(r.width<5)continue;bb[k]=[r.left,r.top,r.right,r.bottom]}
 const ks=Object.keys(bb);const iss=[];
 for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const A=bb[ks[i]],B=bb[ks[j]];const w=Math.min(A[2],B[2])-Math.max(A[0],B[0]),h=Math.min(A[3],B[3])-Math.max(A[1],B[1]);if(w>0&&h>0){const ar=Math.min((A[2]-A[0])*(A[3]-A[1]),(B[2]-B[0])*(B[3]-B[1]));const f=w*h/ar;
  const sr=Math.max(o[ks[i]].s,o[ks[j]].s)/Math.max(.01,Math.min(o[ks[i]].s,o[ks[j]].s));const dz=sr>1.35?999:sc.zk&&sc.zk[ks[i]]!=null&&sc.zk[ks[j]]!=null?Math.abs(sc.zk[ks[i]]-sc.zk[ks[j]]):0;if(f>.3&&dz<100)iss.push(ks[i]+ks[j]+':'+f.toFixed(2))}}
 for(const k of ['P','T']){if(!bb[k])continue;const A=bb[k];if(A[0]<-20||A[2]>1940)iss.push(k+':EDGE')}
 if(iss.length)out.push([+t.toFixed(2),sc.name,iss.join(' ')])}return out}'''
async def main():
    a=[float(x) for x in sys.argv[1:4]]
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1920,'height':1080})
        await pg.goto('file:///home/claude/lv/index.html')
        r=await pg.evaluate(JS,a);await br.close()
    # birleştir aralıklar
    cur=None
    for t,n,s in r:
        key=n+' '+' '.join(sorted(x.split(':')[0] for x in s.split()))
        if cur and cur[2]==key and t-cur[1]<=a[2]*1.5:cur[1]=t
        else:
            if cur:print(f"{cur[0]:.1f}-{cur[1]:.1f} {cur[2]}")
            cur=[t,t,key]
    if cur:print(f"{cur[0]:.1f}-{cur[1]:.1f} {cur[2]}")
asyncio.run(main())
