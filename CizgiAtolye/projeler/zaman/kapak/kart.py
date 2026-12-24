# kapak icin motordan saydam figurler: python3 kapak/kart.py
import os,json
from playwright.sync_api import sync_playwright
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));U='file://'+os.path.dirname(D)+'/index.html#temiz'
ISO="""([id,t,o])=>{ZM.hud=()=>'';const s=SHN(t);s.show=null;s.nz=0;Object.assign(SH_[shotIdx(t)],{x:o.x,z:o.z,gs:1700,push:0,show:null,nz:0});
 for(const k of [id])for(const e of TL[k])if(e.t<=t+.3){if(o.look)e.look=o.look;if(o.emo&&e.emo)e.emo=o.emo;if(o.H&&e.H)e.H=o.H;delete e.act}
 USTA.tut.length=0;render(t);const e=o.el?document.getElementById(o.el):actorEl(id),v=e.ownerSVGElement;let n=e;
 while(n!==v){for(const y of n.parentNode.children)if(y!==n&&y.tagName!=='defs')y.style.display='none';n=n.parentNode}
 for(const x of document.body.children)if(!x.contains(v))x.style.display='none';for(const q of [document.body,document.documentElement,v])q.style.background='transparent';const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}"""
S=json.loads(os.environ.get('S','null')) or [
 ['pofi','PA','DON+.5',{'x':-290,'z':2.3,'look':[900,900],'emo':'shock','H':'up'}],
 ['pitir','T','DON+.5',{'x':215,'z':2.3,'look':[900,900],'emo':'shock','H':'up'}],
 ['hoppo','PH','DON+.5',{'x':590,'z':2.1,'look':[-900,300],'emo':'suspicion','H':'rest'}],
 ['bidik','B','DON+.5',{'x':890,'z':2.3,'look':[-900,300],'emo':'fear','H':'rest'}]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    for n,i,t,o in S:
        g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);tt=g.evaluate(t);print(n,g.evaluate(ISO,[i,tt,o]));g.screenshot(path=f'{D}/{n}.png',omit_background=True);g.close()
    for n,o in {'zorgon':"{look:[-.75,.55],emo:'happy',amp:.95,L:[-560,-690],R:[520,-330],rot:-3,n:0,lid:.0,kule:0,ciplak:1}",'zorgon2':"{look:[0,.6],emo:'smug',amp:0,L:[-560,-520],R:[560,-520],rot:0,n:0,lid:.25,kule:0,ciplak:1}"}.items():
        g=b.new_page(viewport={'width':1800,'height':1500});g.goto(U)
        s=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        z=g.evaluate("ZOR(11.3,"+o+")");k=g.evaluate("ZM.saat(300,{h:-14,m:-42})")
        g.set_content(f'<body style="margin:0;background:transparent"><svg width="1800" height="1500" viewBox="0 0 1800 1500"><defs>{s}</defs><g transform="translate(960 1420)">{z}</g></svg></body>');g.screenshot(path=f'{D}/{n}.png',omit_background=True)
        if n=='zorgon':g.set_content(f'<body style="margin:0;background:transparent"><svg width="900" height="900" viewBox="0 0 900 900"><defs>{s}</defs><g transform="translate(450 450)">{k}</g></svg></body>');g.screenshot(path=f'{D}/saat.png',omit_background=True,clip={'x':0,'y':0,'width':900,'height':900})
        g.close()
    g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);g.evaluate("()=>{ZM.hud=()=>'';const t=sA(4)+1;Object.assign(SH_[shotIdx(t)],{x:300,z:1.02,gs:1745,push:0,show:null,nz:0});for(const k of ALLC)for(const e of TL[k])if(e.x!==undefined)e.x+=9000;render(t)}");g.screenshot(path=D+'/fon.png');b.close()
W=Image.new('RGB',(1500,900),(90,110,130));x=y=0
for n in ['pofi','pitir','hoppo','bidik','zorgon','zorgon2','saat','fon']:
    im=Image.open(f'{D}/{n}.png').convert('RGBA');bb=im.getbbox();print(n,im.size,bb);im=im.crop(bb);im.thumbnail((370,440));W.paste(im,(x,y),im);x+=375
    if x>1200:x=0;y+=450
W.save('/tmp/claude-0/s/604283408182/scratchpad/kart.jpg')
