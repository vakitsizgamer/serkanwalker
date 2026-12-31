# Mırmır pozları: python3 kedi_test.py out.jpg
import sys
from playwright.sync_api import sync_playwright
P=["{}","{nef:1,bal:24}","{R:[126,-126,{avuc:1,ac:1,rot:8}],agiz:'o',ag:1,kas:-1,yas:.3}","{R:[103,31,{sy:.85,sx:1.1}],agiz:'gul',kul:[12,-6]}","{goz:[0,.55],agiz:'yan',tac:{dy:0},kas:-1,bak:[0,0]}","{yas:1,kas:1,goz:[1,1],buyuk:1,agiz:'o',ag:.6}","{poz:1,goz:[1,1]}","{poz:1,goz:[1,1],agiz:'miyav',ag:1}","{poz:1,mutlu:1,agiz:'gul',R:[70,-120,{avuc:1,ac:.6}]}","{agiz:'esne',ag:1,bas:{x:0,y:-14,rot:-6,yaw:0,pit:-.8},kas:1}"]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1900,'height':820});e=[];g.on('pageerror',lambda x:e.append(str(x)));g.goto('file://'+__import__("os").path.abspath("index.html")+'');g.evaluate('render(16)')
    g.evaluate("""P=>{const s=P.map((q,i)=>{const p=MRM.bos();const o=eval('('+q+')');Object.assign(p,o);p.bas={...MRM.bos().bas,...(o.bas||{})};p.kid='t'+i;p.kuy=p.poz?MRM.kuyruk(i,{b:[178,196,226,262,282,300,322],A:.9}):MRM.kuyruk(i);return `<g transform="translate(${200+(i%5)*375} ${i<5?300:720}) scale(1.15)">${MRM.ciz(p)}</g>`}).join('');const d=document.querySelector('#stage defs').outerHTML;document.body.innerHTML=`<svg width="1900" height="820" style="background:#9AD4F5">${document.querySelector('#stage')?[...document.querySelectorAll('#stage defs')].map(x=>x.outerHTML).join(''):d}${s}</svg>`}""",P)
    g.screenshot(path=sys.argv[1],type='jpeg',quality=90);print(e);b.close()
