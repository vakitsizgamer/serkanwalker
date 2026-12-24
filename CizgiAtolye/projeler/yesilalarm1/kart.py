# kapak figürleri (saydam) + zemin
from playwright.sync_api import sync_playwright
from PIL import Image
import io
U='file:///home/user/serkanwalker/CizgiAtolye/projeler/yesilalarm1/render_kopya.html'
W=[('hoppo','slot_PH',35.6),('pofi','slot_PA',38.2),('pitir','slotT',21.2),('bidik','slotB',22.0),('fistik','slotD',54.0),('mirmir','slotC',45.6),('dino','slotN',8.2)]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=2);g.goto(U,timeout=90000)
    for n,i,t in W:
        g.evaluate("""([i,t])=>{render(t);for(const q of ['L2','LT','LS','PR','fx','stageFront','FG','SCRV','ttl','cap','fade'])$(q).style.display='none';for(const e of $('stageChars').children)e.style.display=e.id===i?'':'none';for(const e of document.querySelectorAll('.shd'))e.style.display='none';if($('shC'))$('shC').style.display='none';for(const r of $('stage').children)if(r.tagName==='rect')r.style.display='none';document.documentElement.style.background=document.body.style.background='transparent'}""",[i,t])
        im=Image.open(io.BytesIO(g.screenshot(omit_background=True)));im=im.crop(im.getbbox());im.save(f'kapak/{n}.png');print(n,im.size)
    g.goto(U,timeout=90000);g.evaluate("""()=>{render(19);for(const q of ['stageChars','PR','fx','stageFront','SCRV','ttl','cap'])$(q).style.display='none'}""");g.screenshot(path='kapak/zemin.png');b.close()
