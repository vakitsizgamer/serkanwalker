# olay anlarını ve çekim başlarını olay.json'a yazar (ses miksi için)
import json
from playwright.sync_api import sync_playwright
K='tA tT tS tV tK tU tZ tT2 tG tT3 tN tC tB tKu tDi tTe tF ZGL CAL SIK EMI YAK KUY KOP GEC PAT DEV KAL FLE ATS TIK AKR GEL GID DUS BLK_ BIN_ TP SAL KAP HAP ARB TER TEK DIR SAR CKI VRS DUR GER KUV CIK KOS ISR YKL ALN HRT AK1 AK2 AK3 NKY SOK DV2 VUR TK1 TK2 SMT OTR COZ PST SUS UFL PAR DON'.split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/zaman/index.html')
    json.dump(g.evaluate('()=>({'+','.join(K)+',CUT:SHOTS.map(s=>s.t)})'),open('olay.json','w'));b.close()
