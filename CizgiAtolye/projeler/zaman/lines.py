# 181 satır, 5 ses; seg.json (hizala.py) + senaryo.txt. Ses hızına dokunulmaz.
import json,wave,os
_S=json.load(open('seg.json'));KS='PTBHZ';SRC={k:k+'.wav' for k in KS};SEG={k:[] for k in KS};TXT={k:[] for k in KS};ORDER=[]
MAXD=800;WRAP=46;_off={}
for k in KS:
    fs=[f'{k}{p}' for p in (1,2) if os.path.exists(f'{k}{p}.wav')];o=0;D_=[]
    for f in fs:
        w=wave.open(f+'.wav');_off[f]=o;n=w.getnframes();o+=n/44100;D_.append(w.readframes(n))
    if not os.path.exists(k+'.wav'):
        w=wave.open(k+'.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);[w.writeframes(x) for x in D_];w.close()
G={1:1.5,9:1.2,13:.3,18:.4,21:2.6,24:.5,26:.5,27:1.3,29:.9,30:1.6,31:2.3,33:.4,34:1.0,35:1.6,36:1.3,39:.7,40:.5,41:.7,42:.5,43:.4,44:1.3,45:2.8,49:.4,50:1.7,55:1.4,56:.5,57:.9,58:2.2,59:1.3,60:.8,62:.6,63:3.1,66:.8,67:1.0,70:.6,72:.8,73:1.2,74:1.3,75:2.0,76:1.2,77:.6,80:.5,81:1.0,82:1.4,83:1.8,84:.8,85:2.2,86:.7,88:2.7,92:.6,93:1.3,94:.9,95:1.1,96:1.6,98:1.0,99:1.1,100:1.0,101:1.6,102:2.0,106:.4,108:.3,112:.3,117:.4,119:.4,120:.4,121:1.6,122:.6,123:1.1,126:.4,127:2.6,128:1.3,129:2.8,130:.4,131:1.9,132:1.5,133:.3,134:1.6,135:1.2,136:.3,137:1.6,138:.5,139:1.1,143:.5,144:.5,145:1.9,146:.6,148:.5,149:.6,151:2.0,152:1.0,153:1.3,155:.8,156:1.4,157:.7,158:2.8,159:1.9,160:1.5,161:.5,162:.3,164:.2,165:1.8,166:2.0,167:1.6,168:.6,171:.8,172:2.4,173:.6,176:.5,177:1.4,178:2.0,179:.4,180:.6,181:1.2}
G={k:round(v*.84 if v>=1 else v*.6,2) for k,v in G.items()}
LEVEL=.13;TRIM=.0022;PADB=.03;PADE=.09;LGAIN={29:1.1,56:1.1,60:.9,145:.85,150:.92,157:1.15}
def _snr(p,a,b):   # komsu repliklere tasmadan bas/son kuyrugunu geri al
    pv=max([v[2] for v in _S.values() if v[0]==p and v[2]<=a+.001]+[0]);nx=min([v[1] for v in _S.values() if v[0]==p and v[1]>=b-.001]+[1e9])
    return a-min(.2,(a-pv)*.45),b+min(.26,(nx-b)*.55)
G={k:max(.04,round(v-.06,2)) for k,v in G.items()}
_i=0;TAG=[]
for l in open('senaryo.txt'):
    l=l.strip()
    if '|' not in l or l[0]=='#':continue
    w,e,t=l.split('|');p,a,b=_S[str(_i)];_i+=1;o=_off[p];a,b=_snr(p,a,b);SEG[w].append((max(o,o+a),o+b))
    if len(t)>WRAP:
        c=[j+1 for j,ch in enumerate(t[:-1]) if ch in '.!?,' and t[j+1]==' '] or [j for j,ch in enumerate(t) if ch==' ']
        c=min(c,key=lambda j:abs(j-len(t)/2)+(0 if t[j-1] in '.!?' else 3))
        if min(c,len(t)-c)<9:c=min([j for j,ch in enumerate(t) if ch==' '],key=lambda j:abs(j-len(t)/2))
        t=t[:c]+'#'+t[c:].strip()
    TXT[w].append(t);TAG.append(e);ORDER.append((w,len(TXT[w])-1,G.get(_i,.07)))
TAIL=2.6
open('src/tags.js','w').write('const TAGS='+json.dumps(TAG)+';\n')
