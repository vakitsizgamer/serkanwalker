# bitmiş parçalar güncel sahneyle aynı mı? python3 guncel.py <parça klasörü> <adım sn> <işçi> <işçi sayısı> [ilk parça son parça]
# her örnekte index.html'i çizer, videodaki kareyle karşılaştırır; farklıysa parça eski sürümdendir
import sys,os,io,json,subprocess
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
kl,ad,w,W=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);k0,k1=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (0,7)
N=int(json.load(open('data.json'))['D']*60);Q=(N+7)//8;st=int(ad*60);S=(480,270)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(700);top=0
    for k in range(k0,k1+1):
        if k%W!=w:continue
        f=f'{kl}/{k}.mp4';kotu=[];n=0
        q=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f"select='not(mod(n,{st}))',scale={S[0]}:{S[1]}:flags=area",'-vsync','0','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
        while True:
            r=q.stdout.read(S[0]*S[1]*3)
            if len(r)<S[0]*S[1]*3:break
            fr=k*Q+n*st;n+=1;g.evaluate(f'render({fr/60})');a=np.asarray(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=92))).convert('RGB').resize(S,Image.BOX),dtype=np.int16)
            d=np.abs(a-np.frombuffer(r,np.uint8).reshape(S[1],S[0],3)).mean(2);m=d[:264,:].reshape(22,12,40,12).mean((1,3));
            if m.max()>14:kotu.append((round(fr/60,2),int((m>14).sum()),int(m.max())))
        print(f'parca {k}: {n} ornek, farkli {len(kotu)}',kotu[:12],flush=True)
    b.close()
