import json,wave,numpy as np
sr=44100
import os,sys,subprocess
PROJ=os.path.abspath(sys.argv[1]);os.chdir(PROJ)
CFG={};exec(open('lines.py').read(),CFG)
SEG,TXT,ORDER=CFG['SEG'],CFG['TXT'],CFG['ORDER'];SRC=CFG['SRC'];ALIAS=CFG.get('ALIAS',{});TAIL=CFG.get('TAIL',1.3)
KEYS=list(TXT.keys())
for k,v in ALIAS.items():SEG.setdefault(k,SEG[v]);TXT.setdefault(k,TXT[v])
KEYS=sorted(set(KEYS)|set(ALIAS))
def load(k):
    w=wave.open(SRC[k]);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
AU={k:load(k) for k in SRC}
for k,v in ALIAS.items():AU[k]=AU[v]
def trim(x):
    hop=441;en=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x),hop)]);a=np.where(en>CFG.get('TRIM',.01))[0]
    return (a[0]*hop,(a[-1]+1)*hop) if len(a) else (0,len(x))
def wrap(ws,mx=28):
    x=' '.join(ws)
    if len(x)<=mx:return [x]
    best=min(range(1,len(ws)),key=lambda q:max(len(' '.join(ws[:q])),len(' '.join(ws[q:]))))
    return [' '.join(ws[:best]),' '.join(ws[best:])]
t=0;L=[];voice={k:np.zeros(int(sr*CFG.get('MAXD',120))) for k in KEYS};last=None
for who,i,gap in ORDER:
    if gap=='same':t=last[0]+.04;caponly=False
    else:t+=gap
    last=(t,);a,b=SEG[who][i];seg=AU[who][int(a*sr):int(b*sr)].copy();s0,s1=trim(seg);seg=seg[max(0,s0-int(CFG.get('PADB',.02)*sr)):s1+int(CFG.get('PADE',.05)*sr)]
    f=int(sr*.01);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
    if CFG.get('LEVEL'):  # her replik ayni duyulur seviyede (hiz/ton degismez)
        e_=np.sqrt(np.convolve(seg**2,np.ones(2205)/2205,'same'));ac=e_>max(e_.max()*.12,.004);g_=CFG['LEVEL']*CFG.get('LGAIN',{}).get(len(L)+1,1)/max(1e-4,np.sqrt(np.mean(seg[ac]**2)));seg=seg*min(g_,6)
        pk=np.abs(seg);k_=np.where(pk>.55)[0]
        if len(k_):seg=np.sign(seg)*np.where(pk>.55,.55+.35*np.tanh((pk-.55)/.35),pk)
    i0=int(t*sr);voice[who][i0:i0+len(seg)]+=seg;dur=len(seg)/sr
    full=TXT[who][i].replace('#',' ').split();tot=sum(len(w)+1 for w in full);sp=dur-.15;c=t+.03;words=[]
    for w in full:d=sp*(len(w)+1)/tot;words.append([round(c,3),round(c+d,3),w]);c+=d
    chunks=[];parts=TXT[who][i].split('#');wi=0
    for j,pt in enumerate(parts):
        n=len(pt.split());st=t if j==0 else words[wi][0];wi+=n;en=words[wi][0] if j<len(parts)-1 else t+dur+.25
        chunks.append([round(st,3),round(en,3),'|'.join(wrap(pt.split(),CFG.get('WRAP',28)))])
    L.append({'lbl':f'{who}{i+1}','who':who,'s':round(t,3),'e':round(t+dur,3),'caps':chunks,'w':words});t+=dur
D=round(t+TAIL,2);n=int(sr*D);AMP={};RAW={}
for who in KEYS:
    v=voice[who][:n];kk=int(sr/30);fr=int(D*30)+2
    RAW[who]=np.array([np.sqrt(np.mean(v[i*kk:(i+1)*kk]**2)) if i*kk<len(v) else 0 for i in range(fr)]);AMP[who]=np.zeros(fr)
for l in L:
    a=RAW[l['who']];i0=int(l['s']*30);i1=min(len(a),int(l['e']*30)+1);seg=a[i0:i1]
    ref=np.percentile(seg[seg>1e-4],85) if (seg>1e-4).any() else 1
    x=np.clip(seg/max(ref,1e-4),0,1);x=np.where(x<.12,0,x);AMP[l['who']][i0:i1]=np.sqrt(x)
for who in KEYS:AMP[who]=[round(float(x),3) for x in np.convolve(AMP[who],[.25,.5,.25],'same')]
mix=sum(voice[k][:n] for k in KEYS)
wo=wave.open('voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump({'L':L,'AMP':AMP,'D':D},open('data.json','w'),ensure_ascii=False)
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
print('D',D)

for k in KEYS:
    v=voice[k][:n]
    if not np.any(np.abs(v)>1e-4):continue
    wo=wave.open(f'voice_{k}.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(v,-1,1)*32767).astype(np.int16).tobytes());wo.close()
ks=[k for k in KEYS if os.path.exists(f'voice_{k}.wav') and k in CFG.get('LIPSYNC',KEYS)]
subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'lipsync.py'),'data.json']+[f'{k}=voice_{k}.wav' for k in ks],check=True)
