# olay anlarını olay.json'a yazar (ses miksi için)
import json,os
from playwright.sync_api import sync_playwright
K='t2 t2b t2c t3 t3o t3p t4 t5 t5b t5c t5d t5g t5e t6 t6b t6k t7 t7m t7y t7p t7n t7u t7z t7s t7t t7d t7e t8 t8b t8c t8d t9 t9k t9l t10 t10b t10m t10n t11 t11a t11c t11u t11b t11d t11s t11f t11g t11h t12g t12 tSON CRP KYM CKT SAK SPK0 LNC BAC BAC2 ISK KRB KAY DUS ELI MHR HAP KBU KBC TPV TBL DGM TRB TRS TRS1 DKL DUZ DUZ1 KTD YLK0 RMP UCK NIN TRL FSL SON0 KRP YAK FNY KYS KTA KGT KGA YNS ACL SRL SIF GID CHP KPI HVFL'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'))
    json.dump(g.evaluate('()=>({'+','.join(K)+',SONI_:[0,1,2,3,4,5].map(SONI),YNI_:[0,1,2,3,4,5].map(YNI),SETS:SETT,SHT:SHOTS.map(s=>s.t)})'),open('olay.json','w'));b.close()
