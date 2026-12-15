"""Yumuşak fon müziği (davulsuz pad + kalimba + bas). mix.py ve oyun/game_audio.py kullanır."""
from sfx import *
import numpy as np
_t=lambda d:np.arange(int(SR*d))/SR
NOTE=lambda n:440*2**((n-69)/12)
def _pad(f,d,v):t=_t(d);a=np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2);x=sum(np.sin(2*np.pi*f*h*t*(1+.002*np.sin(t*.7*h)))/h**1.6 for h in (1,2,3));return x*a*v
def _kal(f,v,d=1.6):t=_t(d);return (np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*4.02*t)*np.exp(-t*9))*np.exp(-t*3.2)*np.minimum(1,t*300)*v
def _bass(f,d,v):t=_t(d);return np.sin(2*np.pi*f*t)*np.exp(-t*2.2)*np.minimum(1,t*200)*v
PROG={'calm':(84,[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]),
      'warm':(80,[[55,59,62,66],[52,55,59,62],[48,52,55,59],[50,54,57,60]]),
      'mystery':(70,[[57,60,64],[53,57,60],[50,53,57],[52,56,59]]),
      'chase':(128,[[57,60,64],[53,57,60],[55,59,62],[52,56,59]]),
      'play':(100,[[60,64,67],[65,69,72],[55,59,62],[60,64,67]])}
def bed(mood,t0,t1,v=1.0):
    bpm,pr=PROG[mood];b=60/bpm;bar=4*b;d=t1-t0;out=np.zeros(int(SR*(d+3)))
    def put(x,t):
        a=int(t*SR);n=min(len(x),len(out)-a)
        if n>0 and a>=0:out[a:a+n]+=x[:n]
    nb=int(d/bar)+1
    for k in range(nb):
        ch=pr[k%len(pr)];T0=k*bar
        for n in ch[:3]:put(_pad(NOTE(n),bar+.6,.022),T0)
        put(_bass(NOTE(ch[0]-24),bar*.9,.09),T0)
        if mood=='chase':
            for q in range(8):put(_bass(NOTE(ch[0]-12+(7 if q%2 else 0)),b*.45,.06),T0+q*b/2)
            for q in range(8):put(noise(.05,5000,11000)*np.exp(-_t(.05)*60)*.012,T0+q*b/2+b/4)
        elif mood=='mystery':
            for q in (0,3,5):put(_kal(NOTE(ch[q%len(ch)]+12),.035,2.4),T0+q*b*.75)
        else:
            pat=[0,1,2,3,2,1,0,2] if len(ch)>3 else [0,1,2,1,0,2,1,2]
            for q,ix in enumerate(pat):put(_kal(NOTE(ch[ix%len(ch)]+12),.04 if q%2==0 else .028),T0+q*b/2)
    L=int(SR*d);out=out[:L+int(SR*1.5)]
    f=np.ones(len(out));fi=int(SR*1.2);f[:fi]=np.linspace(0,1,fi);fo=int(SR*1.5);f[L-fo:L]*=np.linspace(1,0,fo);f[L:]=0
    return out*f*v
