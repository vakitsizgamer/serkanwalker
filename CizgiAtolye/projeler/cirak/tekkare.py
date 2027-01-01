# tek karelik sıçrama/parlama (küçük bölge dahil): python3 tekkare.py k   → bir kare değişip hemen geri dönen 16x15'lik bloklar
import sys,json,subprocess,numpy as np
k=int(sys.argv[1]);Q=(int(json.load(open('data.json'))['D']*60)+7)//8;W,H=256,144;B=16;E=float(sys.argv[2]) if len(sys.argv)>2 else 14
p=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i',f'parca/{k}.mp4','-vf',f'scale={W}:{H}:flags=area','-pix_fmt','gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
bl=lambda x:x.reshape(H//B,B,W//B,B).mean((1,3))
a=b=None;i=0;out=[]
while True:
    r=p.stdout.read(W*H)
    if len(r)<W*H:break
    c=np.frombuffer(r,np.uint8).reshape(H,W).astype(np.float32)
    if a is not None:
        d1,d2,e=bl(np.abs(b-a)),bl(np.abs(c-b)),bl(np.abs(c-a))
        m=np.minimum(d1,d2);s=(m>E)&(e<.35*m)
        if s.any():
            y,x=np.argwhere(s)[0];out.append((i-1,int(s.sum()),float(m[s].max()),int(x*B*7.5),int(y*B*7.5)))
    a,b=b,c;i+=1
for f,n,m,x,y in out:print('%.3f sn  blok %d  fark %.0f  @%d,%d'%((k*Q+f)/60,n,m,x,y))
print('parca',k,'bitti, kare',i,'tek karelik',len(out))
