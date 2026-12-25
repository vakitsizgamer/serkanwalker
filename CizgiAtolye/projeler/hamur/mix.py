# hamur testi sesi (konusma yok): kendi efektlerimiz + muzik -> mix.wav
import sys,os,numpy as np,wave
K='../kupistan';sys.path.insert(0,K);here=os.getcwd();os.chdir(K);sys.argv=['x'];exec(open('mix_kupistan.py').read().split("bil=set()")[0]);os.chdir(here)
SURE=10.25;N=int(SURE*SR);F=np.zeros(N+SR*8);U=np.zeros((N+SR*8,2))
def ko(x,t,g=1):
    x=np.asarray(x,float);x=(x.mean(1) if x.ndim>1 else x)*g;t=max(0,t);i=int(t*SR);F[i:i+len(x)]+=x[:len(F)-i]
k=lambda ad,t,g=1:ko(E[ad](),t,g)
def vicik(v=.5,d=.28,f=520):
    """islak hamur ezilmesi"""
    t=_t(d);return (noise(d,180,1500)*(.55+.45*np.sin(pi2*(38-60*t)*t))*np.exp(-t*9)+.8*np.sin(pi2*np.cumsum(f*np.exp(-t*9)+70)/SR)*np.exp(-t*13))*np.minimum(1,t*160)*v
def islik(t0,a,b,d,v=.16):
    t=_t(d);f=a*(b/a)**(t/d);ko(np.sin(pi2*np.cumsum(f*(1+.012*np.sin(pi2*7*t)))/SR)*np.minimum(1,np.minimum(t*25,(d-t)*25))*v,t0)
islik(0,1500,600,.40);ko(vicik(.9),.42);k('boing',.45,.8);k('pat',.42,.6);k('pop',.85,.5);k('pop',1.0,.4)
for i in range(4):ko(vicik(.42,.2,420+40*i),1.30+1.12*(i+1)/4-.03);k('pat',1.30+1.12*(i+1)/4-.03,.25)
for i in range(3):k('pop',2.92+i*.085,.35)
k('cin',2.92,.35);ko(vicik(.6,.4,300),3.38);k('gicir',3.42,.2);k('boing',3.75,1.0);islik(3.75,500,1900,.45);islik(4.62,1900,520,.30)
ko(vicik(1.0,.4,380),4.92);k('boom',4.92,.75);k('pat',4.92,.9);k('boing',4.98,1.0);islik(4.98,600,2300,.6,.13);k('isilti',5.12,.4);k('pop',5.72,.3)
k('gizem',6.05,.35);islik(6.12,2000,640,.38);ko(vicik(1.1,.42,360),6.50);k('pat',6.50,1.0);islik(6.5,2100,900,.17,.12);ko(vicik(1.1,.42,430),6.67);k('pat',6.67,.8);islik(6.80,1500,900,.36,.08);k('tok',7.17,.8);ko(vicik(.4,.2,500),7.17)
for t in (7.17,7.34,7.5):k('pop',t+.02,.22)
for i in range(3):k('pop',7.78+i*.06,.8);k('boing',7.80+i*.07,.5)
k('sihir',7.9,.45);k('hit',8.85,.35);[ko(vicik(.3,.12,600+60*i),8.93+i*.085) for i in range(4)];k('uzgun',9.55,.35);k('cin',9.35,.45);[ko(vicik(.25,.12,700),9.52+i*.17) for i in range(3)]
M=[(0,'happy',126,62,.9,4.05),(4.92,'march',146,62,.85,6.05),(7.78,'happy',132,64,1.0,SURE)]
for a,m,bp,ky,g,b in M:
    x=np.asarray(cue(m,0,b-a+.2,bp,ky),float);x=np.stack([x,x],1) if x.ndim<2 else x;x=x[:int((b-a+.2)*SR)].copy();x*=.1/np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9)*g;f=min(len(x)//2,int(.18*SR));x[-f:]*=np.linspace(1,0,f)[:,None];j=int(a*SR);U[j:j+len(x)]+=x[:len(U)-j]
F=F[:N];U=U[:N];r=np.sqrt(np.mean(F[np.abs(F)>.01]**2));o=np.tanh((F*(.17/r))[:,None]+U*.62);f=int(.2*SR);o[-f:]*=np.linspace(1,.1,f)[:,None]
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close();print('mix.wav',N/SR)
