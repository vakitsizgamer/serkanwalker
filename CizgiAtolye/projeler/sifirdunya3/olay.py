# olay anlarını olay.json'a yazar (ses miksi için)
import json,os
from playwright.sync_api import sync_playwright
K='t1b t1c t2 t2b t2c t2d t3 t4 t4b t4c t4d t5 t5b t5c t5d t5e t6 t6b t6c t6d t6e t6f t7 t7b t7e t8 t8b t9 t9b t9c tSON GOZ LMB SND1 KPS KOS KZP TRL YUM ESN HVL RZG DGL KSU VUR1 KAY1 GC0 GC1 KOL TOPL ZRH ZRG KIL5 INDR YRL TSD SLN_ SLN1 KPN KPN1 SRS GD0 SEK GD1 GSN KLK VR7 PF0 PF1 BOO EJ0 EJ1 EJ2 TRA SAK KL7 KC7 TCK TCI SRL SRL1 GDG GDG1 HL9 RZ0 HL0 HL1 TKO TAT YKL YUT YUT1 ZG9 KRR'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'))
    json.dump(g.evaluate('()=>({'+','.join(K)+',WN:WIN.map(w=>({id:w.id,a:w.a,b:w.b,kr:w.kr||0,mor:w.mor||0})),SHT:SHOTS.map(s=>s.t)})'),open('olay.json','w'));b.close()
