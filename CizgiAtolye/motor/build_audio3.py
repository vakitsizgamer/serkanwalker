import json,wave,numpy as np,re
sr=44100;W=json.load(open('words.json'))
from script_lines import LINES
IDX={'P':[(0,8),(9,20),(21,28),(29,38),(39,50),(51,58),(59,69),(70,78),(79,84),(85,95),(96,104),(105,114),(115,127),(128,134),(135,143),(144,156),(157,167),(168,177),(178,184),(185,193),(194,202),(203,210),(211,216),(217,222),(223,233),(234,244),(245,252),(253,255),(256,262),(263,263),(264,272),(273,277),(278,287)],
'T':[(0,6),(7,15),(16,29),(30,38),(39,46),(47,53),(54,64),(65,70),(71,79),(80,91),(92,100),(101,109),(110,120),(121,130),(131,138),(139,146),(147,151),(152,155),(156,166),(167,171),(172,176),(177,181),(182,184),(185,198),(199,208),(209,218),(219,222),(223,225),(226,235),(236,240),(241,250)],
'B':[(0,6),(7,25),(26,28),(29,45),(46,56),(57,62),(63,71),(72,75),(76,84),(85,91),(92,101),(102,110),(111,118),(119,125),(126,136),(137,146),(147,150),(151,159),(160,166),(167,172)]}
def _split(s):
    s=s.replace('"','')
    if len(s)<=44:return s
    ws=s.split(' ');best=None
    for i in range(1,len(ws)):
        a=' '.join(ws[:i]);b=' '.join(ws[i:]);sc=max(len(a),len(b))
        if best is None or sc<best[0]:best=(sc,a+'#'+b)
    return best[1]
TXT={k:[_split(x) for x in v] for k,v in LINES.items()}
CH=2.4
def seq(s):
    out=[]
    for tok in s.split():
        if tok.startswith('+'):out[-1]=(out[-1][0],out[-1][1],out[-1][2]+float(tok[1:]));continue
        out.append((tok[0],int(tok[1:])-1,.35))
    return out
_O=" ".join([
 "T1 P1 +2.2 B1 P2 B2 T2 P3 +.6 T3 +.6 B3 +1.6 P4 +1.6 P5 B4 T4 B5 +.3 P6 T5 +"+str(CH),
 "T6 P7 T7 P8 +.6 B6 P9 T8 +.4 P10 B7 +.4 T9 +.6 B8 P11 +.8 T10 +"+str(CH),
 "P12 T11 P13 +.4 B9 P14 T12 B10 T13 +.6 P15 T14 +"+str(CH),
 "T15 P16 B11 T16 +.6 P17 +.4 B12 P18 B13 T17 +.6 P19 T18 +.8 P20 T19 +"+str(CH),
 "P21 T20 +.4 P22 +.4 T21 B14 P23 B15 T22 +.4 P24 +.4 T23 +.8 P25 +.8 T24 +"+str(CH),
 "P26 T25 B16 P27 T26 +.6 P28 +.8 T27 +.8 B17 P29 B18 T28 +.4 P30 +.8 T29 +.8 B19 +1.8 P31 T30 B20 P32 +1.6 T31 P33"])
ORDER=[(w,i,g) for (w,i,g) in [(o[0],o[1],o[2]) for o in seq(_O)]]
ORDER=[(w,i,0.35 if j==0 else ORDER[j-1][2]) for j,(w,i,g) in enumerate(ORDER)]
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
SIL={k:sils(AU[k]) for k in ['P','T','B']}
def bounds(who,a,b):
    ws=W[who.lower()];S_=SIL[who];w0=ws[a][0];w1=ws[b][1];nxt=ws[b+1][0] if b+1<len(ws) else 1e9
    c0=[r[1] for r in S_ if abs(r[1]-w0)<=.35];st=max(0,(min(c0,key=lambda x:abs(x-w0)) if c0 else w0)-.05)
    cand=[r[0] for r in S_ if r[0]>=w1-.15 and r[0]<=nxt+.1]
    en=(min(cand) if cand else min(w1+.3,len(AU[who])/sr))+.08
    return st,en
def wrap(ws,mx=48):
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
t=0;L=[];voice={k:np.zeros(int(sr*900)) for k in 'PTB'}
for who,i,gap in ORDER:
    t+=gap;k=who.lower();a,b=IDX[who][i];ws=W[k];src=who
    s,e=bounds(src,a,b)
    seg=AU[src][int(s*sr):int(e*sr)].copy();f=int(sr*.01);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f)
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
for _k in 'PTB':
    _w=wave.open('v'+_k+'.wav','w');_w.setnchannels(1);_w.setsampwidth(2);_w.setframerate(sr);_w.writeframes((np.clip(voice[_k][:len(mix)],-1,1)*32767).astype(np.int16).tobytes());_w.close()
wo=wave.open('voice.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());wo.close()
json.dump({'L':L,'AMP':AMP,'D':D},open('data.json','w'),ensure_ascii=False)
for l in L:print(l['lbl'],l['s'],l['e'],[c[2] for c in l['caps']])
print('D',D)
