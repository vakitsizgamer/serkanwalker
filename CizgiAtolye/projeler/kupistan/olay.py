# her bolumun ses olaylarini ve kisim zamanlarini toplar -> olay.json   python3 olay.py [k1,k2..]
import sys;ark=sys.argv[1:];sys.argv=['x','sinir']
from render import *
ks=[int(x) for x in ark[0].split(',')] if ark else list(range(1,14))
J_=json.load(open(D+'/olay.json')) if os.path.exists(D+'/olay.json') else {}
with sync_playwright() as p:
    b=ac(p);port=sun()
    for k in ks:
        g=say(b,port,k,320,180);O=g.evaluate("B.flatMap((x,i)=>{const s=sec(x.t0+.01);return (s.SES||[])})");J_[str(k)]=sorted(O);print(k,len(O),'olay');g.close()
    b.close()
json.dump(J_,open(D+'/olay.json','w'))
