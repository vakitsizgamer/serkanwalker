"""Bitmis parcalarda ust kenara degen siyah kontur (kesilen sapka, bas) arar: python3 ustkenar.py 4 5"""
import sys,subprocess,numpy as np
for k in map(int,sys.argv[1:]):
    p=subprocess.Popen(['ffmpeg','-v','error','-i',f'parca/{k}.mp4','-vf','fps=10,crop=1600:4:0:0','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    i=0;T0=k*5351/60;acik=None
    while True:
        b=p.stdout.read(1600*4*3)
        if len(b)<1600*4*3:break
        a=np.frombuffer(b,np.uint8).reshape(4,1600,3);d=np.nonzero((a.max(2)<48).all(0))[0];t=T0+i/10;i+=1
        if len(d)>3:
            if acik and t-acik[1]<.25:acik[1]=t;acik[3]=max(acik[3],len(d))
            else:
                if acik:print(k,*acik,flush=True)
                acik=[round(t,1),t,int(d.mean()),len(d)]
    if acik:print(k,*acik)
