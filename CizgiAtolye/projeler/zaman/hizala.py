# Satır hizalama: sessizlikler arasından N-1 sınır seçer (beklenen süre + sessizlik uzunluğu, DP)
import re,json,wave,numpy as np
C={'P':(.26,.0621),'T':(.30,.0655),'B':(.29,.0657),'H':(.3,.066),'Z':(.3,.07)};L=[];si=0
for l in open('senaryo.txt'):
    l=l.strip()
    if l.startswith('#'):si+=1;continue
    if l:w,e,t=l.split('|');L.append([si,w,e,t])
OUT={}
for w in 'PTBHZ':
  for part in ((1,2) if w in 'PTB' else (1,)):
    idx=[i for i,x in enumerate(L) if x[1]==w and (w in 'HZ' or (x[0]<=4)==(part==1))]
    a=wave.open(f'{w}{part}.wav');x=np.frombuffer(a.readframes(a.getnframes()),np.int16)/32768;h=441
    en=20*np.log10(np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x)-h,h)])+1e-6)
    q=en<-40;runs=[];s=None
    for i,v in enumerate(list(q)+[False]):
        if v and s is None:s=i
        if not v and s is not None:
            if i-s>=10:runs.append((s/100,i/100))
            s=None
    T=len(en)/100;st=runs[0][1] if runs and runs[0][0]<.05 else 0;en_=runs[-1][0] if runs and runs[-1][1]>T-.05 else T
    sil=[r for r in runs if r[0]>st and r[1]<en_];N=len(idx)
    pred=np.array([C[w][0]+C[w][1]*len(L[i][3]) for i in idx]);
    k=(en_-st-.42*(N-1))/pred.sum()
    S=[st]+[r[1] for r in sil];E=[r[0] for r in sil]+[en_];M=len(S);INF=1e9
    best=np.full((N+1,M+1),INF);bk=np.zeros((N+1,M+1),int);best[0][0]=0
    for n in range(1,N+1):
        for m in range(n,M+1):
            for p in range(max(n-1,m-9),m):
                if best[n-1][p]>=INF:continue
                d=E[m-1]-S[p];r=(d-pred[n-1]*k)/(.35+.16*pred[n-1]*k);c=r*r
                c-=6*min(.6,(sil[m-1][1]-sil[m-1][0])) if m<M else 0
                if best[n-1][p]+c<best[n][m]:best[n][m]=best[n-1][p]+c;bk[n][m]=p
    m=M;seg=[]
    for n in range(N,0,-1):p=bk[n][m];seg.append((S[p],E[m-1]));m=p
    seg=seg[::-1];gaps=[seg[i+1][0]-seg[i][1] for i in range(N-1)]
    used=set(round(s[1],2) for s in seg);un=sorted([round(r[1]-r[0],2) for r in sil if round(r[0],2) not in used],reverse=True)[:5]
    print(w,part,'satır',N,'k=%.3f'%k,'süre %.1f'%sum(b-a for a,b in seg),'min ara',sorted(round(g,2) for g in gaps)[:5],'satır içi en uzun',un)
    for i,(s,e),pr in zip(idx,seg,pred):
        z=(e-s)/(pr*k)
        if z<.68 or z>1.4:print('   ?',i+1,'%.2f-%.2f'%(s,e),'oran %.2f'%z,L[i][3][:50])
        OUT[i]=[w+str(part),round(s,3),round(e,3)]
tot=sum(v[2]-v[1] for v in OUT.values());print('TOPLAM KONUŞMA %d:%04.1f'%divmod(tot,60))
json.dump({str(k):v for k,v in sorted(OUT.items())},open('seg.json','w'))
