# Dünyanın Son Saati: 5 ses (E öteki Pofi, Pofi'nin dosyasından)
import json,wave,os
_S=json.load(open('seg.json'));KS='PTBHK';SRC={k:k+'.wav' for k in KS};SRC['E']='P.wav';SEG={k:[] for k in KS+'E'};TXT={k:[] for k in KS+'E'};ORDER=[]
MAXD=900;WRAP=46;_off={};PARCA=dict(P=1,T=1,B=1,H=1,K=1)
for k in KS:
    o=0;D_=[]
    for f in [k+str(i+1) for i in range(PARCA[k])]:
        w=wave.open(f+'.wav');_off[f]=o;n=w.getnframes();o+=n/44100;D_.append(w.readframes(n))
    w=wave.open(k+'.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);[w.writeframes(x) for x in D_];w.close()
G=json.load(open('aralar.json')) if os.path.exists('aralar.json') else {}
LEVEL=.13;TRIM=.0022;PADB=.03;PADE=.09
def _snr(p,a,b):
    pv=max([v[2] for v in _S.values() if v[0]==p and v[2]<=a+.001]+[0]);nx=min([v[1] for v in _S.values() if v[0]==p and v[1]>=b-.001]+[1e9]);return a-min(.2,(a-pv)*.45),b+min(.26,(nx-b)*.55)
_i=0;_n=0;TAG=[]
for l in open('senaryo.txt'):
    l=l.strip()
    if '|' not in l or l[0]=='#':continue
    if l[0]=='+':_i+=1;continue
    w,e,t=l.split('|');p,a,b=_S[str(_i)];_i+=1;_n+=1;o=_off[p];a,b=_snr(p,a,b);SEG[w].append((max(o,o+a),o+b))
    if len(t)>WRAP:
        c=[j+1 for j,ch in enumerate(t[:-1]) if ch in '.!?,' and t[j+1]==' '];c=min(c,key=lambda j:abs(j-len(t)/2)) if c else len(t)//2;t=t[:c]+'#'+t[c:].strip()
    TXT[w].append(t);TAG.append(e);ORDER.append((w,len(TXT[w])-1,G.get(str(_n),.12)))
TAIL=6.4
open('src/tags.js','w').write('const TAGS='+json.dumps(TAG)+';\n')
