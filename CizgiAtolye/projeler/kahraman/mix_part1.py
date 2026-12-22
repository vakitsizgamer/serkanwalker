from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np,wave,json
J=json.load(open('data.json'));D=J['D']
def pop(v): t=_t(.12);return np.sin(2*np.pi*np.cumsum(420+2600*t)/SR)*np.exp(-t*30)*v
def klik(v): t=_t(.12);return (noise(.12,900,5200)*np.exp(-t*60)+.8*np.sin(2*np.pi*210*t)*np.exp(-t*38))*v
def bip(f,v,d=.13): t=_t(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.minimum(1,np.minimum(t*200,(d-t)*60))*v
def alarm(d,v): t=_t(d);f=620+190*np.sign(np.sin(2*np.pi*1.7*t));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,np.minimum(t*20,(d-t)*8))*v
def pof(v): t=_t(.6);return (noise(.6,120,1500)*np.exp(-t*8)+.9*np.sin(2*np.pi*np.cumsum(100-70*t)/SR)*np.exp(-t*8))*v
def ugul(d,v): t=_t(d);return (np.sin(2*np.pi*88*t+3*np.sin(2*np.pi*5*t))+.5*np.sin(2*np.pi*176*t+2*np.sin(2*np.pi*7*t)))*np.minimum(1,np.minimum(t/1.2,(d-t)*4))*v
def kalp(v): t=_t(.16);return np.sin(2*np.pi*np.cumsum(85-140*t)/SR)*np.exp(-t*18)*v
def ding(v): t=_t(1.5);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in [(1568,1,3),(3136,.45,5),(4704,.2,8),(2093,.3,4)])*v
def civ(v): t=_t(.22);return noise(.22,2500,9500)*np.exp(-t*16)*(np.sin(2*np.pi*55*t)>0)*v
def citir(v): t=_t(.13);return noise(.13,1200,7000)*np.exp(-t*30)*v
def fokur(v):t=_t(.16);return np.sin(2*np.pi*np.cumsum(170+520*t/.16)/SR)*np.sin(np.pi*t/.16)*v
def sarsil(d,v):t=_t(d);return (np.sin(2*np.pi*52*t)+.6*np.sin(2*np.pi*78*t+1)+.35*noise(d,60,420))*(.75+.25*np.sin(2*np.pi*9*t))*np.minimum(1,np.minimum(t*3,(d-t)*4))*v
def buhar(d,v):t=_t(d);return noise(d,1800,8500)*np.exp(-t*3.2)*np.minimum(1,t*60)*v
def lop(v):t=_t(.4);return (np.sin(2*np.pi*np.cumsum(260*np.exp(-t*9)+60)/SR)+.4*noise(.4,200,1800))*np.exp(-t*9)*v
def tasdus(v):
    x=np.zeros(int(.9*SR))
    for i in range(9):
        k=pop(.5);j=int((.03+.08*i+.02*(i%3))*SR);k=k[:len(x)-j];x[j:j+len(k)]+=k*(1-.08*i)
    return x*v
