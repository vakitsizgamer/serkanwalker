# Shorts kapağı: python3 kapak.py -> kapak.png (1080x1920)
import os,math,random
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));random.seed(4)
B={'zorgon3':(35,530,1038),'dolap':(100,360,880),'pofi':(7,1003,838),'hoppo':(61,300,1019),'bidik2':(329,764,419),'pitir2':(59,820,878),'zorgon2':(25,691,1003)}
def im(n,x,y,w,rot=0,ex=''):
    bx,by,bw=B[n];k=w/bw
    return f'<img src="{n}.png" style="left:{x-bx*k:.0f}px;top:{y-by*k:.0f}px;width:{1080*k:.0f}px;transform-origin:{(bx+bw/2)*k:.0f}px {(by+400)*k:.0f}px;transform:rotate({rot}deg);{ex}">'
cx,cy=540,900
rays=''.join(f'<path d="M{cx},{cy} L{cx+1700*math.cos(a)},{cy+1700*math.sin(a)} L{cx+1700*math.cos(a+.13)},{cy+1700*math.sin(a+.13)}Z" fill="#ff9be8"/>' for a in [i*2*math.pi/24 for i in range(24)])
def bld(x,w,h,c):
    y=1500-h;s=f'<rect x="{x}" y="{y}" width="{w}" height="{h+500}" fill="{c}" stroke="#17151f" stroke-width="7"/>'
    for r in range(int(h/85)):
        for q in range(int((w-24)/54)):s+=f'<rect x="{x+22+q*54}" y="{y+30+r*85}" width="34" height="50" rx="4" fill="{"#fff3b0" if random.random()<.65 else "#9fe0ff"}" stroke="#17151f" stroke-width="4"/>'
    return s
city=bld(-40,190,760,'#3f8fd2')+bld(140,170,560,'#f2a62e')+bld(790,170,600,'#58c79a')+bld(930,200,800,'#ef6fa5')
def star(x,y,R,r,n,f,rot=0):
    p=' '.join(f'{x+(R if i%2==0 else r)*math.cos(rot+i*math.pi/n):.0f},{y+(R if i%2==0 else r)*math.sin(rot+i*math.pi/n):.0f}' for i in range(2*n));return f'<polygon points="{p}" fill="{f}" stroke="#17151f" stroke-width="9" stroke-linejoin="round"/>'
deb=''.join(f'<rect x="{x}" y="{y}" width="{s}" height="{s*.8}" rx="5" transform="rotate({random.randint(0,90)} {x} {y})" fill="#8b8fa3" stroke="#17151f" stroke-width="6"/>' for x,y,s in [(60,690,34),(1010,960,30),(40,1190,28),(990,720,24),(250,640,22)])
T="POFENGERS"
def ln(txt,y,fs,ls=0):
    a=f'x="540" y="{y}" text-anchor="middle" font-family="LG" font-size="{fs}" letter-spacing="{ls}"'
    return f'<text {a} dy="12" fill="#17151f" stroke="#17151f" stroke-width="50" stroke-linejoin="round">{txt}</text><text {a} fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round">{txt}</text><text {a} fill="url(#g)" stroke="#8e1020" stroke-width="7" paint-order="stroke">{txt}</text>'
H=f'''<style>@font-face{{font-family:LG;src:url(luckiest-guy-latin-400-normal.woff2)}}body{{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative}}img,svg{{position:absolute}}svg{{left:0;top:0}}</style>
<svg width="1080" height="1920"><defs><radialGradient id="b" cx=".5" cy=".47" r=".75"><stop offset="0" stop-color="#ffd9f3"/><stop offset=".35" stop-color="#c06bff"/><stop offset="1" stop-color="#3d1a9c"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#b)"/><g opacity=".55">{rays}</g>{city}<path d="M-20,1500H1100V1940H-20Z" fill="#6d7288" stroke="#17151f" stroke-width="8"/><path d="M-20,1790Q540,1700 1100,1790" stroke="#ffd54a" stroke-width="26" fill="none"/><path d="M540,1560L330,1700 220,1690 90,1800M540,1560L700,1720 850,1710 980,1850M540,1560L520,1760 600,1900" stroke="#2b2c3a" stroke-width="13" fill="none" stroke-linejoin="round"/>{star(540,900,560,455,16,"#fff6cf",.1)}{deb}</svg>
{im('dolap',330,380,860,0,'opacity:.95;')}
{im('zorgon3',-40,560,1130)}
<svg width="1080" height="1920"><ellipse cx="540" cy="1690" rx="500" ry="70" fill="#17151f" opacity=".3"/></svg>
{im('bidik2',40,1395,130,-10)}
{im('pofi',165,1455,235,-4)}
{im('pitir2',395,1420,235,3)}
{im('hoppo',690,1340,265,5)}
<svg width="1080" height="1920"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#ffe14a"/><stop offset=".55" stop-color="#ff9a1f"/><stop offset=".9" stop-color="#ef2f2a"/></linearGradient></defs>
<g transform="rotate(-4 540 360)">{ln(T,330,186)}</g><g transform="rotate(-4 540 480)">{ln('KÜÇÜLDÜK!',478,112)}</g>
<g transform="translate(540 1795) rotate(-3)"><rect x="-210" y="-72" width="420" height="140" rx="30" fill="#e3202b" stroke="#17151f" stroke-width="12"/><rect x="-196" y="-58" width="392" height="112" rx="20" fill="none" stroke="#fff" stroke-width="6"/><text x="0" y="38" text-anchor="middle" font-family="LG" font-size="98" fill="#fff">PART 2</text></g></svg>'''
open(D+'/kapak.html','w').write('<!doctype html><meta charset=utf8>'+H)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto('file://'+D+'/kapak.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300)
    print(g.evaluate('[...document.querySelectorAll("text")].map(t=>{const r=t.getBoundingClientRect();return [r.x,r.right].map(Math.round)})'))
    g.screenshot(path=D+'/kapak.png');b.close()
