# tek karelik sıçrama taraması: canavarın gövdesi/elleri/gözü ve karakterlerin elleri (kesmeler hariç). python3 sicra.py
from playwright.sync_api import sync_playwright
import json
JS='''()=>{const out=[],N=Math.round(DATA.D*60);let p=null,pb=-1;
for(let f=0;f<N;f++){const t=f/60;render(t);const o=TB(t),b=BLKT(t),q={};const s=o.s||1;
 q['canavar gövde']=[o.x,o.a+(HAT(t)&&t<27.56?0:0)];q['canavar açı']=[(o.rot||0)*6,0];q['canavar boy']=[(o.sx||1)*220,(o.sy||1)*400];
 q['canavar sol el']=OKL.elYer(o,0,t);q['canavar sağ el']=OKL.elYer(o,1,t);q['canavar göz']=(o.goz==='acik'||o.goz==='kocaman')?(o.lk||[0,0]).map(v=>v*3):null;
 for(const id of ['T','PA','PH','B','PK'])if(cek(t).v.includes(id)){for(const h of [0,1])q[id+' el'+h]=ELW(id,h,t);const w=track(id,t);q[id+' yer']=[w.x,w.y]}
 const cm=cam(t),W=(x,y)=>[(x-540)/cm.z+cm.x,(cm.gs-y)/cm.z];q['kamera']=[cm.x,cm.z*540];for(const id in CAST){const g=$('slot_'+id)||$({T:'Tfront',B:'slotB',D:'Dbody',N:'slotN',C:'catBody'}[id]||'yok');if(!cek(t).v.includes(id)||!g)continue;const r=g.getBoundingClientRect();if(!r.width)continue;q[id+' çizim üst']=W(r.left+r.width/2,r.top);q[id+' çizim en']=[r.width/cm.z,0]}for(const i of ['Tpup','Dpup0'])if($(i)&&$(i).getBoundingClientRect().width){const r=$(i).getBoundingClientRect();q[i]=W(r.left+r.width/2,r.top+r.height/2)}{const pr=PRD(t);q['perde']=[pr[0]*400,pr[1]*400]}
 if(p&&pb===b)for(const k in q){const a=q[k],c=p[k];if(!a||!c)continue;const d=Math.hypot(a[0]-c[0],a[1]-c[1]);out.push([k,f,d])}
 p=q;pb=b}
return out}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/okul/index.html',timeout=90000)
    r=g.evaluate(JS);b.close()
D={}
print('ölçülen:',', '.join(sorted({k for k,_,_ in r if 'çizim üst' in k})))
for k,f,d in r:D.setdefault(k,{})[f]=d
for k,v in D.items():
    o=[]
    for f,d in v.items():
        n=max(v.get(f-1,0),v.get(f+1,0))
        if d>14 and d>2.6*n+4:o.append(f'{f/60:.2f}({d:.0f})')
    if o:print(k,' '.join(o))
