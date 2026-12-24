# Shorts kapağı: python3 kapak.py -> kapak.png (1080x1920)
import os,math
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
im=lambda n,x,y,w,r=0:f'<img src="{n}.png" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg)">'
cx,cy=540,1010
rays=''.join(f'<path d="M{cx},{cy} L{cx+1900*math.cos(a)},{cy+1900*math.sin(a)} L{cx+1900*math.cos(a+.13)},{cy+1900*math.sin(a+.13)}Z" fill="#fff"/>' for a in [i*2*math.pi/24 for i in range(24)])
star=lambda x,y,R,r,n,f:f'<polygon points="{" ".join(f"{x+(R if i%2==0 else r)*math.cos(i*math.pi/n):.0f},{y+(R if i%2==0 else r)*math.sin(i*math.pi/n):.0f}" for i in range(2*n))}" fill="{f}" stroke="#17151f" stroke-width="10" stroke-linejoin="round"/>'
def ln(t,y,fs,i=-1):  # i: nokta konacak I harfi (yazı tipinde İ yok)
    a=f'x="540" y="{y}" text-anchor="middle" font-family="LG" font-size="{fs}" letter-spacing="9"'
    nk=lambda c,r:f'<circle class="nk" data-i="{i}" data-fs="{fs}" r="{fs*r:.0f}" fill="{c}"/>' if i>=0 else ''
    return f'<g><text {a} dy="12" fill="#17151f" stroke="#17151f" stroke-width="50" stroke-linejoin="round">{t}</text>{nk("#17151f",.155)}<text {a} fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round">{t}</text>{nk("#fff",.118)}<text {a} fill="url(#g)" stroke="#14521a" stroke-width="7" paint-order="stroke">{t}</text>{nk("#e9ff5e",.075)}</g>'
H=f'''<style>@font-face{{font-family:LG;src:url(luckiest-guy-latin-ext-400-normal.woff2);unicode-range:U+0100-02FF}}@font-face{{font-family:LG;src:url(luckiest-guy-latin-400-normal.woff2)}}body{{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative}}img,svg{{position:absolute}}svg{{left:0;top:0}}</style>
{im('zemin',0,0,1080)}
<svg width="1080" height="1920"><defs><radialGradient id="b" cx=".5" cy=".53" r=".7"><stop offset="0" stop-color="#e9ff9a" stop-opacity=".75"/><stop offset=".6" stop-color="#4fc02e" stop-opacity=".45"/><stop offset="1" stop-color="#0f5a2a" stop-opacity=".85"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#b)"/><g opacity=".22">{rays}</g>{star(540,1010,540,440,16,"#f3ffc8")}<ellipse cx="540" cy="1660" rx="520" ry="80" fill="#17151f" opacity=".3"/></svg>
{im('hoppo',110,680,860,-3)}
{im('dino',30,1330,190,-4)}{im('mirmir',905,1350,150,5)}
{im('pitir',30,1330,360,-6)}{im('bidik',760,1290,265,6)}{im('pofi',335,1300,430,3)}{im('fistik',600,1640,170)}
<svg width="1080" height="1920"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#f4ff6a"/><stop offset=".55" stop-color="#8be03a"/><stop offset=".95" stop-color="#2f9a2a"/></linearGradient></defs>
<g transform="rotate(-4 540 360)">{ln('YEŞIL',345,250,3)}{ln('ALARM!',600,205)}</g>
<g transform="translate(540 1800) rotate(-3)"><rect x="-210" y="-72" width="420" height="140" rx="30" fill="#e3202b" stroke="#17151f" stroke-width="12"/><rect x="-196" y="-58" width="392" height="112" rx="20" fill="none" stroke="#fff" stroke-width="6"/><text x="0" y="38" text-anchor="middle" font-family="LG" font-size="98" fill="#fff">PART 1</text></g></svg>'''
open(D+'/kapak.html','w').write('<!doctype html><meta charset=utf8>'+H)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto('file://'+D+'/kapak.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(500)
    g.evaluate('''()=>{for(const c of document.querySelectorAll('.nk')){const t=c.parentNode.querySelector('text'),i=+c.dataset.i,a=t.getStartPositionOfChar(i),e=t.getEndPositionOfChar(i),fs=+c.dataset.fs;c.setAttribute('cx',(a.x+e.x)/2);c.setAttribute('cy',a.y-12-fs*.84)}}''')
    print(g.evaluate('[...document.querySelectorAll("text")].map(t=>{const r=t.getBoundingClientRect();return [r.x,r.right].map(Math.round)})'))
    g.screenshot(path=D+'/kapak.png');b.close()
