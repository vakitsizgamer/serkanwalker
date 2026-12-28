# 1280x720 kapaklar: python3 kapak/kapak.py [hizli] -> kapak.jpg (SEVİYE 99!), kapak2.jpg (HANGİ PITIR?), kapak3.jpg (1000 GECE!) ; "hizli": figürler hazırsa yalnız kompozisyon
import os,sys
D=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(D);E1=P.replace('sifirdunya2','sifirdunya')+'/kapak/kapak.py'
S_=open(E1,encoding='utf8').read();S_=S_[:S_.index("S=[['pofi'")].replace('__file__',repr(D+'/kapak.py')).replace("P.replace('sifirdunya','zaman')","P.replace('sifirdunya2','zaman')");exec(S_)
S=[['bidik','B','sA(180)+.6',{'z':2.3,'look':[2400,1300],'emo':'focus','H':'rest'}],['bidik3','B','sA(37)+3',{'z':2.3,'look':[1500,900],'emo':'sad','H':'rest'}],['pofi','PA','sA(112)+1',{'z':2.2,'look':[2300,1300],'emo':'shock','H':'cup'}],['pitir','T','sA(116)+1',{'z':2.2,'look':[2300,700],'emo':'fear','H':'up'}],['oteki','T','sA(104)+1',{'z':2.2,'look':[-1300,700],'emo':'mischief','H':'rest'}]]
SV=[['el','kolG(3,0,0,1,[520,900])+gW(0,0,1,-14,elG(3,1))',1.1],['anahtar','AKLG(1,2)',1.2],['dev',"DEVG('#54407E',1)",1]]
if __name__=='__main__':
 with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if 'hizli' not in sys.argv:
        for n,i,t,o in S:
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U);print(n,g.evaluate(ISO,[i,g.evaluate(t),o]));g.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);g.close()
        g=b.new_page(viewport={'width':1600,'height':1400});g.goto(U);defs=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        for n,e,_ in SV:
            try:s=g.evaluate(e)
            except Exception as x:print(n,str(x)[:120]);continue
            h=b.new_page(viewport={'width':1400,'height':1400},device_scale_factor=1.5);h.set_content(f'<body style="margin:0"><svg width="1400" height="1400"><defs>{defs}</defs><g id="q">{s}</g></svg>')
            print(n,h.evaluate("(()=>{const q=document.getElementById('q'),r=q.getBBox();document.querySelector('svg').setAttribute('viewBox',[r.x-40,r.y-40,r.width+80,r.height+80].join(' '));return [r.x,r.y,r.width,r.height]})()"));h.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);h.close()
        g.close()
    if 'ham' in sys.argv:sys.exit()
    exec(open(D+'/duzen.py',encoding='utf8').read())
    for n,f in (('kapak',A),('kapak2',B2),('kapak3',C3)):
        open(f'{D}/{n}.html','w').write(f);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/{n}.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300);print(n,g.evaluate(JS))
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/{n}.jpg',quality=95,subsampling=0);g.close()
    b.close()
