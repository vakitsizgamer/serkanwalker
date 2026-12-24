import json,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
S=[('a','VUR-.12','{x:770,z:1.1,gs:1865,push:0,show:null,nz:0}')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');I=[]
    for n,t,c in S:
        pg=b.new_page(viewport={'width':1920,'height':1080});pg.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/zaman/index.html#temiz')
        pg.evaluate("()=>{ZM.hud=()=>'';const t=%s,s=SHN(t),c=%s;Object.assign(SH_[shotIdx(t)],c);s.show=null;s.nz=0;render(t)}"%(t,c))
        pg.add_style_tag(content="#x{position:fixed;left:34px;top:4px;font:900 168px 'Poppins','DejaVu Sans';line-height:1.06;letter-spacing:-5px;color:#FFE14F;-webkit-text-stroke:36px #1B1B1F;paint-order:stroke fill}#x b{color:#fff;font-weight:900}")
        pg.evaluate("()=>{const d=document.createElement('div');d.id='x';d.innerHTML='ZAMANI<br><b>ÇALDI!</b>';document.body.appendChild(d)}")
        im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS);im.save('kapak.jpg',quality=93);I.append(im)
    b.close()
