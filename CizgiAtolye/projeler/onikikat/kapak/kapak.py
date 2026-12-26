# 1280x720 kapaklar: python3 kapak/kapak.py -> kapak.jpg (SAKIN BASMA!), kapak2.jpg (13. KAT?)
import os,io,re,sys,random,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(D);Z=open(P.replace('onikikat','zaman')+'/kapak/kapak.py').read()
U='file://'+P+'/index.html#temiz';K=open(P.replace('onikikat','zaman')+'/kapak/kart.py').read();ISO=re.search(r'ISO="""(.*?)"""',K,re.S).group(1).replace("ZM.hud=()=>'';",'BN.sayac=()=>"";')
import math;exec(Z[Z.index('def isin'):Z.index('def A():')]);JS=re.search(r"JS='''(.*?)'''",Z,re.S).group(1)
IM={}
def kes(n,w,ol=5):
    a=np.array(Image.open(f'{D}/_h_{n}.png').convert('RGBA'));i=Image.fromarray(a);i=i.crop(i.getbbox());k=w*2/i.width;i=i.resize((w*2,round(i.height*k)),Image.LANCZOS)
    q=ol*2+6;b=Image.new('RGBA',(i.width+2*q,i.height+2*q));b.paste(i,(q,q));al=np.array(b)[...,3];d=edt(al<128);o=np.zeros(al.shape+(4,),np.uint8);o[...,:3]=255;o[...,3]=(np.clip(ol*2+.5-d,0,1)*255).astype(np.uint8)
    r=Image.alpha_composite(Image.fromarray(o),b);r.save(f'{D}/_{n}.png');IM[n]=(r.width/2,r.height/2,q/2)
def koy(n,x,y,rot=0,ex=''):
    w,h,q=IM[n];return f'<img src="_{n}.png" style="left:{x-q}px;top:{y-q}px;width:{w}px;transform:rotate({rot}deg);filter:drop-shadow(0 7px 7px rgba(8,10,40,.45));{ex}">'
