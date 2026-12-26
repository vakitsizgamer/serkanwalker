# 3. kapak (RPG): python3 kapak/kapak3.py [hizli] -> kapak3.jpg (SEVİYE 1! + can 8/100, karşıda Kök Bekçi)
import os,sys
D=os.path.dirname(os.path.abspath(__file__));S_=open(D+'/kapak.py',encoding='utf8').read();exec(S_[:S_.index("S=[['pofi'")].replace('__file__',repr(D+'/kapak.py')))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if 'hizli' not in sys.argv:
        g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);print(g.evaluate(ISO,['PA',g.evaluate('sA(33)+1'),{'z':2.2,'look':[2300,1100],'emo':'fear','H':'up'}]));g.screenshot(path=f'{D}/_h_pofi3.png',omit_background=True);g.close()
        g=b.new_page(viewport={'width':1600,'height':1400});g.goto(U);defs=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        for n,e in (('bekci','SF.bekci(0,0,1,{kol:0,yon:-1,isik:1})'),('tepsi','SF.tepsi(1)'),('kasik','SF.kasik(1)')):
            s=g.evaluate(e);h=b.new_page(viewport={'width':1200,'height':1200},device_scale_factor=2);h.set_content(f'<body style="margin:0"><svg width="1200" height="1200" viewBox="0 0 1600 1400"><defs>{defs}</defs><g id="q">{s}</g></svg>')
            print(n,h.evaluate("(()=>{const q=document.getElementById('q'),r=q.getBBox();document.querySelector('svg').setAttribute('viewBox',[r.x-60,r.y-60,r.width+120,r.height+120].join(' '));return [r.x,r.y,r.width,r.height]})()"));h.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);h.close()
        g.close()
    if 'ham' in sys.argv:sys.exit()
    exec(open(D+'/duzen3.py',encoding='utf8').read())
    open(f'{D}/kapak3.html','w').write(C3);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/kapak3.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300);print(g.evaluate(JS))
    Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/kapak3.jpg',quality=95,subsampling=0);b.close()
