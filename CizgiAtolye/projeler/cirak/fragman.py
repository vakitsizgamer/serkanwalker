# NOEL BABA'NIN ÇIRAKLARI dikey fragman: python3 fragman.py html | bak out.jpg [t..] | cek <işçi> <işçi_sayısı> | liste
import sys,os,io,json
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__))
def html():
    s=open(D+'/index.html',encoding='utf8').read()
    s=s.replace('width="1920" height="1080" viewBox="-420 840 1920 1080"','width="1080" height="1920" viewBox="0 0 1080 1920"').replace('<rect x="-420" y="840" width="1920" height="1080" fill="url(#vigG)" opacity=".22"/>','<rect width="1080" height="1920" fill="url(#vigG)" opacity=".2"/>').replace('<rect id="fade" x="-420" y="840" width="1920" height="1080"','<rect id="fade" width="1080" height="1920"')
    for a,b in (('hw=960/c.z,x0=c.x-hw-100','hw=540/c.z,x0=c.x-hw-100'),('y1=(c.gs-840)/c.z','y1=c.gs/c.z')):assert a in s,a;s=s.replace(a,b)# kar taneleri dikey kareyi doldurur
    s=s.replace('<style>','<style>@font-face{font-family:LG;src:url(font/luckiest-guy-latin-ext-400-normal.woff2);unicode-range:U+0100-02FF}@font-face{font-family:LG;src:url(font/luckiest-guy-latin-400-normal.woff2);unicode-range:U+0000-00FF}',1).replace('</body>','<div style="position:absolute;top:-99px;font-family:LG">ABÇŞĞ</div><script src="src/fragman.js"></script></body>')
    open(D+'/fragman.html','w',encoding='utf8').write(s)
def sayfa(p,k=1):
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=k);er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.goto('file://'+D+'/fragman.html');g.evaluate('document.fonts.load("20px LG","AŞ").then(()=>document.fonts.ready).then(()=>1)');g.wait_for_timeout(200);print("sayfa hatası",er) if er else 0;return b,g,er
if __name__=='__main__':
    m=sys.argv[1]
    if m!='cek':html()
    if m=='html':sys.exit()
    with sync_playwright() as p:
        if m=='liste':
            b,g,er=sayfa(p,.2);print(er);print(json.dumps(g.evaluate("({D:FSURE,c:FRG.map(c=>[c.t0,c.t1,c.a,c.b]),v:FVO})")));b.close()
        elif m=='bak':
            from PIL import Image,ImageDraw
            b,g,er=sayfa(p,.4);ts=[float(x) for x in sys.argv[3:]] or g.evaluate("FRG.flatMap(c=>[c.t0+.05,c.t0+(c.t1-c.t0)*.55,c.t1-.05])");I=[]
            for t in ts:
                g.evaluate(f'rf({t})');im=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=85))).convert('RGB');ImageDraw.Draw(im).text((8,4),'%.2f'%t,fill='red');I.append(im)
            w,h=I[0].size;c=min(9 if len(I)>12 else 6,len(I));S=Image.new('RGB',(c*w,h*((len(I)+c-1)//c)))
            for i,im in enumerate(I):S.paste(im,((i%c)*w,(i//c)*h))
            S.save(sys.argv[2],quality=85);print('hata',er[:3],S.size);b.close()
        else:
            import subprocess
            w,W=int(sys.argv[2]),int(sys.argv[3]);b,g,er=sayfa(p);n=round(g.evaluate('FSURE')*60);os.makedirs(D+'/frd',exist_ok=True)
            ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','15','-preset','fast','-threads','1',f'{D}/frd/{w}.mp4'],stdin=subprocess.PIPE)
            for i in range(n*w//W,n*(w+1)//W):g.evaluate(f'rf({i}/60)');ff.stdin.write(g.screenshot(type='jpeg',quality=95))
            ff.stdin.close();ff.wait();print('bitti',w,n,er[:3]);b.close()
