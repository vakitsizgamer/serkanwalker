"""Ses dosyalarını satırlara böl, sıraya diz, voice.wav + data.json (L, AMP, EV, D) üret."""
import wave,numpy as np,json,subprocess,os
from lines import LINES
SR=44100;TEMPO=1.06;F={'P':'pofi','T':'pitir','B':'bidik'}
SEG=json.load(open('segs.json'))
def load(path):
    w=wave.open(path);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
for k in F:
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'ses/{F[k]}.wav','-af',f'atempo={TEMPO}','-ar','44100','-ac','1',f'ses/{F[k]}_f.wav'],check=True)
AU={k:load(f'ses/{F[k]}_f.wav') for k in F}
def clip(k,i):
    a,b=SEG[k][i];a=max(0,a-.04)/TEMPO;b=(b+.06)/TEMPO
    x=AU[k][int(a*SR):int(b*SR)].copy();f=int(.01*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
# (etiket, karakter, satır no(1'den), önceki boşluk) ; ('TIMER',sn) ; ('EV',ad,ofset)
ORDER=[('EV','FLASH',.6),('T1','T',1,.75),('T2','T',2,.12),('T3','T',3,.12),('P1','P',1,.3),('B1','B',1,.25),('P2','P',2,.3),('TIMER','TIMF',2.7),
 ('P3','P',3,.2),('EV','HANDS',.1),('P4','P',4,.7),('EV','BARK',.05),('T4','T',4,.35),('P5','P',5,.35),('EV','ANT',.1),('P6','P',6,.6),('T5','T',5,.2),
 ('P7','P',7,.35),('T6','T',6,.15),('B2','B',2,.3),('P8','P',8,.3),('EV','DING',.35),('B3','B',3,.3),('EV','POFI2',.1),('P9','P',9,.6),('P10','P',10,.25)]
t=0.0;L=[];EV={};placed=[];last_end=0
for o in ORDER:
    if o[0]=='EV':EV[o[1]]=round(last_end+o[2],3);continue
    if o[0]=='TIMER':EV[o[1]]=[round(last_end+.15,3),round(last_end+.15+o[2],3)];last_end+=o[2]+.15;continue
    lbl,k,i,g=o;x=clip(k,i-1);s=last_end+g;placed.append((k,x,s));e=s+len(x)/SR;last_end=e
    txt=LINES[k][i-1]
    # altyazı: cümle/virgülden ≤2 satırlık parçalar
    words=txt.split();chunks=[];cur=''
    for w in words:
        if cur and len(cur)+len(w)+1>40:chunks.append(cur);cur=w
        else:cur=(cur+' '+w).strip()
        if cur.endswith(('.','!','?','…',',')) and len(cur)>=12:chunks.append(cur);cur=''
    if cur:chunks.append(cur)
    def two(c):
        if len(c)<=24:return c
        ws=c.split();best=min(range(1,len(ws)),key=lambda j:max(len(' '.join(ws[:j])),len(' '.join(ws[j:]))));return ' '.join(ws[:best])+'|'+' '.join(ws[best:])
    tot=sum(len(c) for c in chunks);caps=[];cs=s
    for c in chunks:
        d=(e-s)*len(c)/tot;caps.append([round(cs,3),round(cs+d+(.25 if c==chunks[-1] else 0),3),two(c)]);cs+=d
    L.append({'lbl':lbl,'who':k,'s':round(s,3),'e':round(e,3),'caps':caps,'w':[]})
D=round(last_end+1.9,2)
N=int(D*SR)+SR;tr={k:np.zeros(N) for k in F}
for k,x,s in placed:i=int(s*SR);tr[k][i:i+len(x)]+=x
voice=sum(tr.values())[:int(D*SR)]
def wr(p,x):
    w=wave.open(p,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
wr('voice.wav',voice)
for k in F:wr(f'ses/tr_{k}.wav',tr[k][:int(D*SR)])
AMP={}
for k in F:
    x=tr[k];n=int(D*30);a=[]
    for f in range(n):
        seg=x[int(f/30*SR):int((f+1)/30*SR)];a.append(float(np.sqrt(np.mean(seg**2))) if len(seg) else 0)
    a=np.array(a);a=np.clip(a/(np.percentile(a[a>0.005],90) if (a>0.005).any() else 1),0,1);AMP[k]=[round(float(v),2) for v in a]
json.dump({'L':L,'AMP':AMP,'D':D,'EV':EV},open('data.json','w'),ensure_ascii=False)
print('D=',D);print(json.dumps(EV))
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
