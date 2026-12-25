# zombi inceleme tablosu: python3 zsayfa.py out.jpg  (6 tip x pozlar, buyuk)
import sys
from playwright.sync_api import sync_playwright
PZ=["{asag:1,yon:1}","{asag:1,yon:-1}","{yon:1}","{yon:-1,ag:.95}","{poz:'kos',yon:1}","{poz:'kos',yon:-1}","{kulak:1,goz:'kapali',asag:1,yon:-1}","{kulak:1,goz:'kapali',poz:'kos',yon:1}","{norm:1,sevin:1,yon:1}","{asag:1,yon:0}"]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]));g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html');g.evaluate('render(45)')
    s=g.evaluate("(P)=>{const o=P.map(q=>eval('('+q+')'));let h='';for(let i=0;i<6;i++)o.forEach((q,j)=>{h+=BN.zm(230+j*430,1500-(430+i*460),1.05,1.7+j*.6,i,q)});return BN.defs+h}",PZ)
    h=b.new_page(viewport={'width':2150,'height':1400});h.set_content(f'<body style="margin:0;background:#DDE6EE"><svg width="2150" height="1400" viewBox="0 0 4300 2800">{s}</svg>');h.screenshot(path=sys.argv[1],type='jpeg',quality=90);print(E)
