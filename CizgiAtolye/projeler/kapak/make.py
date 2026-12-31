"""Kanal kapağı + profil: python3 make.py  -> videolar/marka/"""
import asyncio,json,os,re,subprocess,sys
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__));M=os.path.join(D,'../../motor2d');OUT=os.path.join(D,'../../../videolar/marka');os.makedirs(OUT,exist_ok=True)
d=json.load(open(D+'/data.json'));n=max([len(v) for v in d['AMP'].values()]+[600])
d['AMP']={k:[0]*n for k in 'PTBH'};d['VIS']={};json.dump(d,open(D+'/data.json','w'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium')
        SEC=sys.argv[1:] or ['kapak','profil']  # python3 make.py kapak -> yalnız kapak
        for name,clip,size in [q for q in [('kapak',(0,1155,1080,607.5),(2560,1440)),('profil',(108,988,858,858),(1080,1080))] if q[0] in SEC]:
            subprocess.run([sys.executable,M+'/build.py',D,name+'.js','kp.js',*(['+hoppo.js','+dino.js','+kapak_post.js'] if name=='kapak' else [])],check=True,stdout=subprocess.DEVNULL)
            pg=await b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=3);er=[]
            pg.on('pageerror',lambda e:er.append(str(e)))
            await pg.goto('file://'+D+'/index.html');await pg.wait_for_timeout(500);await pg.evaluate('initShots();SH_[0].x=CX;SH_[0].z=CZ;SH_[0].push=0;render(0.4);window.finish&&finish();document.querySelectorAll(".shd").forEach(e=>e.remove());document.querySelectorAll("rect[fill^=\\"url(#vig\\"]").forEach(e=>e.remove())')
            await pg.evaluate("document.fonts.load('60px Fr','ÇöyşgA')");await pg.wait_for_timeout(300)
            f=f'{D}/_{name}.png';await pg.screenshot(path=f,clip=dict(zip(('x','y','width','height'),clip)))
            subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-vf',f'scale={size[0]}:{size[1]}:flags=lanczos',f'{OUT}/Cizgi_Atolye_{name}.png'],check=True);os.remove(f);print(name,er)
        await b.close()
asyncio.run(main())
