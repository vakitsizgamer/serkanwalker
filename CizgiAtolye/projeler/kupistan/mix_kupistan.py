# olay.json (sahne olaylari) + kendi muzigimiz + voice.wav -> mix.wav      python3 mix_kupistan.py [bitis_sn]
import json,wave,sys,numpy as np
from sfx import *
from sfx import _t
from score import cue,stinger
from scipy.signal import butter,sosfiltfilt
from scipy.ndimage import maximum_filter1d,minimum_filter1d,gaussian_filter1d
J=json.load(open('data.json'));L=J['L'];O=json.load(open('olay.json'));D=float(sys.argv[1]) if len(sys.argv)>1 else J['D'];N=int(D*SR)
s=lambda n:L[n-1]['s'];e=lambda n:L[n-1]['e'];pi2=2*np.pi
F=np.zeros(N+SR*8);U=np.zeros((N+SR*8,2))
def fx(x,t):
    x=np.asarray(x,float);x=x.mean(1) if x.ndim>1 else x
    if t<0:x=x[int(-t*SR):];t=0
    i=int(t*SR)
    if i<N:F[i:i+len(x)]+=x[:len(F)-i]
def tin(f,v,d=.6):t=_t(d);return (np.sin(pi2*f*t)+.4*np.sin(pi2*f*2.76*t))*np.exp(-t*8*.6/d)*v
def boom(v,d=1.5):t=_t(d);return (np.sin(pi2*np.cumsum(95*np.exp(-t*2.4)+30)/SR)*np.exp(-t*2.6)*1.2+noise(d,60,3800)*np.exp(-t*3.6)*.9)*v
def tok(v,f=1):t=_t(.22);return (np.sin(pi2*190*f*t)*np.exp(-t*30)+.7*noise(.22,300,2600)*np.exp(-t*60)+.5*np.sin(pi2*95*f*t)*np.exp(-t*22))*v
def rz(d,v,a=300,b=2200,h=.9):t=_t(d);return noise(d,a,b)*(.6+.4*np.sin(pi2*h*t))*np.minimum(1,np.minimum(t*3,(d-t)*2))*v
def gicir(d,v):t=_t(d);return np.tanh(3*np.sin(pi2*np.cumsum(90+40*np.sin(pi2*1.3*t)+22*np.sin(pi2*17*t))/SR))*noise(d,300,3000)*np.minimum(1,np.minimum(t*8,(d-t)*8))*v
def kukre(d,v):t=_t(d);f=95+60*np.sin(np.pi*t/d);ph=np.cumsum(f)/SR;return np.tanh(2.6*(sum(np.sin(pi2*k*ph)*g for k,g in [(1,1),(2,.8),(3,.6)])*(.7+.3*np.sin(pi2*24*t))+.6*noise(d,80,1200)))*np.sin(np.pi*np.minimum(1,t/d))**.5*v
def zar(L_,v,al=.09):n=int(SR*(al*len(L_)+1));x=np.zeros(n);[x.__setitem__(slice(int(i*al*SR),int(i*al*SR)+len(y)),x[int(i*al*SR):int(i*al*SR)+len(y)]+y) for i,f in enumerate(L_) for y in [tin(f,v,.8)]];return x
def dz(f,v,d):t=_t(d);return np.sin(pi2*np.cumsum(np.broadcast_to(f(t),t.shape))/SR)*np.minimum(1,np.minimum(t*20,(d-t)*8))*v
def tane(fn,n,al,sd=1):
    r=np.random.default_rng(sd);x=np.zeros(int(SR*(n*al+1.2)))
    for i in range(n):y=np.asarray(fn(r));k=int((i*al+r.uniform(0,al*.5))*SR);x[k:k+len(y)]+=y
    return x
