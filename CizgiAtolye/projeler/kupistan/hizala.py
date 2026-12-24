# replik hizalama: kayit <-> referans okuma (MFCC + DTW), sonra en uygun sessizlige oturtma -> seg.json
import wave,json,numpy as np,os
from concurrent.futures import ProcessPoolExecutor
SR=44100
S=[l.strip().split('|') for l in open('senaryo.txt') if '|' in l and l[0]!='#'];sec=[];k=0
for l in open('senaryo.txt'):
    if l[0]=='#':k+=1
    elif '|' in l:sec.append(k)
F={'pofi1':('P',1,6),'pofi2':('P',7,13),'pitir1':('T',1,6),'pitir2':('T',7,13),'bidik1':('B',1,6),'bidik2':('B',7,13),'hoppo':('H',1,13),'kubo':('K',1,13),'muhtar':('M',1,13)}
def ld(f):w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def mfcc(x):
    h=882;n=2048;N=(len(x)-n)//h;I=np.arange(n)+h*np.arange(N)[:,None];P=np.abs(np.fft.rfft(x[I]*np.hanning(n),axis=1))**2
    m=lambda f:2595*np.log10(1+f/700);e=700*(10**(np.linspace(m(100),m(7500),30)/2595)-1);b=np.fft.rfftfreq(n,1/SR);W=np.maximum(0,np.minimum((b-e[:-2,None])/(e[1:-1]-e[:-2])[:,None],(e[2:,None]-b)/(e[2:]-e[1:-1])[:,None]))
    M=np.log(P@W.T+1e-7);from_=np.cos(np.pi/28*np.outer(np.arange(1,14),np.arange(28)+.5));return M@from_.T,10*np.log10(P.sum(1)/n+1e-9)
def is_(f):
    w,a,b=F[f];X=[i for i,q in enumerate(S) if ('P' if q[0]=='Y' else q[0])==w and a<=sec[i]<=b];x=ld(f'wav/{f}.wav');C,E=mfcc(x);v=E>max(np.percentile(E,95)-36,np.percentile(E,4)+8);iv=np.where(v)[0]
    T=[];B=[]
    for i in X:c,e=mfcc(ld(f'tts/{i:03d}.wav'));q=e>e.max()-34;T.append(c[q]);B.append(q.sum())
    T=np.concatenate(T);B=np.cumsum(B);z=lambda c:(c-c.mean(0))/(c.std(0)+1e-6);A=z(C[iv]);T=z(T);d=np.sqrt(np.maximum(0,(A**2).sum(1)[:,None]+(T**2).sum(1)-2*A@T.T));n,m=d.shape;D=np.full((n,m),1e9);K=np.zeros((n,m),np.int8);D[0,:3]=d[0,:3]
    for i in range(1,n):
        c1=np.r_[1e9,D[i-1,:-1]]+d[i];c2=np.r_[1e9,1e9,D[i-1,:-2]]+1.45*d[i];c3=(np.r_[1e9,D[i-2,:-1]]+d[i-1]+d[i]*1.0 if i>1 else np.full(m,1e9));c=np.stack([c1,c2,c3]);K[i]=c.argmin(0);D[i]=c.min(0)
    i,j=n-1,m-1-int(np.argmin(D[n-1,::-1][:40]));mp=np.zeros(m);
    while i>0 and j>0:
        mp[j]=i;q=K[i,j]
        if q==0:i-=1;j-=1
        elif q==1:mp[j-1]=i;i-=1;j-=2
        else:i-=2;j-=1
    # sessizlikler
    h=441;en=20*np.log10(np.array([np.sqrt(np.mean(x[u:u+h]**2)) for u in range(0,len(x)-h,h)])+1e-6);q=en<max(-46,np.percentile(en,95)-34);sil=[];s=None
    for u,k in enumerate(list(q)+[False]):
        if k and s is None:s=u
        if not k and s is not None:
            if u-s>=8:sil.append((s/100,u/100))
            s=None
    t0=sil[0][1] if sil and sil[0][0]<.06 else 0;t1=sil[-1][0] if sil and sil[-1][1]>len(en)/100-.06 else len(en)/100;sil=[r for r in sil if r[0]>t0 and r[1]<t1]
    hd=[iv[int(mp[b-1])]*.02+.03 for b in B[:-1]];N=len(hd);M=len(sil);c=np.full((N,M),1e9)
    for a_ in range(N):
        for b_ in range(M):r=sil[b_];dd=max(0,r[0]-hd[a_],hd[a_]-r[1]);c[a_,b_]=min(dd/.35,40)-4.5*min(.7,r[1]-r[0])
    G=np.full((N,M),1e9);bk=np.zeros((N,M),int);G[0]=c[0]
    for a_ in range(1,N):
        best=1e9;bi=0
        for b_ in range(1,M):
            if G[a_-1,b_-1]<best:best=G[a_-1,b_-1];bi=b_-1
            G[a_,b_]=best+c[a_,b_];bk[a_,b_]=bi
    b_=int(G[-1].argmin());cs=[b_]
    for a_ in range(N-1,0,-1):b_=bk[a_,b_];cs.append(b_)
    cs=[sil[u] for u in cs[::-1]];bs=[t0]+[r[1] for r in cs];bt=[r[0] for r in cs]+[t1];kul={r for r in cs};out=[];tl=np.diff(np.r_[0,B])*.02;kk=sum(e-s for s,e in zip(bs,bt))/tl.sum();msg=[]
    for i,s,e,q in zip(X,bs,bt,tl):
        ic=[round(r[1]-r[0],2) for r in sil if r[0]>=s and r[1]<=e];o=(e-s-sum(max(0,u-.12) for u in ic))/(q*kk);out.append((i,f,round(s,3),round(e,3)))
        if o<.66 or o>1.45:msg.append(f'   ? {i+1} oran {o:.2f} {s:.2f}-{e:.2f} {S[i][2][:60]}')
    off=[round(abs((r[0]+r[1])/2-u),2) for r,u in zip(cs,hd)]
    return out,f'{f}: {len(X)} satir, dtw sapma ort {np.mean(off):.2f} max {max(off):.2f}, sinir sessizligi min {min(r[1]-r[0] for r in cs):.2f}, kullanilmayan en uzun {sorted([round(r[1]-r[0],2) for r in sil if r not in kul],reverse=True)[:4]}\n'+'\n'.join(msg)
if __name__=='__main__':
    R={}
    with ProcessPoolExecutor(4) as p:
        for o,m in p.map(is_,F):
            print(m)
            for i,f,s,e in o:R[i]=[f,s,e]
    json.dump({str(k):R[k] for k in sorted(R)},open('seg.json','w'));print(len(R),'replik, toplam %.1f sn'%sum(v[2]-v[1] for v in R.values()))
