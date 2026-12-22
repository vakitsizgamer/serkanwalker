from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('HATA',e));g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/kahraman/index.html')
    g.evaluate('render(2.1)');g.screenshot(path='zorgon.jpg',type='jpeg',quality=90)
    g.evaluate("window.YUZ=1;for(const k of ['PA','PH','T','B'])CAST[k].y=-2500;KST.simsek=()=>'';render(2.1)");g.screenshot(path='zorgon_yuz.jpg',type='jpeg',quality=88)
    b.close()
s=Image.new('RGB',(1600,1422))
for i,f in enumerate(('zorgon.jpg','zorgon_yuz.jpg')):s.paste(Image.open(f).resize((800,1422)),(i*800,0))
s.save('/tmp/claude-0/s/604283408182/scratchpad/z.jpg')
