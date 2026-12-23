# kapak için motordan saydam figürler (render_kopya.html): Mırmır + eldiven, minik Zorgon
from playwright.sync_api import sync_playwright
from PIL import Image
U='file:///home/user/serkanwalker/CizgiAtolye/projeler/kahraman3/render_kopya.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=1)
    g.goto(U,timeout=90000);g.evaluate("render(41.15)")
    ad=g.evaluate("(()=>{let e=$('cPawL');while(e.parentNode&&e.parentNode.tagName!=='svg'&&!/^slot/.test(e.id))e=e.parentNode;return e.id})()");print('slot',ad)
    g.evaluate("""(id)=>{const e=document.getElementById(id),s=e.ownerSVGElement;for(const x of [...s.children])if(x.tagName!=='defs'&&!x.contains(e))x.style.display='none';let n=e;while(n!==s){for(const y of n.parentNode.children)if(y!==n&&y.tagName!=='defs')y.style.display='none';n=n.parentNode}
      document.body.style.background='transparent';document.documentElement.style.background='transparent';s.style.background='transparent';for(const x of document.body.children)if(!x.contains(s))x.style.display='none';$('shC').style.display='none';const q=e.getBBox();const v=e.getBoundingClientRect();s.setAttribute('viewBox',[v.x-40,v.y-40,(v.width+80),(v.width+80)*1920/1080].join(' '))}""",ad)
    g.screenshot(path='kapak/kedi.png',omit_background=True)
    g.goto(U,timeout=90000);g.evaluate("render(44)")
    s=g.evaluate("SEH.defs+KST.defs+LUN.defs+KST_DEFS()+`<g transform=\"translate(540 1500)\">${ZOR(44,{look:[-.7,-.8],emo:'shock',amp:.9,L:[-440,-700],R:[440,-700],rot:4,n:6,lid:0,kule:0,kask:-24,ciplak:1})}</g>`")
    g.set_content(f'<body style="margin:0;background:transparent"><svg width="1080" height="1920" viewBox="0 0 1080 1920">{s}</svg></body>');g.screenshot(path='kapak/zorgon4.png',omit_background=True);b.close()
for n in ('kedi','zorgon4'):print(n,Image.open(f'kapak/{n}.png').getbbox())
