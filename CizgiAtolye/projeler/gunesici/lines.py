# 190 satır; seg.json (hizala.py) + senaryo.txt → SEG/TXT/ORDER. Ses hızına dokunulmaz.
import json,wave,os,numpy as np
_S=json.load(open('seg.json'));SRC={k:k+'.wav' for k in 'PTB'};SEG={k:[] for k in 'PTB'};TXT={k:[] for k in 'PTB'};ORDER=[];EMO_=[]
MAXD=760;WRAP=46
_off={}
for k in 'PTB':
    w=[wave.open(f'{k}{p}.wav') for p in (1,2)];_off[k+'1']=0;_off[k+'2']=w[0].getnframes()/44100
    if not os.path.exists(k+'.wav'):
        o=wave.open(k+'.wav','w');o.setnchannels(1);o.setsampwidth(2);o.setframerate(44100)
        for x in w:o.writeframes(x.readframes(x.getnframes()))
        o.close()
# satırdan ÖNCEKİ boşluk (sessiz aksiyon)
G={1:1.7,9:1.0,12:.4,14:.4,17:3.2,22:.4,24:.9,26:.6,30:2.6,32:4.2,34:.6,38:.5,40:.5,47:1.0,51:.6,55:1.5,56:.5,58:1.0,59:.6,64:1.7,66:.5,67:2.6,70:.7,71:.9,74:.9,82:.9,91:.5,93:.8,95:1.5,97:.15,98:2.0,101:.4,106:.6,107:1.8,108:.9,111:.4,114:1.7,118:2.0,120:1.0,127:.8,133:1.8,134:1.0,137:.5,140:.8,141:1.8,142:.5,143:.6,153:.5,157:.2,158:.6,159:1.1,163:1.5,164:1.3,166:2.0,167:1.1,168:.15,169:.9,170:.6,173:.6,178:.3,179:4.6,183:1.1,184:.5,187:.7,189:1.4,190:1.0}
_i=0
for l in open('senaryo.txt'):
    l=l.strip()
    if not l or l[0]=='#':continue
    w,e,t=l.split('|');p,a,b=_S[str(_i)];_i+=1;o=_off[p];SEG[w].append((o+a-.02,o+b+.04))
    if len(t)>46:  # iki altyazı parçası: cümle sonuna / virgüle en yakın yerden
        c=[j+1 for j,ch in enumerate(t[:-1]) if ch in '.!?,' and t[j+1]==' '] or [j for j,ch in enumerate(t) if ch==' ']
        c=min(c,key=lambda j:abs(j-len(t)/2)+(0 if t[j-1] in '.!?' else 3))
        if min(c,len(t)-c)<9:c=min([j for j,ch in enumerate(t) if ch==' '],key=lambda j:abs(j-len(t)/2))
        t=t[:c]+'#'+t[c:].strip()
    TXT[w].append(t);EMO_.append(e);ORDER.append((w,len(TXT[w])-1,G.get(_i,.27)))
TAIL=2.6
