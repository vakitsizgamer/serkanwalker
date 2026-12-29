# aynı kadrajdan aynı kadraja kesmede yer değiştiren kişiler (sıçramalı kesme): python3 sicra.py
from playwright.sync_api import sync_playwright
J='''()=>{const R=[],ids=['PA','T','O','PH','B','D','N','C'],sc=(id,t)=>{TNOW=t;if(!vis_(id,t))return null;const w=track(id,t),p=scr(w.x,w.y,t);return [p[0]+420,p[1]-840]};
for(const s of SHOTS){const a=s.t-.02,b=s.t+.02;if(a<0||b>D-4)continue;const c=cam(a),d=cam(b),q=d.z/c.z;if(q<.8||q>1.25)continue;const o=[];let ayni=0;
for(const id of ids){const p=sc(id,a),r=sc(id,b);const g=v=>v&&v[0]>-100&&v[0]<2020;if(!g(p)&&!g(r))continue;if(!g(p)||!g(r)){o.push(id+':'+(g(p)?'gitti':'geldi'));continue}const k=Math.hypot(p[0]-r[0],p[1]-r[1]);if(k>70)o.push(id+':'+(r[0]-p[0]|0)+','+(r[1]-p[1]|0));else ayni++}
R.push([s.t.toFixed(2),'z '+c.z.toFixed(2)+'>'+d.z.toFixed(2),'x '+(c.x|0)+'>'+(d.x|0),'set '+(typeof SETI==='function'?SETI(a)+'>'+SETI(b):''),'sabit '+ayni,o.join(' ')].join(' | '))}return R.join('\\n')}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html')
    print(g.evaluate(J));b.close()
