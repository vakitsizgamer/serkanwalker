# Storyboard / animatik: tam render'dan ÖNCE kullanıcıya onay için.
# Kullanım: python3 motor/storyboard.py projeler/<proje> [sütun=4]
# data.json'daki her satırın ortasından + her olaydan (EV) bir kare alır, altına
# sahne no, zaman, konuşan, altyazı yazar → <proje>/storyboard.jpg ve storyboard.md (tablo).
import asyncio,os,sys,json,io
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw,ImageFont
P=os.path.abspath(sys.argv[1]);C=int(sys.argv[2]) if len(sys.argv)>2 else 4
d=json.load(open(P+'/data.json'));AD={'P':'Pofi','T':'Pıtır','B':'Bıdık'}
items=[]
for l in d['L']:
    cap=' '.join(c[2] for c in l.get('caps',[])).replace('|',' ')
    items.append(((l['s']+l['e'])/2,l['lbl'],AD.get(l['who'],l['who']),cap))
for k,v in d.get('EV',{}).items():
    t=v[0] if isinstance(v,list) else v;items.append((t+.15,k,'olay',''))
items.append((d['D']-1.0,'SON','final',''));items.sort()
def font(s):
    for f in ['/root/.fonts/Poppins-Bold.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(f):return ImageFont.truetype(f,s)
    return ImageFont.load_default()
async def main():
    CH='/opt/pw-browsers/chromium'
    async with async_playwright() as p:
        br=await p.chromium.launch(**({'executable_path':CH} if os.path.exists(CH) else {}))
        pg=await br.new_page(viewport={'width':1080,'height':1920});await pg.goto('file://'+P+'/index.html')
        dims=await pg.evaluate("(()=>{const s=document.querySelector('svg');const b=s.getBoundingClientRect();return [b.width,b.height]})()")
        if dims[0]>dims[1]:await pg.set_viewport_size({'width':1920,'height':1080})
        ims=[]
        for t,*_ in items:
            await pg.evaluate(f"render({t})");ims.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=80))))
        await br.close()
    w=360;h=int(w*ims[0].height/ims[0].width);TH=86;F1,F2=font(20),font(16)
    R=(len(ims)+C-1)//C;G=Image.new('RGB',(C*w,R*(h+TH)),'white');dr=ImageDraw.Draw(G)
    md=['| # | sn | kim | satır / olay | altyazı |','|---|---|---|---|---|']
    for i,(im,(t,lbl,who,cap)) in enumerate(zip(ims,items)):
        x,y=(i%C)*w,(i//C)*(h+TH);G.paste(im.resize((w,h)),(x,y))
        dr.text((x+8,y+h+4),f'{i+1}. {t:.1f} sn  {who}  [{lbl}]',fill='black',font=F1)
        line='';yy=y+h+30
        for wd in cap.split():
            if dr.textlength(line+' '+wd,font=F2)>w-16:dr.text((x+8,yy),line,fill='#333',font=F2);yy+=20;line=wd
            else:line=(line+' '+wd).strip()
        if line and yy<y+h+TH-18:dr.text((x+8,yy),line,fill='#333',font=F2)
        md.append(f'| {i+1} | {t:.1f} | {who} | {lbl} | {cap} |')
    G.save(P+'/storyboard.jpg',quality=85);open(P+'/storyboard.md','w').write('\n'.join(md)+'\n')
    print(P+'/storyboard.jpg',len(items),'kare')
asyncio.run(main())
