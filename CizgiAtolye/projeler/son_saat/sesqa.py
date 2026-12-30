# ses kesigi taramasi: ham mp3'teki her konusma sesi, videodaki voice_*.wav icinde eksiksiz var mi?
import json,wave,numpy as np
def ld(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def env(x,h=441):n=len(x)//h;return np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))
_a=[l.strip() for l in open('senaryo.txt') if '|' in l and l[0]!='#'];_s=json.load(open('seg.json'));_n=[i for i,l in enumerate(_a) if l[0]!='+'];T=[_a[i].split('|') for i in _n];S={str(j):_s[str(i)] for j,i in enumerate(_n)}
L=json.load(open('data.json'))['L'];A={p:ld(p+'.wav') for p in sorted({v[0] for v in S.values()})};V={k:ld(f'voice_{k}.wav') for k in 'PTHSAB'}
E={p:env(A[p]) for p in A};tot={}
for i,(w,e,t) in enumerate(T):
    p,a,b=S[str(i)];l=L[i];sp=np.percentile(E[p],85)
    lo=max(sp*.02,np.percentile(E[p],3)*3,.0006)     # -34 dB konusma alti: duyulur kuyruk siniri
    prv=max([S[str(j)][2] for j in range(len(T)) if S[str(j)][0]==p and S[str(j)][2]<=a]+[0]);nx=min([S[str(j)][1] for j in range(len(T)) if S[str(j)][0]==p and S[str(j)][1]>=b]+[len(A[p])/44100])
    # ham kayitta sesin gercek bas/son noktasi
    e=E[p];q=int(round(b*100));r=q
    while r<int(nx*100)-1 and r<len(e) and e[r:r+6].max()>lo:r+=1
    q0=int(round(a*100));f=q0
    while f>int(prv*100) and e[max(0,f-6):f].max()>lo:f-=1
    # videodaki parca hamin hangi araligi? capraz korelasyon yerine: build_audio kirpma kurali
    PB,PE,TR=.03,.09,.0022   # lines.py ile ayni kirpma kurali
    a0,b0=a,b;a=a-min(.2,(a-prv)*.45);b=b+min(.26,(nx-b)*.55)   # lines.py _snr
    sg=A[p][int(max(0,a)*44100):int(b*44100)];en=env(sg);k=np.where(en>TR)[0];ka=max(a,a+k[0]*.01-PB);kb=min(b,a+(k[-1]+1)*.01+PE)
    cs=(ka-f/100)*1000;ce=(r/100-kb)*1000
    # kesilen kisimdaki enerji
    cut=A[p][int(kb*44100):int(r/100*44100)];ec=20*np.log10((np.sqrt((cut**2).mean()) if len(cut)>200 else 1e-6)/sp);cut0=A[p][int(f/100*44100):int(ka*44100)];es=20*np.log10((np.sqrt((cut0**2).mean()) if len(cut0)>200 else 1e-6)/sp)
    tot.setdefault(w,[]).append((cs,ce))
    if ce>40 and ec>-36 or cs>25 and es>-36:print('%3d %s bas -%dms(%.0fdB) son -%dms(%.0fdB) | %s'%(i+1,w,max(0,cs),es,max(0,ce),ec,t))
for w in tot:x=np.array(tot[w]);print(w,'ort. son kesik %.0fms, >40ms: %d/%d'%(np.clip(x[:,1],0,None).mean(),(x[:,1]>40).sum(),len(x)),'bas>25ms:',(x[:,0]>25).sum())
