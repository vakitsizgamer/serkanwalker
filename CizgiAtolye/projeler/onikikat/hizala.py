# kelime zamanlari (faster_whisper) + metin -> her replik icin bas/son, sonra en yakin sessizlige oturt -> seg.json
import json,wave,numpy as np,re,sys,difflib
from scipy.signal import resample_poly
S=[l.strip().split('|') for l in open('senaryo.txt') if '|' in l];KAT=[];k=0
for l in open('senaryo.txt'):
    if l[0]=='#':k+=1
    elif '|' in l:KAT.append(k)
def bol():  # hesap.py ile ayni bolme
    n=dict(P=3,T=2,H=1,Z=1);R={}
    for c in 'PTHZ':
        X=[i for i,x in enumerate(S) if x[0]==c];T=sum(len(S[i][2]) for i in X);t=0
        for kt in dict.fromkeys(KAT):
            g=[i for i in X if KAT[i]==kt];w=sum(len(S[i][2]) for i in g);R.setdefault(c+str(min(n[c]-1,int((t+w/2)*n[c]/T))+1),[]).extend(g);t+=w
    return R
nz=lambda s:re.sub(r'[^\wçğıöşü]','',s.replace('İ','i').replace('I','ı').lower()).replace('i̇','i')
def ld(p):w=wave.open(p+'.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def is_(a):
    p,X=a;from faster_whisper import WhisperModel
    m=WhisperModel('small',compute_type='int8',cpu_threads=1);x=ld(p);y=resample_poly(x,160,441).astype(np.float32)
    W=[(q.start,q.end,q.word.strip()) for s in m.transcribe(y,language='tr',word_timestamps=True,beam_size=2,condition_on_previous_text=False)[0] for q in s.words]
    A='';ai=[]
    for j,q in enumerate(W):z=nz(q[2]);A+=z;ai+=[q[0]+(q[1]-q[0])*(u+.5)/max(1,len(z)) for u in range(len(z))]
    B='';bs=[]
    for i in X:bs.append(len(B));B+=nz(S[i][2])
    bs.append(len(B));mp=np.full(len(B),np.nan)
    for u,v,n in difflib.SequenceMatcher(None,B,A,autojunk=False).get_matching_blocks():
        if n>1:mp[u:u+n]=ai[v:v+n]
    ok=~np.isnan(mp);c=np.interp(np.arange(len(B)),np.where(ok)[0],mp[ok])
    h=441;en=20*np.log10(np.array([np.sqrt(np.mean(x[u:u+h]**2)) for u in range(0,len(x)-h,h)])+1e-6);q=en<max(-50,np.percentile(en,95)-32);sil=[];s=None
    for u,k in enumerate(list(q)+[False]):
        if k and s is None:s=u
        if not k and s is not None:
            if u-s>=7:sil.append((s/100,u/100))
            s=None
    N=len(en)/100;t0=sil[0][1] if sil and sil[0][0]<.06 else 0;t1=sil[-1][0] if sil and sil[-1][1]>N-.06 else N;sil=[r for r in sil if r[0]>t0 and r[1]<t1]
    hd=[(c[b-1]+c[b])/2 for b in bs[1:-1]];K=len(hd);M=len(sil);C=np.array([[min(max(0,r[0]-d,d-r[1])/.3,40)-4*min(.8,r[1]-r[0]) for r in sil] for d in hd]);G=np.full((K,M),1e9);bk=np.zeros((K,M),int);G[0]=C[0]
    for a_ in range(1,K):
        for b_ in range(1,M):
            j=int(G[a_-1,:b_].argmin());G[a_,b_]=G[a_-1,j]+C[a_,b_];bk[a_,b_]=j
    b_=int(G[-1].argmin());cs=[b_]
    for a_ in range(K-1,0,-1):b_=bk[a_,b_];cs.append(b_)
    cs=[sil[u] for u in cs[::-1]];s0=[t0]+[r[1] for r in cs];e0=[r[0] for r in cs]+[t1];out=[];ms=[]
    for n,(i,s,e) in enumerate(zip(X,s0,e0)):
        hh=' '.join(q[2] for q in W if s-.12<=(q[0]+q[1])/2<=e+.12);r=difflib.SequenceMatcher(None,nz(S[i][2]),nz(hh)).ratio();out.append((i,p,round(s,3),round(e,3)))
        o=(e-s)/(.3+.066*len(S[i][2]))
        if r<.7 or o>1.8 or o<.5:ms.append(f'  ? {i+1} {s:.2f}-{e:.2f} benz {r:.2f} oran {o:.2f} | {S[i][2]} | {hh}')
    un=sorted([round(b-a,2) for a,b in sil if (a,b) not in cs],reverse=True)[:4]
    return out,f'{p}: {len(X)} replik, en kisa sinir {min(r[1]-r[0] for r in cs):.2f}, en buyuk sapma {max(max(0,r[0]-d,d-r[1]) for r,d in zip(cs,hd)):.2f}, kullanilmayan {un}\n'+'\n'.join(ms)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    R={}
    with ProcessPoolExecutor(3) as ex:
        for o,m in ex.map(is_,bol().items()):
            print(m)
            for i,f,s,e in o:R[i]=[f,s,e]
    json.dump({str(k):R[k] for k in sorted(R)},open('seg.json','w'));print(len(R),'toplam konusma %.1f sn'%sum(v[2]-v[1] for v in R.values()))
