# olay anlarını olay.json'a yazar (ses miksi için)
import json
from playwright.sync_api import sync_playwright
K='t2 t3 t4 t5 t6 tV tW tY t7 t8 tK tM t9 t10 t11 t12 tR tR2 tR3 tRs tF KPA SLAM DIT DIS RAD RAL BAS1 KAC TOP KOS1 HAP UYN HUC CEV TEL ALO KIP SON YAN SO2 YA2 BSL BIT SAP DNG AC4 DON HOP4 DYK KEM KOL BOZ YE IT5 IT6 KIL KPK TCK IP5 KED KIR YER CEK IPA TUT_ DEV KEP YAG KAY DUS KLK KPT PRJ SIS CVR DNS BIN DNK GIR DRD VAR TIR DOK BAS2 YGM SON13 ACL VRU'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya/index.html')
    json.dump(g.evaluate('()=>({'+','.join(K)+'})'),open('olay.json','w'));b.close()
