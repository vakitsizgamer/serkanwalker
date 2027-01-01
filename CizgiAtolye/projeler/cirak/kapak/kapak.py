# 1280x720 kapaklar: python3 kapak/kapak.py [hizli] -> kapak.jpg (SAKIN AÇMA!), kapak2.jpg (FREN NEREDE?), kapak3.jpg (ÇUVALDA NE VAR?) ; "hizli": figürler hazırsa yalnız kompozisyon ; "ham": yalnız figürler
import os,sys
D=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(D);E1=P.replace('cirak','sifirdunya')+'/kapak/kapak.py'
S_=open(E1,encoding='utf8').read();S_=S_[:S_.index("S=[['pofi'")].replace('__file__',repr(D+'/kapak.py')).replace("P.replace('sifirdunya','zaman')","P.replace('cirak','zaman')").replace("WIN.length=0;","");exec(S_)
AC="(()=>{let b=0,q=0;for(let t=SPK0+3;t<KPI;t+=.05){const a=ampOf('%s',t);if(a>b+.01){b=a;q=t}}return q})()" # ağzın en açık olduğu an
S=[['noel','PN',AC%'PN',{'z':1.3,'look':[2600,900],'emo':'shock','H':'up'}],['pitir','T',AC%'T',{'z':1.9,'look':[-900,1100],'emo':'excited','H':'up'}],
 ['pitir3','T',AC%'T',{'z':1.9,'look':[2600,1100],'emo':'shock','H':'up'}],['pofi3','PA',AC%'PA',{'z':1.8,'look':[2600,1300],'emo':'shock','H':'up'}]]
FN=[('_bg1',"t7+.2",1250,.9,1700),('_bg3','sA(13)+1',3000,1.1,1700)]
SV=[['kutu',"CZR.kutu({m:[1,1,1,1,0],ac:.3,isik:1})",2],['cuval',"CZR.cuval({kip:.3})+SKGZ(1.2,1)",2]]
# kızak: filmin kendi sahnesinden altyazısız, saatsiz plan
KZ="([t,x,z,gs,em])=>{render(t);"+CAM+"""kad(t,x,z,gs);for(const id in em){for(const e of TL[id])if(e.t<=t+.3){const q=em[id];e.emo=q[0];e.H=q[1];if(q[2])e.look=q[2];delete e.act}EX(id,{t:t-1,emo:em[id][0],H:em[id][1],look:em[id][2]||'CAM'});TL[id].sort((a,b)=>a.t-b.t)}render(t);
 for(const g of document.querySelectorAll('g'))if((g.getAttribute('transform')||'').startsWith('translate(1352 912)'))g.style.display='none'}"""
if __name__=='__main__':
 with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    if 'hizli' not in sys.argv:
        for n,i,t,o in S:
            g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U)
            try:print(n,g.evaluate(ISO,[i,g.evaluate(t),o]));g.screenshot(path=f'{D}/_h_{n}.png',omit_background=True)
            except Exception as x:print(n,'HATA',str(x)[:200])
            g.close()
        g=b.new_page(viewport={'width':1920,'height':1080});g.goto(U)
        g.evaluate(KZ,[g.evaluate('TRB+.95'),560,.84,2110,{'PN':['shock','up','CAM'],'T':['excited','up','CAM'],'PA':['fear','cup','CAM'],'PH':['shock','up','CAM'],'B':['fear','cup','CAM']}]);g.screenshot(path=f'{D}/_kizak.png')
        for n,t,x,z,gs in FN:
            q=b.new_page(viewport={'width':1920,'height':1080});q.goto(U);q.evaluate(FON,[q.evaluate(t),x,z,gs]);q.evaluate("for(const g of document.querySelectorAll('g'))if((g.getAttribute('transform')||'').startsWith('translate(1352 912)'))g.style.display='none'");q.screenshot(path=f'{D}/{n}.png');q.close()
        defs=g.evaluate("[...document.querySelectorAll('defs')].map(d=>d.innerHTML).join('')")
        for n,e,k in SV:
            try:s=g.evaluate(e)
            except Exception as x:print(n,str(x)[:160]);continue
            h=b.new_page(viewport={'width':1000,'height':1000},device_scale_factor=k);h.set_content(f'<body style="margin:0"><svg width="1000" height="1000"><defs>{defs}</defs><g id="q">{s}</g></svg>')
            print(n,h.evaluate("(()=>{const q=document.getElementById('q'),r=q.getBBox();document.querySelector('svg').setAttribute('viewBox',[r.x-20,r.y-20,r.width+40,r.height+40].join(' '));return [r.x,r.y,r.width,r.height]})()"));h.screenshot(path=f'{D}/_h_{n}.png',omit_background=True);h.close()
        g.close()
    if 'ham' in sys.argv:b.close();sys.exit()
    exec(open(D+'/duzen.py',encoding='utf8').read())
    for n,f in (('kapak',A),('kapak2',B2),('kapak3',C3)):
        open(f'{D}/{n}.html','w').write(f);g=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=2);g.goto(f'file://{D}/{n}.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(300);print(n,g.evaluate(JS))
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS).save(f'{P}/{n}.jpg',quality=95,subsampling=0);g.close()
    b.close()
