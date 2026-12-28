"""Yeni Dino'nun ifade kartı: python3 dino_kart.py out.jpg"""
import sys,os,io
from PIL import Image
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(D+p,encoding='utf8').read()
h=f'''<body style="margin:0"><svg id=s width=1920 height=1080></svg><script>let dinoSVG;{R('/../../motor2d/src/dino.js')}
{R('/src/set_sifir.js')}
const {{S,R:r,N,golge,bulut,agac,cic,ot,ada,vin}}=SF,P=[{{look:[5,0],mouth:'smile',eyes:'open',yaw:.3}},{{eyes:'happy',mouth:'open',el:[1,1]}},{{eyes:'open',mouth:'sad',kas:1,look:[-8,4],yaw:-.5,el:[.45,.45]}},{{eyes:'closed',mouth:'smile'}}];
let q=SF.defs+'<rect width=1920 height=1080 fill="url(#sGun)"/><circle cx=1500 cy=230 r=380 fill="url(#gunes)"/>'+N(5,k=>bulut(120+k*430,470+r(k)*70,1.2+r(k)*.5,'#FFFFFF','#D2E4F7',k*5,.9))+ada(260,190,240,3,.6,'#BDE6F4',{{ust:agac(0,0,.42,'#7FD0A0',2)}})+'<path d="M-20 640 Q300 560 700 620 T1400 600 T1940 630 V1080 H-20Z" fill="#7FCBA0"/>'+N(26,k=>agac(k*78+r(k)*30,650+r(k+3)*30,.55+r(k)*.25,['#6CCB8A','#8FDC86','#5CBC90'][k%3],k))+'<path d="M-20 760 Q420 700 960 742 T1940 746 V1080 H-20Z" fill="url(#cimA)" '+S(9,'#2F8A56')+'/>'+N(34,k=>ot(k*58,752,.8+r(k)*.4,'#A6E85C',k));
q+=golge(560,935,270)+'<g transform="translate(560 930) scale(2.15)">'+dinoSVG({{look:[4,-1],mouth:'open',eyes:'open',yaw:.15,el:[.05,1]}})+'</g>'+P.map((o,i)=>`${{golge([1130,1560][i%2],i<2?540:948,112)}}<g transform="translate(${{[1130,1560][i%2]}} ${{i<2?536:944}}) scale(1.04)">${{dinoSVG(o)}}</g>`).join('')+N(12,k=>cic(40+k*165,985+r(k)*70,.5+r(k+2)*.3,['#FFFFFF','#FF9EC4','#FFD25A','#B9A0FF'][k%4],k,7));
document.getElementById('s').innerHTML=q</script>'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080},device_scale_factor=2);g.on('pageerror',lambda e:print('HATA',e));g.set_content(h);g.wait_for_timeout(200)
    Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(sys.argv[1],quality=88);b.close()
