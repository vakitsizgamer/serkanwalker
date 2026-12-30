# 1280x720 kapaklar: python3 kapak/kapak.py [hizli] -> kapak.jpg (SON 1 SAAT!), kapak2.jpg (BU DEV KİM?), kapak3.jpg (SAKIN DOKUNMA!) ; "hizli": figürler hazırsa yalnız kompozisyon ; "yalniz=ad,ad" yalnız o figürler
import os,sys
D=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(D);E1=P.replace('son_saat','sifirdunya')+'/kapak/kapak.py'
S_=open(E1,encoding='utf8').read();S_=S_[:S_.index("S=[['pofi'")].replace('__file__',repr(D+'/kapak.py')).replace("P.replace('sifirdunya','zaman')","P.replace('son_saat','zaman')").replace("WIN.length=0;","");exec(S_)
ISO=ISO.replace("USTA.tut.length=0;","USTA.tut.length=0;USTA.points.length=0;if(o.pt)USTA.points.push(PTN(id,o.ph,t-2,t+2,q=>[track(id,q).x+o.pt[0],o.pt[1]],.01,.01));")
S=[['pofi','PA','sA(71)+1',{'z':2.2,'look':[-900,2400],'emo':'shock','H':'up'}],['pitir','T','sA(71)+1',{'z':2.2,'look':[1900,2400],'emo':'shock','H':'up'}],['pitir2','T','sA(71)+1',{'z':2.2,'look':[2300,1500],'emo':'fear','H':'cup'}],['pofi3','PA','sA(71)+1',{'z':2.0,'look':[2300,900],'emo':'awe','H':'rest','ph':1,'pt':[205,190]}],['pitir3','T','sA(71)+1',{'z':2.2,'look':[2300,900],'emo':'shock','H':'up'}],['bidik','B','sA(35)+1',{'z':2.2,'look':[-900,2200],'emo':'fear','H':'up'}]]
KR="KRVN.krv(5,{em:'%s',bk:[%s],ct:1,bacak:1,el:%s,ds:%s,er:%s,avuc:%s})"
SV=[['dev',KR%('kararli','-.7,.55','[[-560,-560],[470,-250]]','[[-520,-760],[500,-470]]','[-150,-8]','[1,.2]'),1.5],['dev2',KR%('telas','-.6,.7','[[-372,-300],[372,-300]]','[[-440,-500],[440,-500]]','[8,-8]','[.35,.35]'),1.5],['kalp','KRVN.KALP(1.57/5,0,2.2,1)',1.5],['parca','CZ.parca(12,4)',2],['parca2','CZ.parca(5,3)',2]]
GOK='''(()=>{const b=190,H=new Set(HOL.map(q=>q.join()));let h='',m='';for(let j=0;j<5;j++)for(let i=0;i<8;i++){const d=CZ.hucre(i+4,j+1,b,-60+i*b,-90+j*b);if(H.has(i+','+j))h+=`<path d="${d}" fill="url(#zAks)" stroke="#123A78" stroke-width="13" stroke-linejoin="round"/>`;else m+=`<path d="${d}" fill="none" stroke="#EAF9FF" stroke-width="5" opacity=".55"/>`}return m+h})()'''
def gok(g,b,ad,delik,d):
    s=g.evaluate(GOK.replace('HOL',str(delik)));h=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);h.set_content(f'<body style="margin:0"><svg width="1280" height="720"><defs>{d}</defs>{s}</svg>');h.screenshot(path=f'{D}/_{ad}.png',omit_background=True);h.close()
if __name__=='__main__':
 with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if 'hizli' not in sys.argv:
        Y=[a[7:].split(',') for a in sys.argv if a.startswith('yalniz=')];Y=Y[0] if Y else None
        for n,i,t,o in S:
            if Y and n not in Y:continue
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U)
            try:print(n,g.evaluate(ISO,[i,g.evaluate(t),o]));g.screenshot(path=f'{D}/_h_{n}.png',omit_background=True)
            except Exception as x:print(n,'HATA',str(x)[:200])
            g.close()
        g=b.new_page(viewport={'width':1600,'height':1400});g.goto(U);g.evaluate('render(520)');defs=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        gok(g,b,'gok1',[[0,0],[1,1],[2,0],[5,0],[6,0],[6,1],[7,2]],defs);gok(g,b,'gok3',[[0,0],[1,0],[1,1],[3,0],[4,0],[4,1],[6,1],[7,0]],defs)
        for n,e,_ in SV:
            if Y and n not in Y:continue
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
