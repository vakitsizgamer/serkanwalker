import sys,json,wave,numpy as np
sys.path.insert(0,'../../motor2d');import lipsync as LS
from zaman import *
SR=48000;V={}
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def wr(p,x):w=wave.open(p,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
A={k:rd(f'ses/{k}.wav') for k in 'PT'};O={k:np.zeros(int(D*SR)) for k in 'PT'};rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>.02]**2))
for k,a,b,t,_ in R:
    x=A[k][int(a*SR):int(b*SR)].copy();g=min(3,.16/rms(x))**.8;f=int(.012*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int(t*SR);O[k][i:i+len(x)]+=x*g;print(k,'%.2f-%.2f'%(t,t+b-a),'kazanç %.2f'%g)
for k in 'PT':wr(f'ses/{k}_yer.wav',O[k]);V[k]=''.join(LS.frames(LS.cues(f'ses/{k}_yer.wav'),int(D*30)+2))
wr('voice.wav',O['P']+O['T']);json.dump(V,open('vis.json','w'));print({k:{c:V[k].count(c) for c in 'ABCDEFGHX'} for k in V})
