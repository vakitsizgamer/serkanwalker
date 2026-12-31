# Fıstık pozları: python3 fistik_test.py out.jpg
import sys,os
from playwright.sync_api import sync_playwright
P=["{agiz:'pant',ag:.6}","{nef:1}","{agiz:'hav',ag:1,bas:{pit:-.6,rot:-8},kul:[[40,20],[40,20]],L:[-30,-24],R:[30,-24]}","{agiz:'o',ag:1,buyuk:1,kalk:1,kul:[[70,30],[70,30]],goz:[1,1]}","{sik:1,agiz:'sik',jole:1,kul:[[60,-40],[20,60]],bas:{rot:12}}","{agiz:'yala',dil:1,jole:.6,goz:[.8,.8],bak:[0,8]}","{mutlu:1,goz:[0,0],agiz:'pant',ag:.8,R:[96,-128,{avuc:1,ac:.6,on:1}]}","{agiz:'sad',kas:-1,bas:{rot:-6,pit:.4},kul:[[-10,-10],[-10,-10]],bak:[0,7]}","{agiz:'w',goz:[0,0],bas:{yaw:.7}}","{agiz:'pant',ag:.5,bas:{yaw:-1,rot:10},bak:[-9,0]}"]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1900,'height':860});e=[];g.on('pageerror',lambda x:e.append(str(x)));g.goto('file://'+os.path.abspath('index.html'));g.evaluate('render(2)')
    g.evaluate("""P=>{const s=P.map((q,i)=>{const p=FST.bos();const o=eval('('+q+')');Object.assign(p,o);p.bas={...FST.bos().bas,...(o.bas||{})};p.kid='t'+i;return `<g transform="translate(${190+(i%5)*375} ${i<5?395:825}) scale(1.22)">${FST.ciz(p)}</g>`}).join('');document.body.innerHTML=`<svg width="1900" height="860" style="background:#9AD4F5">${[...document.querySelectorAll('#stage defs')].map(x=>x.outerHTML).join('')}${s}</svg>`}""",P)
    g.screenshot(path=sys.argv[1],type='jpeg',quality=90);print(e);b.close()