cam=lambda v:tin(np.random.default_rng(int(v*991)).uniform(1900,3300),v*.5,.5)+np.pad(noise(.3,2500,12000)*np.exp(-_t(.3)*22)*v,(0,len(_t(.5))-len(_t(.3))))
E={'ruzgar':lambda:rz(6.2,.5,250,2600,1.1),'yel':lambda:rz(2.2,.35),'dusus':lambda:slide_down(.45,1.3),'pat':lambda:thud(.8,.3),'gum':lambda:boom(.9),'kut':lambda:tok(.8,.7),'tak':lambda:tok(.9,1.5),'blok':lambda:tok(.55,1.25),'tok':lambda:tok(.7,.55),
 'cin':lambda:tin(1760,.4,1.3)+tin(2637,.22,1.3),'civciv':lambda:tane(lambda r:dz(lambda t:2300+900*np.sin(pi2*9*t),.09,.12),7,.13),'dit':lambda:tin(1320,.3,.3),'sihir':lambda:zar([523,659,784,1047,1319,1568],.16,.11),'isilti':lambda:sparkle(.45),'boing':lambda:boing(.45),'pop':lambda:pop(.55),
 'catirt':lambda:gicir(1.0,.35)+np.pad(tok(.9,1.1),(int(.6*SR),len(_t(1.0))-int(.6*SR)-len(_t(.22)))),'yaprak':lambda:rz(1.3,.45,1800,9000,7),'ciyak':lambda:squeak(.35),'kaya':lambda:boom(.55,.8)+np.pad(tok(.8,.6),(0,len(_t(.8))-len(_t(.22)))),'kus':lambda:tane(lambda r:dz(lambda t:2600+r.uniform(-300,700)+700*np.sin(pi2*14*t),.05,.1),9,.21,5),
 'kos':lambda:step_patter(.4,9,.1),'adim':lambda:thud(.35,.16),'adim2':lambda:tok(.6,.8),'urperti':lambda:dz(lambda t:330+14*np.sin(pi2*5*t),.1,2.0)+dz(lambda t:349+11*np.sin(pi2*4*t),.1,2.0)+rz(2.0,.12,200,900),'gizem':lambda:zar([440,415,523,494],.16,.24),'mirla':lambda:purr(.35,1.7),'miyav':lambda:meow(.35),'hav':lambda:bark(.35),'cirik':lambda:tane(lambda r:dz(lambda t:4300+120*np.sin(pi2*30*t),.05,.05),14,.075),
 'duduk':lambda:dz(lambda t:1900+500*np.minimum(1,t*3)+40*np.sin(pi2*28*t),.12,1.2)+rz(1.2,.3,2500,9000),'kapak':lambda:tane(lambda r:tin(r.uniform(1500,2100),.2,.16),6,.07,3),'gicir':lambda:gicir(.8,.35),'yikim':lambda:tane(lambda r:tok(r.uniform(.4,1),r.uniform(.5,1.4)),26,.055,8)+np.pad(boom(1),(0,int(SR*(26*.055+1.2))-len(_t(1.5)))),'nefes':lambda:gasp(.4),'esneme':lambda:np.zeros(9),
 'koy':lambda:tane(lambda r:tin(r.choice([1047,1319,1568]),.07,.5),8,.35,2),'vin':lambda:zip_(.3),'hazir':lambda:tada(.35),'horla':lambda:np.tanh(3*dz(lambda t:62+18*np.sin(pi2*.6*t),.7,1.5))*.3*(.55+.45*np.sin(pi2*23*_t(1.5)))+rz(1.5,.12,200,900,.6),
 'ray':lambda:rz(6.2,.5,150,1400,3)+tane(lambda r:tok(.35,2.2),44,.125,4)[:int(6.2*SR)]*1.0,'yanki':lambda:dz(lambda t:210+90*np.sin(pi2*.8*t)+8*np.sin(pi2*7*t),.16,2.2)+dz(lambda t:317+90*np.sin(pi2*.8*t+.4),.1,2.2),'cam':lambda:tane(lambda r:cam(r.uniform(.2,.5)),4,.09,6),'camkir':lambda:tane(lambda r:cam(r.uniform(.15,.6)),40,.05,7)+np.pad(boom(.7),(0,int(SR*(40*.05+1.2))-len(_t(1.5)))),
 'pof':lambda:noise(.6,120,1500)*np.exp(-_t(.6)*8)*.8+dz(lambda t:100-60*t,.5,.6)*np.exp(-_t(.6)*8),'dev':lambda:kukre(1.8,.55),'cagla':lambda:rz(4.6,.75,150,5200,2.2),'deprem':lambda:rz(3.2,.8,35,240,6),'buhar':lambda:rz(1.6,.5,3000,11000,.4),'ip':lambda:zip_(.4)+0,'vur':lambda:tok(1.1,1.0)+0,'sonme':lambda:dz(lambda t:620*np.exp(-t*3)+60,.4,1.0)*np.exp(-_t(1.0)*2),'yanma':lambda:dz(lambda t:300+900*t,.3,.6)*1+0,'kapi':lambda:rz(2.4,.7,40,500,5)+gicir(2.4,.2),
 'fanfar':lambda:np.asarray(stinger('fanfare'),float)*2.2,'hit':lambda:np.asarray(stinger('hit'),float)*2.0,'uzgun':lambda:np.asarray(stinger('sadtrombone'),float)*1.6,'davul':lambda:np.asarray(stinger('drumroll'),float)*1.8,'sarma':lambda:slide_up(.4,.5),'vinn':lambda:whoosh(.6,.6),'sicra':lambda:splash(.7),'boom':lambda:boom(1.2,2.2),'kalp':lambda:tane(lambda r:dz(lambda t:62-20*t,.8,.14),6,.42,2)}
