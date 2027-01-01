# olay anlarını olay.json'a yazar (ses miksi için)
import json,os
from playwright.sync_api import sync_playwright
K='tBAS t2 t3b t3c t4 t4m t4n t5 tp t5g t6c t5r t6 t6b t7 t7a t7c t7d t7e t7f t7g t7b t8 t8a t8b t8c t9 t9r t9s t9k t11 tm1 tm1b tm2 tm2b tm3 tm3b tm4 tm4b t11b t12r t12s t12k t12u t12v t12w t12x g1 g2 g3 g4 g5 g6 g7 t14 t14b t13 t13b t13c t13d t13e t13f tSON t4s t4t TIK0 CTL PRC0 PRC1 CEP BKN KRY0 KRY1 TAM0 ELU0 DSP TUT_ KPT HRT TLA TLT MSA HLC KPG AT1 AT2 ITM KIR ASL TUTK CK CKS CTA AYK KC7 KPA ADM KUC DOS GNS KS3 TVN DON ORM ORM1 KZL AL0 AL1 BLH PTL DIZ HCL BOL ELE PAR KPY KPV LNK YLD0 YLD1 SY3 HVF PRB GZA YTK TELS'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'))
    json.dump(g.evaluate('()=>({'+','.join(K)+',SNKL:Array.from({length:7},(_,i)=>SNK(i)),SETS:SETT,TCK:(()=>{const o=[];let p=null;for(let i=Math.round(TIK0*60)-2;i<PAR*60;i++){const f=Math.floor(SNY(i/60));if(p!==null&&f<p)o.push(i/60);p=f}return o})(),SHT:SHOTS.map(s=>s.t)})'),open('olay.json','w'));b.close()
