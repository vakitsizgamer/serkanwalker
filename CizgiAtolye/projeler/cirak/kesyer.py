# kesmeden hemen önceki / sonraki karede yerinden sıçrayan kişi (yer değişimi kesmeyle aynı karede olmalı)
from playwright.sync_api import sync_playwright
JS='''()=>{const o=[],ids=Object.keys(CAST),p=(id,f)=>{try{const q=track(id,f/60);return [q.x||0,q.y||0]}catch(e){return [0,0]}},d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ks=[...new Set(SHOTS.map(s=>Math.ceil(s.t*60-1e-6)))];ks.forEach(c=>{if(c<4||c>D*60-5)return;ids.forEach(id=>{
 const a=[-4,-3,-2,-1,0,1,2,3].map(k=>p(id,c+k)),v=i=>d(a[i+1],a[i]);
 if(Math.abs(v(2)-v(1))>5&&v(2)>5)o.push([(c/60).toFixed(3),'once',id,v(1).toFixed(0),v(2).toFixed(0)]);
 if(Math.abs(v(4)-v(5))>5&&v(4)>5)o.push([(c/60).toFixed(3),'sonra',id,v(4).toFixed(0),v(5).toFixed(0)]);})});return o}'''
with sync_playwright() as p:
    import os
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'));r=g.evaluate(JS);b.close()
print(len(r),'sicrama');[print(*q) for q in r]
