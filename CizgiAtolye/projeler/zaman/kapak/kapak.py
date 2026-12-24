# 1280x720 kapaklar: python3 kapak/kart.py (figurler) -> python3 kapak/kapak.py -> kapak.jpg (HERKES DONDU!), kapak2.jpg (HAIN KIM?)
import os,math,random,io,sys
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(D);random.seed(7);IM={}
def kes(n,w,ol=5):   # golgeyi sil, kirp, 2x boyuta indir, beyaz kontur ekle -> genislik w px
    a=np.array(Image.open(f'{D}/{n}.png').convert('RGBA'));h=a.shape[0]
    if n not in('saat','zorgon','zorgon2'):
        ys=np.where((a[...,3]>200).any(1))[0];m=a[...,3]<140;m[:int(ys[-1]-60)]=False;a[...,3][m]=0
    i=Image.fromarray(a);i=i.crop(i.getbbox());k=w*2/i.width;i=i.resize((w*2,round(i.height*k)),Image.LANCZOS)
    q=ol*2+6;b=Image.new('RGBA',(i.width+2*q,i.height+2*q));b.paste(i,(q,q));al=np.array(b)[...,3]
    d=edt(al<128);o=np.zeros(al.shape+(4,),np.uint8);o[...,:3]=255;o[...,3]=(np.clip(ol*2+.5-d,0,1)*255).astype(np.uint8)
    r=Image.alpha_composite(Image.fromarray(o),b);f=f'{D}/_{n}.png';r.save(f);IM[n]=(r.width/2,r.height/2,q/2);return n
def koy(n,x,y,rot=0,ex=''):
    w,h,q=IM[n];return f'<img src="_{n}.png" style="left:{x-q}px;top:{y-q}px;width:{w}px;transform:rotate({rot}deg);filter:drop-shadow(0 7px 7px rgba(8,10,40,.45));{ex}">'
def isin(cx,cy,n,c,o,R=1500):
    return f'<g fill="{c}" opacity="{o}">'+''.join(f'<path d="M{cx} {cy}L{cx+R*math.cos(a):.0f} {cy+R*math.sin(a):.0f}L{cx+R*math.cos(a+math.pi/n):.0f} {cy+R*math.sin(a+math.pi/n):.0f}Z"/>' for a in [i*2*math.pi/n+.08 for i in range(n)])+'</g>'
def yazi(t,x,y,fs,fill,rot,cls='',ls=2,anc='start'):
    a=f'x="{x}" y="{y}" font-family="LG" font-size="{fs}" letter-spacing="{ls}" text-anchor="{anc}"';k='#15112e'
    return f'<g transform="rotate({rot} {x} {y})" class="{cls}"><text {a} dy="7" fill="{k}" stroke="{k}" stroke-width="{fs*.25:.0f}" stroke-linejoin="round">{t}</text><text {a} fill="{fill}" class="on">{t}</text></g>'
