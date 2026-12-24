# rep/*.wav + lip/*.json + ara.py -> data.json, voice.wav
import json,wave,numpy as np
from ara import A,SON
SR=44100;S=[];k=0;BAS=[]
for l in open('senaryo.txt'):
    l=l.strip()
    if l.startswith('#'):k+=1;BAS.append(l[2:])
    elif '|' in l:S.append((k,*l.split('|')))
t=0;L=[];V=[]
for i,(k,w,e,m) in enumerate(S):
    f=wave.open(f'rep/{i:03d}.wav');x=np.frombuffer(f.readframes(f.getnframes()),np.int16);t+=A.get(i+1,.16);d=len(x)/SR
    ed=d-(.55 if w in 'GY' else 0)
    L.append({'k':k,'w':w,'d':e,'m':m,'s':round(t,3),'e':round(t+ed,3),'l':json.load(open(f'lip/{i:03d}.json'))});V.append((t,x));t+=ed
D=round(t+SON,2);v=np.zeros(int((D+1)*SR),np.int32)
for a,x in V:i=int(a*SR);v[i:i+len(x)]+=x
f=wave.open('voice.wav','w');f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(np.clip(v,-32768,32767).astype(np.int16).tobytes());f.close()
json.dump({'D':D,'L':L,'BAS':BAS},open('data.json','w'),ensure_ascii=False)
print('sure %d:%05.2f'%divmod(D,60));[print(j+1,BAS[j],round(min(l['s'] for l in L if l['k']==j+1),1)) for j in range(len(BAS))]
