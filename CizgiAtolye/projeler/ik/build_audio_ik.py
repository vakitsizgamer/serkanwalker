import json,wave,numpy as np
sr=44100
SEG={'P':[(0,1.14),(1.5,3.01),(3.36,4.10),(4.53,6.38),(6.77,7.94),(8.29,9.09)],'T':[(0,.71),(1.07,2.08),(2.6,3.94),(4.44,6.52),(6.98,8.4)],'B':[(0,4.92)]}
SEG['Q']=SEG['R']=SEG['P']
TXT={'P':["Benim gerçek!","Hayır, ben gerçeğim!","Kurabiye!","Bıdık... yine ne yaptın?","Bıdık, kapat şunu!","Merhaba!"],
'T':["Pofi?","Pofi?!","Hanginiz gerçek Pofi?","Peki... en sevdiğin#yemek ne?","Bu... üçüncü mü?!"],
'B':["Teknik olarak, fotokopi makinem#biraz... fazla çalıştı."]}
TXT['Q']=TXT['R']=TXT['P']
ORDER=[('T',0,.7),('T',1,.9),('P',0,.35),('Q',1,.15),('T',2,.45),('T',3,.6),('P',2,.45),('Q',2,'same'),('P',3,2.8),('B',0,.35),('Q',4,2.6),('R',5,1.7),('T',4,.35)]
def load(k):
    w=wave.open(f'{k}44.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
AU={k:load(k.lower()) for k in 'PTB'};AU['Q']=AU['R']=AU['P']
def trim(x):
    hop=441;en=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x),hop)]);a=np.where(en>.01)[0]
    return (a[0]*hop,(a[-1]+1)*hop) if len(a) else (0,len(x))
def wrap(ws,mx=28):
    x=' '.join(ws)
    if len(x)<=mx:return [x]
    best=min(range(1,len(ws)),key=lambda q:max(len(' '.join(ws[:q])),len(' '.join(ws[q:]))))
    return [' '.join(ws[:best]),' '.join(ws[best:])]
t=0;L=[];voice={k:np.zeros(int(sr*90)) for k in 'PTBQR'};last=None
for who,i,gap in ORDER:
    if gap=='same':t=last[0]+.04;caponly=False
    else:t+=gap
    last=(t,);a,b=SEG[who][i];seg=AU[who][int(a*sr):int(b*sr)].copy();s0,s1=trim(seg);seg=seg[max(0,s0-882):s1+2205]
    f=int(sr*.01);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
    i0=int(t*sr);voice[who][i0:i0+len(seg)]+=seg;dur=len(seg)/sr
    full=TXT[who][i].replace('#',' ').split();tot=sum(len(w)+1 for w in full);sp=dur-.15;c=t+.03;words=[]
    for w in full:d=sp*(len(w)+1)/tot;words.append([round(c,3),round(c+d,3),w]);c+=d
    chunks=[];parts=TXT[who][i].split('#');wi=0
    for j,pt in enumerate(parts):
        n=len(pt.split());st=t if j==0 else words[wi][0];wi+=n;en=words[wi][0] if j<len(parts)-1 else t+dur+.25
        chunks.append([round(st,3),round(en,3),'|'.join(wrap(pt.split()))])
    L.append({'lbl':f'{who}{i+1}','who':who,'s':round(t,3),'e':round(t+dur,3),'caps':chunks,'w':words});t+=dur
D=round(t+1.3,2);n=int(sr*D);AMP={};RAW={}
for who in 'PTBQR':
    v=voice[who][:n];kk=int(sr/30);fr=int(D*30)+2
    RAW[who]=np.array([np.sqrt(np.mean(v[i*kk:(i+1)*kk]**2)) if i*kk<len(v) else 0 for i in range(fr)]);AMP[who]=np.zeros(fr)
for l in L:
    a=RAW[l['who']];i0=int(l['s']*30);i1=min(len(a),int(l['e']*30)+1);seg=a[i0:i1]
    ref=np.percentile(seg[seg>1e-4],85) if (seg>1e-4).any() else 1
    x=np.clip(seg/max(ref,1e-4),0,1);x=np.where(x<.12,0,x);AMP[l['who']][i0:i1]=np.sqrt(x)
for who in 'PTBQR':AMP[who]=[round(float(x),3) for x in np.convolve(AMP[who],[.25,.5,.25],'same')]
mix=sum(voice[k][:n] for k in 'PTBQR')
wo=wave.open('voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump({'L':L,'AMP':AMP,'D':D},open('data.json','w'),ensure_ascii=False)
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
print('D',D)
