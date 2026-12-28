# olay anlarını olay.json'a yazar (ses miksi için)
import json,os
from playwright.sync_api import sync_playwright
K='t2 t2b t2c t2d t2e t2f t2g t3 t3b t3c t3d t3e t4 t4b t4c t4d t4e t5 t5f t5g t5h t5i t5b t5j t5k t5l t5m t5n t6 t7 t8 t8b t8h t8c t8d t8e tSON VURS KIR YUM SIM TIT DUM FKO KUKC BKOS SDUS SISR H2A H2C KTG KTB PERB KIN KIN1 ISN SAC OTU MNT HAR KD0 IS1 IS2 IS3 GLG KAFA ORS KSY KSV MEG MEG1 HIC CIZ GERI GOZ KIL KAPC SILG YOG MSL DUS SARL SOZ YAS UY0 UY1 BAT0 BAT1 DKB VRS BOO HIK ALV ERI ITM KED BAS DON0 FIR DON1 HAL KLKI KAPT PZIP PVUR SES KALKS KLU SIC KES DUSU YAKA CAMR HOT HOTB KPH C1000 LSN TGOZ'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'))
    json.dump(g.evaluate('()=>({'+','.join(K)+',WN:WIN.map(w=>({id:w.id,a:w.a,b:w.b,kr:w.kr||0,mor:w.mor||0})),SHT:SHOTS.map(s=>s.t)})'),open('olay.json','w'));b.close()