bil=set();say={}
for k in O:
    for t,ad,g in O[k]:
        if ad not in E:bil.add(ad);continue
        x=np.asarray(E[ad](),float);x=x.mean(1) if x.ndim>1 else x;fx(x*g,t)
assert not bil,('tanimsiz ses',bil)
# ---- muzik: [baslangic, ruh, tempo, ton, seviye]
SN=J.get('SN') or [0,64.32,120.75,192.93,241.94,301.87,386.5,428.77,468.73,509.53,578.62,643.32,749.2,807.59]
M=[(0,'march',132,62,.8),(s(7)-1.4,'happy',112,60,.7),(s(12)-.3,'sneaky',108,60,.7),(SN[1],'happy',118,62,.75),(s(26)-.3,'tense',92,57,.7),(s(28),'happy',116,60,.7),(SN[2],'happy',108,57,.7),(s(38)-1.2,'tense',96,58,.7),(s(40)-.2,'sneaky',112,62,.75),(SN[3],'tense',84,55,.75),(s(53)-.1,'march',150,57,.7),(s(55)-1,'sleepy',84,64,.8),(s(57)+.4,'sneaky',100,58,.7),
 (SN[4],'happy',122,64,.75),(s(62)-.4,'march',128,60,.65),(s(64)-.2,'happy',112,62,.7),(s(71)-.5,'sneaky',98,57,.7),(s(74)-.8,'march',126,62,.75),(SN[5],'sleepy',90,62,.75),(s(80)-.4,'sneaky',112,59,.7),(s(84),'tense',88,54,.75),(s(92)-.1,'march',152,57,.85),(s(95)-.5,'happy',112,62,.7),
 (SN[6],'happy',126,66,.75),(s(103)-.2,'march',132,62,.75),(s(106)-1.3,'happy',120,64,.8),(SN[7],'sneaky',88,57,.6),(s(114)-.5,'march',156,58,.85),(s(116)-.6,'happy',116,62,.7),(SN[8],'sleepy',80,60,.8),(s(123)-.1,'march',150,58,.85),(s(126)-1,'sleepy',76,57,.7),
 (SN[9],'tense',100,55,.8),(s(131)-.3,'sneaky',112,60,.7),(s(136),'march',138,62,.75),(s(139)-.3,'tense',108,56,.75),(s(140)-.8,'march',132,65,.8),(s(142),'sleepy',84,62,.75),(s(145)-.4,'happy',126,64,.8),(SN[10],'sneaky',92,55,.65),(s(151)-.6,'happy',104,58,.55),(s(154)-.5,'tense',90,54,.8),(s(160)-.2,'sneaky',100,57,.6),(s(162)-.2,'tense',104,56,.85),
 (SN[11],'tense',112,55,.85),(s(167)-.2,'happy',104,60,.65),(s(171)-.6,'sneaky',116,58,.7),(s(174)-.2,'march',148,60,.9),(s(179)-.6,'tense',116,57,.85),(s(182)-.1,'march',156,62,.95),(s(185)-1,'sleepy',66,55,.65),(s(189)-.5,'happy',112,64,.85),(SN[12],'happy',116,62,.7),(s(198)-.2,'sleepy',78,60,.8),(s(200)-.3,'sneaky',104,58,.75)]
