# olay anlarını olay.json'a yazar (ses miksi için)
import json,os
from playwright.sync_api import sync_playwright
K='t2 tB tM t3 t5 tOR t6 tKU tGA t7 tKO t8 t8b t8c t9 t11 tGE t12 t13 tSON UCS UCF UCC HA0 AYK AYA VAK NVA SOK GIRH GIRD GIRN GIRC KAPH YSA YSB CZ CIM KOS0 KOS1 TEP KAS CAT0 CAT1 ZRH SKC SKA COR K1A K1V K2I KRI UYU SLN KOS2 DUZ YKL PAKO KLK VR1 VR2 SUT SUD VUR CTL SAV KOL DUR SCR_ VKR TSD KPN SVA TSO TSV GOA GUM SLK DVG HYK KLKD KLB PNT'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'))
    json.dump(g.evaluate('()=>({'+','.join(K)+',WN:WIN.map(w=>({id:w.id,a:w.a,b:w.b,kr:w.kr||0,mor:w.mor||0})),SHT:SHOTS.map(s=>s.t)})'),open('olay.json','w'));b.close()
