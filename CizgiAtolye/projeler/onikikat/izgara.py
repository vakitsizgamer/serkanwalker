# her katın boş seti + dünya koordinat ızgarası (eşya tabanlarını ölçmek için): izgara.py out.jpg
import sys,io
from PIL import Image
from playwright.sync_api import sync_playwright
T=['.1','t2+3','t3+3','t4+3','IT6-3','IT6+3','t6+2','t7+2','t8+3','tM+1','t9+2','t10+3','GIR+2','t12+3','tF+2']
JS="""t=>{render(t);const f=SCENE.room(t);const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-700 700 2500 1000');s.setAttribute('width',1250);s.setAttribute('height',500);let g='';for(let x=-600;x<=1700;x+=100)g+=`<path d="M${x} 1100 V1700" stroke="${x%500?'#0008':'#F00'}" stroke-width="${x%500?1:3}"/><text x="${x}" y="1690" font-size="26" fill="#00F">${x}</text>`;for(let h=0;h<=350;h+=50)g+=`<path d="M-700 ${1500-h} H1800" stroke="${h%100?'#0008':'#F0F'}" stroke-width="2"/><text x="-695" y="${1500-h-3}" font-size="26" fill="#00F">${h}</text>`;s.innerHTML=[...document.querySelectorAll('defs')].map(d=>'<defs>'+d.innerHTML+'</defs>').join('')+f+g;document.body.innerHTML='';document.body.style.margin=0;document.body.append(s)}"""
ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
    for t in T:
        g=b.new_page(viewport={'width':1250,'height':500});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html')
        try:g.evaluate(JS,g.evaluate(t))
        except Exception as e:print(t,str(e)[:200])
        ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'));g.close()
G=Image.new('RGB',(2500,500*((len(ims)+1)//2)))
for i,m in enumerate(ims):G.paste(m,(i%2*1250,i//2*500))
G.save(sys.argv[1])
