# 3. kapak: python3 kapak/kapak3.py -> kapak3.jpg (KOLUNA BAK!): yarısı yeşile dönen Pıtır, arkada 4. kat koridoru
import os,sys
D=os.path.dirname(os.path.abspath(__file__));S=open(D+'/kapak.py',encoding='utf8').read();exec(S[:S.index("S=[['pofi'")].replace('__file__',repr(D+'/kapak.py')))
from scipy.ndimage import gaussian_filter as gf
YES="""()=>{for(const e of document.getElementById('slotT').querySelectorAll('[fill],[stroke]')){for(const a of ['fill','stroke']){const v=(e.getAttribute(a)||'').toUpperCase();if(TREN[v])e.setAttribute(a,TREN[v])}if((e.getAttribute('fill')||'').toUpperCase()==='#FFFFFF'&&+e.getAttribute('rx')>50)e.setAttribute('fill','#E6FF8A')}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if 'hizli' not in sys.argv:
        for n,i,o in (('pof3','PA',{'x':600,'z':2.2,'look':[1500,1200],'emo':'shock','H':'up'}),('pit3','T',{'x':1200,'z':2.2,'look':[-300,900],'emo':'fear','H':'up'})):
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);print(n,g.evaluate(ISO,[i,g.evaluate('sA(4)+1'),o]));g.screenshot(path=f'{D}/_h_{n}.png',omit_background=True)
            if i=='T':g.evaluate(YES);g.screenshot(path=f'{D}/_h_pit3y.png',omit_background=True)
            g.close()
        g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U)
        g.evaluate("""()=>{BN.sayac=()=>'';const t=190,s=SHN(t);Object.assign(SH_[shotIdx(t)],{x:330,z:.98,gs:1690,push:0,show:null,nz:0});render(t);for(const k of ['PA','PH','T','D','N','C']){const e=actorEl(k);if(e)e.style.display='none'}}""")
        g.screenshot(path=f'{D}/_h_kor.png');g.close()
    for n in ('pof3','pit3','pit3y'): # gölge ayrı çizilir
        a=np.array(Image.open(f'{D}/_h_{n}.png').convert('RGBA'));a[...,3][a[...,3]<140]=0;Image.fromarray(a).save(f'{D}/_h_{n}.png')
    A=np.array(Image.open(f'{D}/_h_pit3.png').convert('RGBA')).astype(float);Y=np.array(Image.open(f'{D}/_h_pit3y.png').convert('RGBA')).astype(float)
    yy,xx=np.mgrid[:A.shape[0],:A.shape[1]];x0=np.where((A[...,3]>200).any(0))[0][0]
    sin=x0+262+26*np.sin(yy/27)+13*np.sin(yy/11+1);m=(xx<sin).astype(float)
    for cx,cy,r in ((300,560,17),(352,470,12),(322,660,14),(380,610,9)):m=np.maximum(m,((xx-x0-cx)**2+(yy-cy)**2<r*r).astype(float)) # sıçrayan yeşil benekler
    m=np.maximum(m,(((xx-746)/93)**2+((yy-560)/103)**2<1).astype(float)) # göz bütün yeşerir
    m=gf(m,.8)[...,None];Image.fromarray((A*(1-m)+Y*m).round().astype(np.uint8)).save(f'{D}/_h_pity.png')
    kes('pof3',372);kes('pity',520,6)
    k=Image.open(f'{D}/_h_kor.png').convert('RGB').resize((1280,720),Image.LANCZOS);k=Image.fromarray(gf(np.array(k).astype(float),(2.2,2.2,0)).clip(0,255).astype(np.uint8));k.save(f'{D}/_kor.jpg',quality=95)
    H=CSS+f'''<img src="_kor.jpg" style="left:0;top:0;width:1280px"><svg width="1280" height="720">{G}<defs><radialGradient id="ys"><stop offset="0" stop-color="#d8ff6a" stop-opacity=".95"/><stop offset=".5" stop-color="#9be04a" stop-opacity=".45"/><stop offset="1" stop-color="#6fbf3a" stop-opacity="0"/></radialGradient><radialGradient id="vg" cx=".55" cy=".5" r=".75"><stop offset=".35" stop-color="#1a0a33" stop-opacity=".12"/><stop offset="1" stop-color="#1a0a33" stop-opacity=".8"/></radialGradient></defs><rect width="1280" height="720" fill="url(#vg)"/><circle cx="650" cy="350" r="250" fill="url(#ys)"/><g fill="#1a0a22" opacity=".42"><ellipse cx="222" cy="688" rx="160" ry="18"/><ellipse cx="872" cy="696" rx="225" ry="20"/></g></svg>{koy('pof3',34,322,-3)}{koy('pity',610,226,0)}
<svg width="1280" height="720">{G}<circle cx="191" cy="114" r="14" fill="#15112e"/>{yazi('KOLUNA',60,166,150,'#fff',-3,'',2)}{yazi('BAK!',745,150,164,'url(#sari)',-3,'',2)}</svg>'''
    open(f'{D}/kapak3.html','w').write(H);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/kapak3.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300)
    Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/kapak3.jpg',quality=95,subsampling=0)
    b.close()