def cam(v):t=_t(.7);return noise(.7,3000,11000)*np.exp(-t*7)*v
def isin(d,f0,f1,v):t=_t(d);f=np.linspace(f0,f1,len(t));p=2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*31*t)))/SR;return (np.sign(np.sin(p))*.4+np.sin(p*2.01)*.5+.25*noise(d,2000,8000))*np.minimum(1,np.minimum(t*30,(d-t)*18))*v
def simsek(d,v):t=_t(d);return (noise(d,300,9000)*(np.random.RandomState(3).rand(len(t)//400+1).repeat(400)[:len(t)]>.35)*np.exp(-t*1.4)+.9*noise(d,40,260)*np.exp(-t*2.2))*np.minimum(1,(d-t)*9)*v
def bum(v,d=.9):t=_t(d);return (1.5*np.sin(2*np.pi*np.cumsum(95*np.exp(-t*7)+34)/SR)*np.exp(-t*4)+.8*noise(d,60,1400)*np.exp(-t*7)+.4*noise(d,1500,7000)*np.exp(-t*20))*v
def cin(v):t=_t(1.3);return sum(np.sin(2*np.pi*f*t)*g for f,g in ((880,.6),(1320,.5),(2210,.35),(3170,.2)))*np.exp(-t*4)*v
def hum(d,v):t=_t(d);return (np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*165.5*t))*(.8+.2*np.sin(2*np.pi*5*t))*np.minimum(1,np.minimum(t*6,(d-t)*6))*v
def yuksel(d,v,a=120,b=900):t=_t(d);return (np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR)+.4*noise(d,800,5000))*(t/d)**1.5*v
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('sneaky',1.3,6.9,112,53,.42),('tense',7.0,14.1,132,53,.42),('march',14.7,23.3,152,60,.46),('sneaky',23.9,27.9,104,57,.4),('tense',28.0,33.0,150,57,.46),('march',35.4,43.5,160,57,.52),('sneaky',44.0,45.6,118,55,.42),('tense',45.7,52.1,164,57,.5),('sneaky',54.4,58.1,120,57,.4),('happy',58.3,61.6,120,60,.36),('tense',61.8,64.7,112,50,.46)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
m.fx(isin(.62,900,300,.32),.12);m.fx(slide_down(.22,.6),.2);m.fx(pop(.6),.78);m.fx(pof(.8),.8);m.fx(whoosh(.35,.45),.84);m.fx(boing(.12,300,620,.25),1.2)
m.fx(pop(.6),3.98);m.fx(squeak(.14),4.04)
for i in range(5):m.fx(ding(.17),7.35+i*.24)
m.fx(pof(.8),12.5);m.fx(ding(.3),12.52);m.fx(hum(1.7,.05),12.55);m.fx(sparkle(.16),12.7);m.fx(yuksel(.5,.2),14.1)
for t0 in (14.62,20.98):m.fx(bum(.5,.7),t0);m.fx(tada(.16),t0+.02);m.fx(sparkle(.2),t0+.1)
m.fx(cin(.16),14.9);m.fx(klik(.7),21.25);m.fx(klik(.6),21.4);m.fx(whoosh(.7,.35),22.2);m.fx(noise(.95,200,2600)*np.linspace(.1,.4,int(.95*SR))[:len(noise(.95,200,2600))],22.3);m.fx(whoosh(.4,.8),22.98)
m.fx(whoosh(.5,.6),17.72);m.fx(simsek(1.5,.75),18.23);m.fx(bum(.8,1.1),18.25);m.fx(cin(.13),18.3)
m.fx(pop(.35),23.7);add(m,stinger('sadtrombone'),23.8,.22)
for t0 in (29.5,30.3,31.1):m.fx(sarsil(.8,.16),t0);m.fx(buhar(.6,.18),t0)
for i,t0 in enumerate((31.95,32.5,33.1)):m.fx(bum(.55+.2*i,1),t0);m.fx(yuksel(.24,.25,90+40*i,320+120*i),t0);m.fx(tasdus(.35),t0+.12)
add(m,stinger('hit'),33.12,.45);add(m,stinger('fanfare'),35.42,.3)
for t0 in (35.5,36.3,37.1):m.fx(simsek(.7,.24),t0)
m.fx(whoosh(.4,.45),37.95)
for i in range(6):m.fx(isin(.2,1500,700,.2),38.62+i*.23);m.fx(cin(.06),38.68+i*.23)
m.fx(bum(.35,.5),39.98)
for i,t0 in enumerate((40.75,41.0,41.2,41.37,41.52,41.64,41.75)):m.fx(whoosh(.2,.3+.04*i),t0)
m.fx(bum(1.0,1.2),42.18);m.fx(simsek(1.5,.8),42.2);m.fx(cin(.16),42.2);m.fx(tasdus(.4),42.4);m.fx(buhar(1.2,.35),43.2)
m.fx(yuksel(3.2,.2,70,420),45.75);m.fx(isin(1.4,520,440,.3),49.05);m.fx(cin(.3),49.13);m.fx(bum(.5,.7),49.1);m.fx(pof(.9),50.42);m.fx(slide_down(.24,.45),50.45);m.fx(squeak(.15),50.75)
m.fx(sarsil(.6,.12),51.2);m.fx(whoosh(.4,.8),51.85);m.fx(bum(1.25,1.2),52.18);m.fx(cin(.24),52.18);m.fx(slide_up(.2,.4),52.66);m.fx(bum(1.3,1.4),53.05);m.fx(tasdus(.6),53.2);m.fx(cam(.35),53.08);m.fx(bum(.7,.8),53.12)
for i in range(18):m.fx(bip(1250,.09 if i<2 or i>7 else .05,.09),53.75+i*.42)
m.fx(sparkle(.16),54.7);m.fx(ding(.34),58.24);m.fx(bark(.2),58.75);m.fx(squeak(.12),60.4)
m.fx(whoosh(.6,.5),61.85);m.fx(bum(.35,.8),62.4);m.fx(yuksel(2.0,.15,60,240),62.6);m.fx(gasp(.2),64.3);add(m,stinger('hit'),64.6,.4);m.fx(pop(.6),65.62);m.fx(ding(.36),65.7);add(m,stinger('drumroll'),64.7,.24)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).astype(float)/32768;return (x if x.shape[1]==2 else np.repeat(x,2,1)),w.getframerate()
v,sv=rd('voice.wav');st=lambda x:np.repeat(np.asarray(x,float).reshape(-1,1),2,1)
f=st(m.fxb+m.mus);u=st(mu.mus)
ref=20*np.log10(np.sqrt(np.mean(v[np.abs(v[:,0])>.01]**2)))  # konuşma düzeyi
lv=lambda x,q:x*10**((ref+q-20*np.log10(np.sqrt(np.mean(x[np.abs(x[:,0])>.004]**2))+1e-9))/20)
f=lv(f,-5);u=lv(u,0.5)
n=int(D*sv);pad=lambda x:np.pad(x[:n],((0,max(0,n-len(x))),(0,0)))
v,f,u=map(pad,(v,f,u));T=np.arange(n)/sv;g=np.ones(n)
for l in J['L']:g=np.minimum(g,1-.62*np.clip(np.minimum((T-l['s']+.15)/.15,(l['e']+.25-T)/.25),0,1))
o=v*1.0+f*(.55+.45*g)[:,None]*.9+u*g[:,None]*.9;o=np.tanh(o*.95)
r=lambda x,a,b:20*np.log10(np.sqrt(np.mean(x[int(a*sv):int(b*sv)]**2))+1e-9)
for a,b in [(0,1),(1,7),(7,14.2),(14.2,23.4),(23.4,31.9),(31.9,35.4),(35.4,43.8),(43.8,49),(49,54.4),(54.4,61.8),(61.8,66.9)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
