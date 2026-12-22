import json,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import glob
L=json.load(open('data.json'))['L'];F='/home/user/serkanwalker/CizgiAtolye/projeler/gunesici/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':1920,'height':1080});pg.goto('file://'+F+'#temiz')
    pg.evaluate("t=>{const s=SHN(t);const c=SH_[shotIdx(t)];Object.assign(c,{x:835,z:1.1,gs:1800,push:0});render(t)}",L[28]['e']+.22)
    pg.add_style_tag(content="#x{position:fixed;left:34px;top:4px;font:900 166px 'Poppins','DejaVu Sans';line-height:1.1;letter-spacing:-4px;color:#FFE14F;-webkit-text-stroke:34px #1B1B1F;paint-order:stroke fill}#x b{color:#fff;font-weight:900}")
    pg.evaluate("()=>{const d=document.createElement('div');d.id='x';d.innerHTML='GÜNEŞ<br><b>BİZİ YUTTU!</b>';document.body.appendChild(d)}")
    im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((1280,720),Image.LANCZOS);im.save('kapak.jpg',quality=93);b.close()
