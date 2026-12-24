import subprocess,numpy as np,re
exec(open('hesap.py').read().split('S=collections.Counter()')[0])
secs=list(dict.fromkeys(x[0] for x in L));F={'pofi1':('P',0),'pofi2':('P',1),'pitir1':('T',0),'pitir2':('T',1),'bidik1':('B',0),'bidik2':('B',1),'hoppo':('H',2),'kubo':('K',2),'muhtar':('M',2)};tk=0
for f,(w,h) in F.items():
    ss=secs if h==2 else (secs[:6],secs[6:])[h];X=[l for l in L if ('P' if l[1]=='Y' else l[1])==w and l[0] in ss]
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'ses/{f}.mp3','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
    n=160;r=np.sqrt((a[:len(a)//n*n].reshape(-1,n)**2).mean(1));db=20*np.log10(r+1e-6);v=db>max(-48,np.percentile(db,95)-34);best=None
    for g in range(12,130,2):
        s=[];b=None;son=0
        for i,q in enumerate(v):
            if q:
                if b is None:b=i
                son=i
            elif b is not None and i-son>g:
                if son-b>12:s.append((b,son))
                b=None
        if b is not None:s.append((b,son))
        if best is None or abs(len(s)-len(X))<abs(len(best[1])-len(X)):best=(g,s)
    k=sum(e-b for b,e in best[1])/100;bek=sum(d(x[1],x[3]) for x in X);tk+=k
    ds=np.array([(e-b)/100 for b,e in best[1]]);ex=np.array([d(x[1],x[3]) for x in X]);c=np.corrcoef(ds,ex)[0,1] if len(ds)==len(ex) else float('nan')
    print(f'{f:7s} sure {len(a)/16000:6.1f} beklenen satir {len(X):2d} bulunan {len(best[1]):2d} (bosluk {best[0]*10}ms) konusma {k:5.1f} tahmin {bek:5.1f} uyum {c:.2f} tepe {np.abs(a).max():.2f}')
print('toplam konusma %d:%02d'%divmod(round(tk),60))
