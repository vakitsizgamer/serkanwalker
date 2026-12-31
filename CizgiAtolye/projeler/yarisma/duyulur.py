# replik başına konuşma / (efekt+müzik) farkı (300-3400 Hz), dB. 6 dB altı riskli
import io,contextlib,numpy as np
with contextlib.redirect_stdout(io.StringIO()):exec(open('mix_yarisma.py').read())
from scipy.signal import butter,sosfilt
sos=butter(4,[300,3400],'band',fs=sv,output='sos');A=sosfilt(sos,v[:,0]);Bz=sosfilt(sos,(f*(.26+.74*g)[:,None]*.9+u*g[:,None]*.9)[:,0])
for l in J['L']:
    a,b=int(l['s']*sv),int(l['e']*sv);w=int(.05*sv);x=[(np.sqrt(np.mean(A[i:i+w]**2)),np.sqrt(np.mean(Bz[i:i+w]**2))) for i in range(a,b-w,w)]
    x=[q for q in x if q[0]>.01];ort=20*np.log10(sum(q[0]**2 for q in x)**.5/(sum(q[1]**2 for q in x)**.5+1e-9));o=np.mean([q[1]>q[0]*.7 for q in x])*100
    print('%5.2f %s %5.1f dB örtülen %%%d %s'%(l['s'],l['who'],ort,o,'<<<' if ort<8 or o>15 else ''),l.get('text',l['caps'][0][2]))
