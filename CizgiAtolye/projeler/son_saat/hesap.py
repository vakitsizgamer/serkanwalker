"""Süre tahmini + ElevenLabs blokları + zaman çizelgesi. Hız ölçüleri 12 Kat seslerinden."""
import re
HIZ={'P':14.2,'T':13.6,'B':14.0,'H':14.5,'S':14.3,'A':12.2,'O':12.8,'G':8.5}  # O öteki Pıtır (yorgun okur), G gölge; ikisi aynı dosyada
AD={'P':'POFİ','T':'PITIR','O':'ÖTEKİ PITIR','G':'GÖLGE','B':'BIDIK','H':'HOPPO DAYI','S':'SİSTEM','A':'ANLATICI'}
DOS={'P':'pofi','T':'pitir','O':'oteki_pitir','B':'bidik','H':'hoppo','S':'sistem','A':'anlatici'}
PAR={'P':1,'T':1,'O':1,'B':1,'H':1,'S':1,'A':1}
YAV={}
def sure(k,d,m):
    s=len(m)/HIZ[k]
    return max(.7,s*max([v for a,v in YAV.items() if a in d] or [1]))
t=0;R=[];B=[];ses=0;sah=None
for l in open('senaryo.txt',encoding='utf8'):
    l=l.strip()
    if not l:continue
    if l[0]=='#':sah=l[2:];B.append((sah,t,len(R)));R.append(('#',sah));t+=.4;continue
    if l[0]=='+':
        s,a=l[1:].split('|');R.append(('+',t,float(s),a));t+=float(s);continue
    k,d,m=l.split('|');s=sure(k,d,m);R.append((k,t,s,d,m));t+=s;ses+=s
    t+=.62 if not re.search('panick|scream|shout|battle|urgent|terrif',d) else .42
D=lambda x:'%d:%04.1f'%(x//60,x%60)
L=[r for r in R if r[0] in AD]
top=sum(r[2] for r in R if r[0]=='+')
if __name__=='__main__':
    print(len(L),'replik | kelime',sum(len(r[4].split()) for r in L),'| harf',sum(len(r[4]) for r in L),'| konuşma',D(ses),'| hareket',D(top),'| film',D(t))
    for i,(s,a,_) in enumerate(B):print(D(a),D((B[i+1][1] if i+1<len(B) else t)-a),s)
    no={k:0 for k in AD};O=[];say={k:sum(r[0]==k for r in L) for k in AD}
    o=['# Zaman çizelgesi (tahmin; mp3 gelince gerçek sürelerle yenilenir)','','Süreler 12 Kat seslerinin ölçülen okuma hızından hesaplandı. `Bekle` = replikten sonraki sessizlik (sn).']
    for i,r in enumerate(R):
        if r[0]=='#':o+=['','## '+r[1],'','| Başlangıç | Süre | Bekle | Kim | Duygu | Replik / hareket |','|---|---|---|---|---|---|']
        elif r[0]=='+':o.append(f'| {D(r[1])} | {r[2]:.1f} | | (hareket) | | *{r[3]}* |')
        else:
            no[r[0]]+=1;n=next((q[1] for q in R[i+1:] if q[0]!='#'),t)
            o.append(f'| {D(r[1])} | {r[2]:.1f} | {n-r[1]-r[2]:.1f} | {AD[r[0]]} {no[r[0]]} | {r[3]} | {r[4]} |')
    open('ZAMAN_CIZELGESI.md','w',encoding='utf8').write('\n'.join(o)+'\n')
    b=[]
    for k in 'PTOBHSA':
        X=[r for r in L if r[0]==k or (k=='O' and r[0]=='G')];h=sum(len(r[4]) for r in X);n=PAR[k];ps=[[] for _ in range(n)];c=0
        for r in X:ps[min(n-1,int(c/h*n))].append(r);c+=len(r[4])
        for i,p in enumerate(ps):
            f=DOS[k]+(str(i+1) if n>1 else '');tx='\n\n'.join(f'[{r[3]}] {r[4]}' for r in p)
            b.append(f'**{f}.mp3** ({len(p)} replik)\n```\n{tx}\n```');print(f,len(p),'replik',len(tx),'harf (etiketli)',D(sum(r[2] for r in p)))
    open('bloklar.md','w',encoding='utf8').write('\n\n'.join(b)+'\n')