for i,(a,m,bp,ky,g) in enumerate(M):
    b=min(D,M[i+1][0] if i+1<len(M) else D)
    if a>=D or b-a<.5:continue
    x=np.asarray(cue(m,0,b-a+.35,bp,ky),float);x=np.stack([x,x],1) if x.ndim<2 else x;n=int((b-a+.35)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x)//2,int(.35*SR));x[-f:]*=np.linspace(1,0,f)[:,None];i0=int(a*SR);U[i0:i0+len(x)]+=x[:max(0,len(U)-i0)]
def rd(p):w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
v=rd('voice.wav')[:N];v=np.pad(v,(0,N-len(v)));F=F[:N];U=U[:N]
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);ref=db(v[np.abs(v)>.01])
F*=10**((ref-3-db(F[np.abs(F)>.01]))/20);U*=10**((ref-3-db(U[np.abs(U[:,0])>.004]))/20)
g=np.ones(N)
for l in L:
    a=max(0,int((l['s']-.18)*SR));b=min(N,int((l['e']+.3)*SR))
    if b<=a:continue
    w=np.ones(b-a);k=min(b-a,int(.18*SR));w[:k]=np.linspace(0,1,k);k=min(b-a,int(.3*SR));w[-k:]*=np.linspace(1,0,k);g[a:b]=np.minimum(g[a:b],1-.58*w)
F=np.tanh(F*1.1);so=butter(3,[300,4000],'band',fs=SR,output='sos');h=int(SR*.02);nf=N//h+1
def ev(x):
    y=sosfiltfilt(so,x)**2;y=np.pad(y,(0,nf*h-len(y)));return np.sqrt(y.reshape(nf,h).mean(1))+1e-7
eV=maximum_filter1d(gaussian_filter1d(ev(v),3),9);act=np.zeros(nf)
for l in L:act[max(0,int(l['s']*50)-4):int(l['e']*50)+3]=1
eV=np.where(act>0,np.maximum(eV,.035),9)
for l in L:
    if l['w']=='M':eV[max(0,int(l['s']*50)-4):int(l['e']*50)+3]*=.66
def duck(x,db_,fl):
    q=maximum_filter1d(ev(x),5);k=np.clip(eV*10**(-db_/20)/q,fl,1);k=minimum_filter1d(k,7);k=gaussian_filter1d(k,3.2);return np.interp(np.arange(N),np.arange(nf)*h+h/2,k)
F=F*duck(F,10,.13);U=U*g[:,None];U=U*duck(U.mean(1),14,.12)[:,None]
o=np.tanh((v[:,None]+F[:,None]+U)*.95);f=int(1.2*SR);
if D>=J['D']-.1:o[-f:]*=np.linspace(1,0,f)[:,None]
for a,b in zip(SN[:-1],SN[1:]):
    i,j=int(a*SR),min(N,int(b*SR))
    if j-i>SR:print('%6.1f-%6.1f ses %.1f fx %.1f muzik %.1f toplam %.1f'%(a,j/SR,db(v[i:j]),db(F[i:j]),db(U[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
