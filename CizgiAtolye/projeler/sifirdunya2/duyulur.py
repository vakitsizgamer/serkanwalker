# replik basina: ses seviyesi ve altindaki muzik+efekte gore fark (300-4000 Hz)
import json,wave,numpy as np,sys
from scipy.signal import butter,sosfilt
def ld(f):
    w=wave.open(f);c=w.getnchannels();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x.reshape(-1,c).mean(1)
L=json.load(open('data.json'))['L'];v=ld('voice_son.wav' if len(sys.argv)>1 else 'voice.wav');m=ld('mix.wav');n=min(len(v),len(m));v=v[:n];m=m[:n]
g=np.dot(v,m)/np.dot(v,v);so=butter(4,[300,4000],'band',fs=44100,output='sos');vv=sosfilt(so,v*g);r=sosfilt(so,m-v*g);db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-6)
R={}
for i,l in enumerate(L):
    a,b=int(l['s']*44100),int(l['e']*44100);h=4410;w=[(db(vv[k:k+h]),db(r[k:k+h])) for k in range(a,b-h,h)];w=[(x,y) for x,y in w if x>-45]
    bad=sum(x-y<3 for x,y in w)/max(1,len(w));R.setdefault(l['who'],[]).append((db(vv[a:b]),db(vv[a:b])-db(r[a:b]),bad));
    if bad>.3:print(i+1,l['who'],'%.1f sn seviye %.1f fark %.1f ortulen %%%d'%(l['s'],*R[l['who']][-1][:2],bad*100),' '.join(x[2] for x in l['w'])[:60])
for k in R:x=np.array(R[k]);print(k,'seviye %.1f fark %.1f en kotu %.1f ortulen %%%d'%(x[:,0].mean(),x[:,1].mean(),x[:,1].min(),x[:,2].mean()*100))
