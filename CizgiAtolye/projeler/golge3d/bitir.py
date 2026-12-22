"""Kareler + altyazı + mix -> out.mp4.  python3 bitir.py [son_saniye] [cikti]"""
import sys,subprocess,os
from PIL import Image,ImageDraw,ImageFont
from zaman import *
son=float(sys.argv[1]) if len(sys.argv)>1 else D;cik=sys.argv[2] if len(sys.argv)>2 else 'out.mp4'
FN='/root/.fonts/Poppins-Bold.ttf';f=ImageFont.truetype(FN,56);fk=ImageFont.truetype(FN,36);os.makedirs('test/alt',exist_ok=True)
def sar(tx):
    best=[tx]
    if f.getlength(tx)>860:
        w=tx.split();best=min(([' '.join(w[:i]),' '.join(w[i:])] for i in range(1,len(w))),key=lambda q:max(map(f.getlength,q)))
    return best
def kutu(k,tx,p):
    L=sar(tx);W=int(max(f.getlength(l) for l in L))+84;H=74*len(L)+44;S=Image.new('RGBA',(1080,300));d=ImageDraw.Draw(S);x=(1080-W)//2;y=40
    d.rounded_rectangle((x,y,x+W,y+H),34,fill=(255,255,255,240),outline=(30,24,48,255),width=6)
    ad,r=(('Pofi',(22,150,136,255)) if k=='P' else ('Pıtır',(226,88,150,255)));w=int(fk.getlength(ad))+52
    d.rounded_rectangle((x+34,y-34,x+34+w,y+22),28,fill=r,outline=(30,24,48,255),width=5);d.text((x+34+w/2,y-6),ad,font=fk,fill='white',anchor='mm')
    for i,l in enumerate(L):d.text((540,y+62+74*i),l,font=f,fill=(30,24,48,255),anchor='mm')
    assert W<=1000,tx;S.save(p)
inp=['-framerate','30','-i','fr/%05d.jpg'];flt=f'[0:v]tpad=stop_mode=add:stop_duration=3:color=black,trim=0:{D},format=yuv444p[v0]';son_e='v0';n=0
for i,(k,a,b,t,tx) in enumerate(R):
    if t>=son:break
    p=f'test/alt/{i}.png';kutu(k,tx,p);inp+=['-i',p];n+=1
    e=min(t+b-a+.3,BLK,(R[i+1][3]-.03) if i+1<len(R) else 99);flt+=f";[{son_e}][{n}:v]overlay=0:1440:enable='between(t,{t-.05:.3f},{e:.3f})'[v{n}]";son_e=f'v{n}'
n+=1;inp+=['-i','mix.wav'];flt+=f";[{son_e}]format=yuv420p[v];[{n}:a]volume=2.6dB,alimiter=limit=.87:level=0,aresample=48000[a]"
subprocess.run(['ffmpeg','-y','-v','error',*inp,'-filter_complex',flt,'-map','[v]','-map','[a]','-t',str(son),'-r','30','-c:v','libx264','-preset','medium','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-ac','2','-movflags','+faststart',cik],check=True)