CSS='''<!doctype html><meta charset=utf8><style>@font-face{font-family:LG;src:url(luckiest-guy-latin-ext-400-normal.woff2);unicode-range:U+0100-02FF}@font-face{font-family:LG;src:url(luckiest-guy-latin-400-normal.woff2);unicode-range:U+0000-00FF}
body{margin:0;width:1280px;height:720px;overflow:hidden;position:relative;background:#16245f}img,svg,div{position:absolute}svg{left:0;top:0}</style>'''
G='''<defs><linearGradient id="sari" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="#fff27a"/><stop offset=".6" stop-color="#ffc21f"/><stop offset="1" stop-color="#ff8a12"/></linearGradient>
<linearGradient id="buz" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9f3ff"/><stop offset="1" stop-color="#4cc8ff"/></linearGradient>
<radialGradient id="isik"><stop offset="0" stop-color="#fff6b8" stop-opacity="1"/><stop offset=".45" stop-color="#ffe26a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd23a" stop-opacity="0"/></radialGradient>
<radialGradient id="kar" cx=".5" cy=".45" r=".8"><stop offset=".45" stop-color="#0a1040" stop-opacity="0"/><stop offset="1" stop-color="#0a1040" stop-opacity=".62"/></radialGradient></defs>'''
def A():
    kes('zorgon',692);kes('saat',256);kes('pofi',300);kes('pitir',280)
    return CSS+f'''<img src="fon.png" style="width:1500px;left:-150px;top:-95px;filter:blur(2.2px) saturate(.75)"><div style="inset:0;background:linear-gradient(#1f7fe0,#35c4f5);mix-blend-mode:multiply;opacity:.88"></div><div style="inset:0;background:linear-gradient(180deg,rgba(20,60,170,.35),rgba(120,225,255,.18))"></div>
<svg width="1280" height="720">{G}{isin(644,218,16,'#ffffff',.17)}<circle cx="644" cy="218" r="330" fill="url(#isik)"/><rect width="1280" height="720" fill="url(#kar)"/></svg>
<svg width="1280" height="720"><g fill="#071038" opacity=".42"><ellipse cx="176" cy="668" rx="128" ry="17"/><ellipse cx="476" cy="682" rx="122" ry="17"/></g></svg>
{koy('zorgon',574,224,0)}{koy('saat',516,90,-7)}
{koy('pofi',10,398,-4)}{koy('pitir',322,384,3)}
<svg width="1280" height="720">{G}{yazi('HERKES',30,146,126,'#fff',-3,'',0)}{yazi('DONDU!',32,274,135,'url(#sari)',-3,'',0)}</svg>'''
def B():
    kes('zorgon2',860,0);kes('pofi2',285);kes('pitir2',262);kes('hoppo',372);kes('bidik',222)
    return CSS+f'''<div style="inset:0;background:radial-gradient(circle at 50% 38%,#ff4d6d 0,#a3123f 42%,#2b0a3a 100%)"></div><svg width="1280" height="720">{G}{isin(640,280,18,'#fff',.1)}</svg>
{koy('zorgon2',196,70,0,'filter:brightness(.42) saturate(1.25) drop-shadow(0 0 26px #ff2f5e)')}
<svg width="1280" height="720">{G}<ellipse cx="640" cy="708" rx="640" ry="60" fill="#160522" opacity=".55"/></svg>
{koy('hoppo',616,380,0)}{koy('pofi2',22,424,-2)}{koy('bidik',1010,384,3)}{koy('pitir2',330,410,2)}
<svg width="1280" height="720">{G}{yazi('HAIN',606,186,158,'#fff',-2,'ti',6,'end')}{yazi('KIM?',654,185,158,'url(#sari)',-2,'ti',6)}</svg>'''
JS='''()=>{for(const g of document.querySelectorAll('.ti')){const T=[...g.querySelectorAll('text')],s=T[0].textContent;for(const [q,t] of T.entries())for(let i=0;i<s.length;i++)if(s[i]==='I'){const r=t.getExtentOfChar(i),fs=+t.getAttribute('font-size'),y=+t.getAttribute('y')-fs*.86,c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',r.x+r.width/2-3);c.setAttribute('cy',y+(q?0:7));c.setAttribute('r',fs*.085+(q?0:fs*.125));c.setAttribute('fill',q?(t.getAttribute('fill').includes('url')?'#fff27a':'#fff'):'#15112e');g.insertBefore(c,q?null:T[1])}}
 return [...document.querySelectorAll('text.on')].map(t=>{const r=t.getBoundingClientRect();return [t.textContent,r.x|0,r.right|0,r.y|0,r.bottom|0]})}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    for n,f in (('kapak',A),('kapak2',B)):
        open(f'{D}/{n}.html','w').write(f());g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/{n}.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300);print(n,g.evaluate(JS))
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/{n}.jpg',quality=95,subsampling=0);g.close()
    b.close()
