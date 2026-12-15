import wave,numpy as np,json
from lines import LINES
SR=44100;F={'P':'pofi','T':'pitir','B':'bidik'}
def load(k):
    w=wave.open(f'ses/{F[k]}.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def segs(k):
    x=load(k);hop=441;en=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x)-hop,hop)]);db=20*np.log10(en+1e-6)
    th=np.percentile(db,10)+14;act=db>th
    idx=np.where(act)[0];a0,a1=idx[0],idx[-1]
    gaps=[];i=a0
    while i<a1:
        if not act[i]:
            j=i
            while not act[j]:j+=1
            if j-i>=12:gaps.append((i,j))
            i=j
        else:i+=1
    N=len(LINES[k]);ch=np.array([len(s) for s in LINES[k]],float);ch/=ch.sum()
    # DP: choose N-1 gaps
    G=len(gaps);bounds=lambda sel:[a0]+[g for s in sel for g in gaps[s]]+[a1]
    import functools
    tot=a1-a0
    @functools.lru_cache(None)
    def best(gi,n,start):
        # n segments remaining, current segment starts at start(frame); choose next gap index>=gi
        if n==1:
            d=(a1-start)/tot;return ((d-ch[N-1])**2*100,())
        r=(1e9,())
        for g in range(gi,G-(n-2)):
            d=(gaps[g][0]-start)/tot;c=(d-ch[N-n])**2*100-np.log(gaps[g][1]-gaps[g][0])*.05
            sub=best(g+1,n-1,gaps[g][1])
            if c+sub[0]<r[0]:r=(c+sub[0],(g,)+sub[1])
        return r
    cost,sel=best(0,N,a0)
    out=[];st=a0
    for g in sel:out.append((st/100,gaps[g][0]/100));st=gaps[g][1]
    out.append((st/100,a1/100+.01))
    return out
R={k:segs(k) for k in 'PTB'}
for k in 'PTB':
    for (a,b),s in zip(R[k],LINES[k]):print(k,f'{a:6.2f}-{b:6.2f} {b-a:5.2f}s',len(s),s[:50])
json.dump(R,open('segs.json','w'))
