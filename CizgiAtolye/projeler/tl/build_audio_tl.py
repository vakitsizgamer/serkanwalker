import json,wave,numpy as np
sr=44100
SEG={'P':[(0.10,2.22),(2.74,4.63),(5.03,6.54),(7.01,9.26)],'T':[(0.12,1.84),(2.27,4.51),(4.86,6.61)],'B':[(0,3.23)]}
TXT={'P':["Pıtır, neden camı tıklatıyorsun?","Biz... telefonun içindeyiz!","Pıtır, o çubuğu bırak!","Tamam... en baştan başlıyoruz."],
'T':["Merhaba! Beni duyuyor musun?","Bu çubuğu çekersem#zaman hızlanır mı?","Kalbe basarsan çıkabiliriz!"],
'B':["Teknik olarak, ekranı#büyütürsem kurtuluruz!"]}
ORDER=[('T',0,1.3),('P',0,.3),('P',1,.35),('T',1,2.0),('P',2,2.1),('B',0,.5),('T',2,2.0),('P',3,2.2)]
def load(k):
    w=wave.open(f'{k}44.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
AU={k:load(k.lower()) for k in 'PTB'}
def trim(x):
    hop=441;en=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x),hop)]);a=np.where(en>.01)[0]
    return (a[0]*hop,(a[-1]+1)*hop) if len(a) else (0,len(x))
def wrap(ws,mx=28):
    x=' '.join(ws)
    if len(x)<=mx:return [x]
    best=min(range(1,len(ws)),key=lambda q:max(len(' '.join(ws[:q])),len(' '.join(ws[q:]))))
    return [' '.join(ws[:best]),' '.join(ws[best:])]
t=0;L=[];voice={k:np.zeros(int(sr*90)) for k in 'PTB'};cnt={'P':0,'T':0,'B':0}
for who,i,gap in ORDER:
    t+=gap;a,b=SEG[who][i];seg=AU[who][int(a*sr):int(b*sr)].copy();s0,s1=trim(seg);seg=seg[max(0,s0-882):s1+2205]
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
for who in 'PTB':
    v=voice[who][:n];kk=int(sr/30);fr=int(D*30)+2
    RAW[who]=np.array([np.sqrt(np.mean(v[i*kk:(i+1)*kk]**2)) if i*kk<len(v) else 0 for i in range(fr)]);AMP[who]=np.zeros(fr)
for l in L:
    a=RAW[l['who']];i0=int(l['s']*30);i1=min(len(a),int(l['e']*30)+1);seg=a[i0:i1]
    ref=np.percentile(seg[seg>1e-4],85) if (seg>1e-4).any() else 1
    x=np.clip(seg/max(ref,1e-4),0,1);x=np.where(x<.12,0,x);AMP[l['who']][i0:i1]=np.sqrt(x)
for who in 'PTB':AMP[who]=[round(float(x),3) for x in np.convolve(AMP[who],[.25,.5,.25],'same')]
mix=sum(voice[k][:n] for k in 'PTB')
wo=wave.open('voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump({'L':L,'AMP':AMP,'D':D},open('data.json','w'),ensure_ascii=False)
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
print('D',D)
