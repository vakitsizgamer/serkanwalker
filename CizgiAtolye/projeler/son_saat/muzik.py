"""Sıfır Dünyası için özgün RPG müzikleri (GeneralUser GS): kesif | gizem | epik | zafer | huzun. Hepsi burada yazılmış melodiler."""
import numpy as np
from score import render,SR,cue as _cue,stinger
MA=[0,4,7];MI=[0,3,7]
def cue(mood,t0,t1,bpm=120,key=60,vol=1.0):
    if mood in ('sneaky','march','happy','tense','sleepy'):return _cue(mood,t0,t1,bpm,key,vol)
    dur=t1-t0;b=60/bpm;E=[];P={};n=int(np.ceil(dur/(4*b)));DR=9
    if mood=='kesif':      # arp + flüt + yaylı ped: yeni dünya
        P={0:(0,46),1:(0,73),2:(0,48),3:(0,9),4:(0,32)};pr=[(0,MA),(2,MA),(-3,MI),(5,MA)]
        mel=[[7,2],[11,1],[9,1],[14,2],[12,1],[9,1],[7,3],[4,1],[9,2],[11,1],[12,1]]
        for br in range(n):
            r,q=pr[br%4];t=br*4*b
            for k in range(8):E.append((t+k*b/2,0,key-12+r+(q+[12+x for x in q])[[0,1,2,3,4,3,2,1][k]],72,b*.9))
            E+=[(t,2,key-12+r+x,52,4*b) for x in q]+[(t,4,key-24+r,78,1.8*b),(t+2*b,4,key-24+r+7,66,1.8*b)]
            if br%4==3:E+=[(t+3*b+k*b/4,3,key+12+[0,4,7,12][k],52,.5) for k in range(4)]
        t=0;i=0
        while t<dur and n>1:
            m,d=mel[i%len(mel)];E.append((t+4*b,1,key+m,74,d*b*.95));t+=d*b;i+=1
    elif mood=='gizem':    # derin ped + çelesta: sır
        P={0:(0,8),1:(0,91),2:(0,43),3:(0,98)};pr=[(0,MI),(-4,MA),(1,MA),(0,MI)];c=[12,15,19,18,15,12,14,11]
        for br in range(n):
            r,q=pr[br%4];t=br*4*b;E+=[(t,1,key-12+r+x,50,4*b) for x in q]+[(t,2,key-24+r,66,3.8*b)]
            for k in range(4):
                if (br*4+k)%8!=5:E.append((t+k*b,0,key+c[(br*4+k)%8],62 if k%2 else 72,b*1.2))
            if br%2:E.append((t+2.5*b,3,key+24+r,40,b*2))
    elif mood=='epik':     # yaylı ostinato + korno + büyük davul: savaş
        P={0:(0,48),1:(0,60),2:(0,47),3:(0,116),4:(0,58),DR:(128,0)};pr=[(0,MI),(0,MI),(-4,MA),(-2,MA)];os=[0,0,3,0,0,5,3,2]
        me=[[0,1.5],[3,.5],[7,2],[8,1.5],[7,.5],[3,2],[5,1.5],[3,.5],[2,1],[-2,1],[0,3],[None,1]]
        for br in range(n):
            r,q=pr[br%4];t=br*4*b
            for k in range(8):E.append((t+k*b/2,0,key+r+(os[k] if r==0 else [0,0,4,0,0,7,4,0][k]),94 if k%4==0 else 72,b*.4));E.append((t+k*b/2,0,key-12+r,70,b*.35))
            for k,v in ((0,115),(1.5,80),(2,100),(3,85),(3.5,75)):E.append((t+k*b,3,key-12-(k%2)*2,v,b*.5))
            E+=[(t,2,key-24+r,95,b),(t,4,key-24+r,86,3.6*b)]
            E+=[(t+k*b/2,DR,42,46,.05) for k in range(8)]+[(t+b,DR,40,70,.1),(t+3*b,DR,40,78,.1)]
            if br%8==0:E.append((t,DR,49,88,1.5))
        t=0;i=0
        while t<dur:
            m,d=me[i%len(me)]
            if m is not None:E+=[(t,1,key+m,98,d*b*.92),(t,1,key-12+m,84,d*b*.92)]
            t+=d*b;i+=1
    elif mood=='zafer':    # korno + arp + zil: ödül
        P={0:(0,61),1:(0,46),2:(0,48),3:(0,9),4:(0,58),DR:(128,0)};pr=[(0,MA),(5,MA),(-2,MA),(0,MA)];me=[[0,.5],[0,.5],[4,1],[7,1],[12,1],[9,1.5],[7,.5],[5,2],[7,1],[5,.5],[4,.5],[2,2],[0,3],[None,1]]
        for br in range(n):
            r,q=pr[br%4];t=br*4*b;E+=[(t,2,key-12+r+x,62,4*b) for x in q]+[(t,4,key-24+r,88,1.8*b),(t+2*b,4,key-24+r+7,78,1.8*b)]
            E+=[(t+k*b/2,1,key+r+q[k%3]+(12 if k>2 else 0),66,b*.6) for k in range(8)]+[(t,DR,36,82,.1),(t+2*b,DR,36,76,.1),(t+b,DR,38,60,.1),(t+3*b,DR,38,64,.1)]
            if br%2==0:E.append((t,DR,49,60,1))
        t=0;i=0
        while t<dur:
            m,d=me[i%len(me)]
            if m is not None:E+=[(t,0,key+m,92,d*b*.9),(t,3,key+12+m,46,d*b*.6)]
            t+=d*b;i+=1
    else:                  # huzun: piyano + yaylı
        P={0:(0,0),1:(0,49),2:(0,42)};pr=[(0,MA),(-3,MI),(5,MA),(7,MA)];me=[[7,2],[4,1],[2,1],[4,3],[0,1],[9,2],[7,1],[5,1],[7,4]]
        for br in range(n):
            r,q=pr[br%4];t=br*4*b;E+=[(t,1,key-12+r+x,48,4*b) for x in q]+[(t,2,key-24+r,56,3.8*b)]
            E+=[(t+k*b,0,key-12+r+[0,q[2],12,q[1]][k],56,b*1.3) for k in range(4)]
        t=0;i=0
        while t<dur:
            m,d=me[i%len(me)];E.append((t,0,key+m,72,d*b));t+=d*b;i+=1
    E=[e for e in E if e[0]<dur-.02];x=render(E,dur+.4,P)*vol;f=int(.3*SR);k=int(dur*SR);x[k-f:k]*=np.linspace(1,0,f);x[k:]=0;return x