S=[['pofi','PA',{'x':600,'z':2.2,'look':[1500,900],'emo':'shock','H':'up'}],['pitir','T',{'x':1200,'z':2.2,'look':[-900,1200],'emo':'smug','H':'rest'}],['hoppo','PH',{'x':200,'z':2.1,'look':[1500,900],'emo':'fear','H':'up'}]]
DUG='<g transform="translate(300 300)"><rect x="-250" y="-120" width="500" height="330" rx="46" fill="#FFD25A" stroke="#1B1B1F" stroke-width="20"/><path d="M-250 130 l70 -70 M-200 210 l170 -170 M-60 210 l170 -170 M80 210 l170 -170 M210 210 l40 -40" stroke="#1B1B1F" stroke-width="30" opacity=".85"/><rect x="-185" y="-70" width="370" height="225" rx="36" fill="#FFF" stroke="#1B1B1F" stroke-width="16"/><ellipse cy="52" rx="150" ry="70" fill="#8E1F2C" stroke="#1B1B1F" stroke-width="16"/><path d="M-134 40 V-50 A134 66 0 0 1 134 -50 V40 A134 60 0 0 1 -134 40Z" fill="#D92B36" stroke="#1B1B1F" stroke-width="16"/><ellipse cy="-52" rx="128" ry="58" fill="#FF5A5F"/><path d="M-84 -74 Q-40 -98 10 -96" stroke="#FFF" stroke-width="16" stroke-linecap="round" fill="none" opacity=".85"/></g>'
HIZLI='hizli' in sys.argv # figürler hazırsa yalnız kompozisyon
def sehir():
    R=random.Random(5);h=''
    for kat,(renk,cam,tb) in enumerate((('#C4506A','#FFC98A',470),('#7A2C6E','#FFD977',560))):
        x=-20
        while x<1300:
            w=R.randrange(70,125);y=(R.randrange(200,300) if kat==0 else R.randrange(300,390));h+=f'<rect x="{x}" y="{y}" width="{w}" height="{760-y}" fill="{renk}"/><rect x="{x}" y="{y}" width="{w}" height="10" fill="#fff" opacity=".14"/>'
            for i in range(int((w-22)//24)):
                for j in range(9):
                    if R.random()<.55:h+=f'<rect x="{x+15+i*24}" y="{y+26+j*32}" width="12" height="17" rx="2" fill="{cam}" opacity="{.55 if kat==0 else .8}"/>'
            x+=w+R.randrange(0,10)
    return h
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if not HIZLI:
        for n,i,o in S:
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);print(n,g.evaluate(ISO,[i,g.evaluate('sA(4)+1'),o]));g.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);g.close()
        g=b.new_page(viewport={'width':900,'height':900});g.goto(U);defs=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        for n,i,y in (('z0',0,1),('z2',2,-1),('z4',4,1),('z1',1,-1),('z3',3,-1)):
            s=g.evaluate(f"BN.zm(450,0,1.7,3.1,{i},{{yon:{y},ag:1}})");h=b.new_page(viewport={'width':900,'height':900});h.set_content(f'<body style="margin:0"><svg width="900" height="900" viewBox="0 660 900 900"><defs>{defs}</defs>{s}</svg>');h.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);h.close()
        ON=g.evaluate("typeof ON3==='function'?ON3(ACL+3):''")
        g.set_content(f'<body style="margin:0"><svg width="600" height="560" viewBox="0 60 600 560">{DUG}</svg>');g.screenshot(path=f'{D}/_h_dug.png',omit_background=True,clip=dict(x=0,y=0,width=600,height=560));g.close()
        a=np.array(Image.open(f'{D}/_h_pitir.png'));yy,xx=np.mgrid[:a.shape[0],:a.shape[1]];a[...,3][(xx<790)&(yy>560)&(((xx-809.5)/245)**2+((yy-610)/227.5)**2>1)]=0;Image.fromarray(a).save(f'{D}/_h_pitirb.png')# düğmeye basan kol ayrıca çizilir: dinlenen kol silinir
    for n,w in (('pitirb',312),('pofi',322),('pitir',330),('hoppo',330),('dug',380),('z0',232),('z2',250),('z4',240),('z1',232),('z3',222)):kes(n,w)
    GOK='<div style="inset:0;background:radial-gradient(circle at 50% 45%,#ffd36b 0,#ff7a4d 42%,#6b2a7a 100%)"></div>'
    A=CSS+GOK+f'''<svg width="1280" height="720">{G}{isin(640,330,18,'#fff',.13)}{sehir()}<rect width="1280" height="720" fill="url(#kar)"/><g stroke="#1B1B1F" stroke-width="7"><rect x="-20" y="436" width="1320" height="330" fill="#8A5A86"/><rect x="-20" y="418" width="1320" height="26" fill="#B983A8"/></g><g stroke="#5E3560" stroke-width="4" opacity=".7"><path d="M-20 505 H1300 M-20 590 H1300 M640 446 V760 M430 446 L270 760 M850 446 L1010 760 M220 446 L-100 760 M1060 446 L1380 760"/></g><g fill="#2A0E33" opacity=".45"><ellipse cx="418" cy="500" rx="105" ry="17"/><ellipse cx="642" cy="500" rx="105" ry="17"/><ellipse cx="868" cy="500" rx="105" ry="17"/><ellipse cx="182" cy="704" rx="150" ry="18"/><ellipse cx="642" cy="690" rx="230" ry="20"/></g></svg>{koy('z4',295,232,0)}{koy('z1',742,216,0)}{koy('z0',525,206,0)}
{koy('dug',450,428)}{koy('pofi',16,384,-4)}<svg width="1280" height="720" style="filter:drop-shadow(0 5px 5px rgba(8,10,40,.4))"><g fill="none" stroke-linecap="round"><path d="M950 610 C870 590 800 480 700 450" stroke="#fff" stroke-width="56"/><path d="M950 610 C870 590 800 480 700 450" stroke="#1B1B1F" stroke-width="45"/><circle cx="672" cy="444" r="40" fill="#fff"/><circle cx="672" cy="444" r="30" fill="#FF9EC4" stroke="#1B1B1F" stroke-width="9"/><path d="M950 610 C870 590 800 480 698 450" stroke="#FF9EC4" stroke-width="27"/></g></svg>{koy('pitirb',936,372,4)}
<svg width="1280" height="720">{G}{yazi('SAKIN',70,168,158,'#fff',-3,'',2)}{yazi('BASMA!',590,156,158,'url(#sari)',-3,'',2)}</svg>'''
    B2=CSS+f'''<div style="inset:0;background:radial-gradient(circle at 50% 50%,#b48bff 0,#5b2fa8 45%,#1c0a3a 100%)"></div><svg width="1280" height="720">{G}{isin(640,400,18,'#fff',.12)}<g stroke="#1B1B1F" stroke-width="12"><rect x="395" y="205" width="490" height="540" rx="12" fill="#D99A2B"/><rect x="428" y="238" width="424" height="520" fill="#4A2390"/></g><clipPath id="kb"><rect x="434" y="244" width="412" height="500"/></clipPath><g clip-path="url(#kb)">{isin(640,560,14,'#8E5BE8',.6)}<g fill="#0D0718"><rect x="428" y="640" width="424" height="120"/><circle cx="520" cy="640" r="108"/><circle cx="760" cy="650" r="98"/><circle cx="640" cy="560" r="128"/><path d="M640 440 q-14 -50 22 -52 q24 8 4 26" fill="none" stroke="#0D0718" stroke-width="13"/><path d="M735 570 L715 505 M785 570 L812 508" stroke="#0D0718" stroke-width="11"/><circle cx="715" cy="502" r="13"/><circle cx="813" cy="505" r="13"/></g><g fill="#FF4A3D"><circle cx="604" cy="545" r="17"/><circle cx="676" cy="545" r="17"/><circle cx="760" cy="640" r="20"/><circle cx="494" cy="622" r="13"/><circle cx="546" cy="622" r="13"/></g><g fill="#FFE27A"><circle cx="604" cy="545" r="7"/><circle cx="676" cy="545" r="7"/><circle cx="760" cy="640" r="8"/><circle cx="494" cy="622" r="5"/><circle cx="546" cy="622" r="5"/></g></g></svg>{koy('pofi',30,368,-5)}{koy('pitir',918,360,5)}
<svg width="1280" height="720">{G}{yazi('13. KAT?',640,170,170,'url(#sari)',-2,'',4,'middle')}</svg>'''
    for n,f in (('kapak',A),('kapak2',B2)):
        open(f'{D}/{n}.html','w').write(f);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/{n}.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300);print(n,g.evaluate(JS))
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/{n}.jpg',quality=95,subsampling=0);g.close()
    b.close()
