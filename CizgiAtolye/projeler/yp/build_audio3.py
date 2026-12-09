import json,wave,numpy as np,re
sr=44100;W=json.load(open('words.json'))
IDX={'P':[(0,8),(9,15),(16,21),(22,27)],'T':[(0,8),(9,18),(19,25),(26,31),(32,41)],'B':[(0,7),(8,12),(13,20)]}
TXT={'P':["Pıtır, onu kafama doğru tutma...#Ay! Elim kafama yapıştı!","Fıstık, sakın yalama!#Tamam... dili de yapıştı.","Neden dönüyoruz?#Neden duvara doğru gidiyoruz?","Kurtulduk! Sırılsıklam olduk#ama kurtulduk!"],
'T':["Bakın! Dünyanın en güçlü yapıştırıcısı!#Her şeyi yapıştırıyormuş!","Dur, ben kurtarırım! Bir, iki, üç...#Eyvah, ben de yapıştım!","Mırmır, sandalye, lamba...#artık kocaman bir yumağız!","Mırmır sudan kaçarken...#tüpün üstüne yapıştı!","Sence o tüp bir dahakine kime yapışır?#Yorumlara yaz!"],
'B':["Korkmayın! Teknik olarak#bu sprey her şeyi çözer!","Aaa! Teknik olarak...#ben de yapıştım.","Dino ne yapıyor?#Bu... bir su tabancası mı?"]}
ORDER=[('T',0,.2),('P',0,.15),('T',1,.2),('B',0,.25),('B',1,.7),('P',1,.4),('T',2,.3),('P',2,.4),('B',2,1.6),('P',3,1.8),('T',3,.35),('T',4,.3)]
def load(k):
    w=wave.open(f'{k}44.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
AU={k:load(k.lower()) for k in 'PTB'}
def sils(x):
    hop=int(sr*.01);en=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x),hop)]);act=en>.008;r=[];i=0
    while i<len(act):
        if not act[i]:
            j=i
            while j<len(act) and not act[j]:j+=1
            if (j-i)*.01>=.15 or i==0 or j==len(act):r.append((i*.01,j*.01))
            i=j
        else:i+=1
    return r
SIL={k:sils(AU[k]) for k in 'PTB'}
def bounds(who,a,b):
    ws=W[who.lower()];S_=SIL[who];w0=ws[a][0];w1=ws[b][1];nxt=ws[b+1][0] if b+1<len(ws) else 1e9
    c0=[r[1] for r in S_ if abs(r[1]-w0)<=.35];st=max(0,(min(c0,key=lambda x:abs(x-w0)) if c0 else w0)-.05)
    cand=[r[0] for r in S_ if r[0]>=w1-.15 and r[0]<=nxt+.1]
    en=(min(cand) if cand else min(w1+.3,len(AU[who])/sr))+.08
    return st,en
def wrap(ws,mx=30):
    x=' '.join(ws)
    if len(x)<=mx:return [x]
    best=min(range(1,len(ws)),key=lambda q:max(len(' '.join(ws[:q])),len(' '.join(ws[q:]))))
    if max(len(' '.join(ws[:best])),len(' '.join(ws[best:])))<=mx:return [' '.join(ws[:best]),' '.join(ws[best:])]
    ls=[];cur=''
    for w in ws:
        if cur and len(cur)+1+len(w)>mx:ls.append(cur);cur=w
        else:cur=(cur+' '+w).strip()
    if cur:ls.append(cur)
    return ls
t=0;L=[];voice={k:np.zeros(int(sr*80)) for k in 'PTB'}
for who,i,gap in ORDER:
    t+=gap;k=who.lower();a,b=IDX[who][i];ws=W[k]
    s,e=bounds(who,a,b)
    if who=='B' and i==1:s=3.73
    seg=AU[who][int(s*sr):int(e*sr)].copy();f=int(sr*.01);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
    i0=int(t*sr);voice[who][i0:i0+len(seg)]+=seg;dur=len(seg)/sr
    words=[[round(t+w[0]-s,3),round(t+w[1]-s,3),w[2]] for w in ws[a:b+1]]
    chunks=[];wi=0;parts=TXT[who][i].split('#')
    for j,pt in enumerate(parts):
        n=len(pt.split());st=t if j==0 else words[min(wi,len(words)-1)][0];wi+=n
        en=words[wi][0] if (j<len(parts)-1 and wi<len(words)) else t+dur+.2
        lines=wrap(pt.split());
        for q in range(0,len(lines),2):chunks.append([round(st,3),round(en,3),'|'.join(lines[q:q+2])])
    L.append({'lbl':f'{who}{i+1}','who':who,'s':round(t,3),'e':round(t+dur,3),'caps':chunks,'w':words})
    t+=dur
D=round(t+1.3,2);n=int(sr*D);AMP={}
RAW={}
for who in 'PTB':
    v=voice[who][:n];kk=int(sr/30);fr=int(D*30)+2
    RAW[who]=np.array([np.sqrt(np.mean(v[i*kk:(i+1)*kk]**2)) if i*kk<len(v) else 0 for i in range(fr)])
    AMP[who]=np.zeros(fr)
for l in L:
    a=RAW[l['who']];i0=int(l['s']*30);i1=min(len(a),int(l['e']*30)+1);seg=a[i0:i1]
    ref=np.percentile(seg[seg>1e-4],85) if (seg>1e-4).any() else 1
    x=np.clip(seg/max(ref,1e-4),0,1);x=np.where(x<.12,0,x);x=np.sqrt(x)
    AMP[l['who']][i0:i1]=x
for who in 'PTB':
    a=np.convolve(AMP[who],[.25,.5,.25],'same');AMP[who]=[round(float(x),3) for x in a]
mix=sum(voice[k][:n] for k in 'PTB')
wo=wave.open('voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump({'L':L,'AMP':AMP,'D':D},open('data.json','w'),ensure_ascii=False)
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
print('D',D)
