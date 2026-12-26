# 1280x720 kapaklar: python3 kapak/kapak.py [hizli] -> kapak.jpg (ÇIKIŞ YOK!), kapak2.jpg (BU KİM?) ; "hizli": figürler hazırsa yalnız kompozisyon
import os,io,re,sys,math,numpy as np
from PIL import Image,ImageFilter
from scipy.ndimage import distance_transform_edt as edt
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(D);Z=open(P.replace('sifirdunya','zaman')+'/kapak/kapak.py').read()
U='file://'+P+'/index.html#temiz';exec(Z[Z.index('def isin'):Z.index('def A():')]);JS=re.search(r"JS='''(.*?)'''",Z,re.S).group(1)
CAM="const kad=(t,x,z,gs)=>{const s=SHN(t);s.show=null;s.fix={x,z,gs,push:0};Object.assign(SH_[shotIdx(t)],{x,z,gs,push:0,show:null,nz:0})};"
ISO="([id,t,o])=>{render(t);"+CAM+"""kad(t,track(id,t).x,o.z,1700);
 for(const e of TL[id])if(e.t<=t+.3){if(o.look)e.look=o.look;if(o.emo&&e.emo)e.emo=o.emo;if(o.H&&e.H)e.H=o.H;delete e.act}
 if(o.emo)EX(id,{t:t-1,emo:o.emo,look:o.look,H:o.H});TL[id].sort((a,b)=>a.t-b.t);USTA.tut.length=0;render(t);const e=actorEl(id),v=e.ownerSVGElement;let n=e;
 while(n!==v){for(const y of n.parentNode.children)if(y!==n&&y.tagName!=='defs')y.style.display='none';n=n.parentNode}
 for(const x of document.body.children)if(!x.contains(v))x.style.display='none';for(const q of [document.body,document.documentElement,v])q.style.background='transparent';const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}"""
FON="([t,x,z,gs])=>{render(t);"+CAM+"kad(t,x,z,gs);WIN.length=0;render(t);for(const id in CAST){const e=actorEl(id);if(e){let n=e;n.style.display='none'}}}"
IM={}
def kes(n,w,ol=5):
    i=np.array(Image.open(f'{D}/_h_{n}.png').convert('RGBA'));i[...,3][i[...,3]<150]=0;i=Image.fromarray(i);i=i.crop(i.getbbox());k=w*2/i.width;i=i.resize((w*2,round(i.height*k)),Image.LANCZOS)
    q=ol*2+6;b=Image.new('RGBA',(i.width+2*q,i.height+2*q));b.paste(i,(q,q));al=np.array(b)[...,3];d=edt(al<128);o=np.zeros(al.shape+(4,),np.uint8);o[...,:3]=255;o[...,3]=(np.clip(ol*2+.5-d,0,1)*255).astype(np.uint8)
    r=Image.alpha_composite(Image.fromarray(o),b);r.save(f'{D}/_{n}.png');IM[n]=(r.width/2,r.height/2,q/2)
def koy(n,x,y,rot=0,ex=''):
    w,h,q=IM[n];return f'<img src="_{n}.png" style="left:{x-q}px;top:{y-q}px;width:{w}px;transform:rotate({rot}deg);filter:drop-shadow(0 7px 7px rgba(8,10,40,.45));{ex}">'
S=[['pofi','PA',{'z':2.2,'look':[2200,900],'emo':'shock','H':'up'}],['pitir','T',{'z':2.2,'look':[2200,1000],'emo':'fear','H':'up'}],['hoppo','PH',{'z':2.1,'look':[-900,900],'emo':'fear','H':'up'}],['pitir2','T',{'z':2.2,'look':[-600,900],'emo':'shock','H':'cup'}]]
F=[['f1','AYA+2.6',760,1.05,1745],['f2','sA(207)+2.2',760,.92,1690]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if 'hizli' not in sys.argv:
        for n,i,o in S:
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);print(n,g.evaluate(ISO,[i,g.evaluate('sA(33)+1'),o]));g.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);g.close()
        for n,t,x,z,gs in F:
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);g.evaluate(FON,[g.evaluate(t),x,z,gs]);g.screenshot(path=f'{D}/_{n}.png');g.close()
        g=b.new_page(viewport={'width':1600,'height':1400});g.goto(U);defs=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        for n,e in (('halka','SF.halka(800,700,520,AYA+2.6)' if g.evaluate("typeof SF.halka==='function'&&0") else 'halkaG(AYA+2.6)'),('dev','DEVK(sA(207)+2.2)')):
            s=g.evaluate(e);h=b.new_page(viewport={'width':1600,'height':1400},device_scale_factor=2);h.set_content(f'<body style="margin:0"><svg width="1600" height="1400" viewBox="0 0 1600 1400"><defs>{defs}</defs><g id="q">{s}</g></svg>')
            print(n,h.evaluate("(()=>{const q=document.getElementById('q'),r=q.getBBox();document.querySelector('svg').setAttribute('viewBox',[r.x-20,r.y-20,r.width+40,r.height+40].join(' '));return [r.x,r.y,r.width,r.height]})()"));h.screenshot(path=f'{D}/_{n}.png',omit_background=True);h.close()
        g.close()
    if 'ham' in sys.argv:sys.exit()
    exec(open(D+'/duzen.py',encoding='utf8').read())
    for n,f in (('kapak',A),('kapak2',B2)):
        open(f'{D}/{n}.html','w').write(f);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/{n}.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300);print(n,g.evaluate(JS))
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/{n}.jpg',quality=95,subsampling=0);g.close()
    b.close()
