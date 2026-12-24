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
def hapsu(v,d=1.1):
    t=_t(d);n1=noise(d,900,7500)*np.exp(-((t-.05)/.05)**2);n2=(noise(d,300,5200)+.6*noise(d,2500,9000))*np.exp(-np.maximum(0,t-.12)*5)*(t>.1)
    f=np.interp(t,[0,.1,.2,d],[420,760,420,170]);p=2*np.pi*np.cumsum(f)/SR
    return (n1*.7+n2*1.1+(np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))*np.exp(-np.maximum(0,t-.1)*7)*.6)*v
def haa(d,v,f0=300,f1=520):t=_t(d);p=2*np.pi*np.cumsum(np.linspace(f0,f1,len(t))*(1+.03*np.sin(2*np.pi*7*t)))/SR;return ((np.sin(p)+.45*np.sin(2*p)+.2*np.sin(3*p))*.5+.6*noise(d,700,4200))*(t/d)**.8*np.minimum(1,(d-t)*14)*v
def miyav(v,d=.6,f=520):t=_t(d);p=2*np.pi*np.cumsum(np.interp(t,[0,.12,.3,d],[f,f*1.5,f*1.35,f*.75])*(1+.012*np.sin(2*np.pi*6*t)))/SR;return (np.sin(p)+.55*np.sin(2*p)+.35*np.sin(3*p)+.15*np.sin(4*p))*np.sin(np.pi*np.minimum(1,t/d))**.6*v
def mirla(d,v):t=_t(d);return ((noise(d,60,420)*.8+.5*np.sin(2*np.pi*52*t))*(.5+.5*np.sin(2*np.pi*23*t))*(.55+.45*np.sin(2*np.pi*.75*t))*np.minimum(1,np.minimum(t*4,(d-t)*4)))*v
def hik(v):t=_t(.2);return np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.07,.2],[380,980,700]))/SR)*np.minimum(1,np.minimum(t*90,(.2-t)*18))*v
def sak(v):t=_t(.25);return (noise(.25,1500,9000)*np.exp(-t*70)+.8*np.sin(2*np.pi*1150*t)*np.exp(-t*55))*v
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('tense',.2,2.0,150,55,.42),('happy',2.1,3.8,128,60,.36),('tense',5.2,9.3,132,52,.46),('sneaky',9.5,15.3,112,55,.42),('tense',15.5,18.3,126,53,.42),('sneaky',18.5,21.6,104,51,.46),('tense',21.8,24.3,140,55,.46),('march',24.45,32.6,176,60,.52),('sneaky',32.9,34.5,116,57,.4),('march',34.65,39.1,168,57,.54),('happy',39.6,42.5,124,60,.36),('tense',44.85,49.7,96,50,.42),('sneaky',50.6,53.3,84,48,.36),('tense',53.6,56.1,150,52,.48),('sneaky',57.1,59.2,100,51,.46)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
# şişe
for q in (.42,.62,.85):m.fx(cam(.09),q);m.fx(klik(.2),q)
m.fx(miyav(.16,.35),1.0);m.fx(slide_down(.24,.5),1.28);m.fx(boing(.12,320,700,.25),1.34);m.fx(pof(.5),1.84);m.fx(ding(.34),1.86);m.fx(sparkle(.14),2.1)
# kavanoz
for i in range(5):m.fx(whoosh(.1,.2),3.84+i*.08)
m.fx(bark(.16),3.9);m.fx(lop(.6),4.1);m.fx(slide_down(.2,.45),4.14);m.fx(cam(1.3),4.62);m.fx(bum(1.0,.9),4.62);m.fx(lop(1.1),4.68);m.fx(cam(.5),4.8);m.fx(slide_up(.1,.3),4.68);m.fx(pop(.8),5.0);m.fx(fokur(.4),5.06)
# alarm
m.fx(alarm(4.2,.17),5.15);m.fx(buhar(1.2,.16),5.2);m.fx(yuksel(.35,.2,120,400),7.25);m.fx(whoosh(.25,.6),7.52);m.fx(bum(1.1,.9),7.73);m.fx(cin(.24),7.75);m.fx(squeak(.32),7.78);m.fx(squeak(.2),8.2);m.fx(squeak(.16),8.55)
# hologram
m.fx(isin(.3,300,900,.1),9.42)
for q in (9.75,10.25,10.75,11.05,11.31,11.47):m.fx(bip(880,.16),q)
m.fx(pop(.4),10.75)
# Hoppo
m.fx(fokur(.7),13.55);m.fx(fokur(.5),13.75);m.fx(lop(.7),13.6)
for i in range(6):m.fx(fokur(.18),14.0+i*.23)
m.fx(gasp(.2),15.44);m.fx(yuksel(.3,.3,90,500),17.45);m.fx(pof(1.2),17.75);m.fx(bum(1.0,1),17.77);m.fx(slide_down(.2,.5),17.85);add(m,stinger('hit'),17.76,.32)
for q in (18.9,19.6,20.3,21.0):m.fx(bum(.5,.4),q);m.fx(lop(.25),q+.1)
# sarılma
m.fx(squeak(.24),22.95);m.fx(lop(.8),23.0);m.fx(pof(.9),23.25);m.fx(slide_down(.2,.4),23.3)
# kaçış
for i in range(6):m.fx(boing(.06,300+30*i,600,.16),24.6+i*.15)
m.fx(whoosh(.4,.6),24.6);m.fx(squeak(.2),25.4);m.fx(bum(1.3,1.1),25.73);m.fx(cin(.3),25.75)
k=np.pi/10
for i in range(16):m.fx(bum(.22,.22),25.95+i*k);m.fx(tasdus(.05),25.95+i*k+.1)
for q in (26.96,27.96,28.96,29.96,30.96,31.96,32.96,33.96,34.96,35.96,36.96):m.fx(bip(1180,.12,.07),q)
m.fx(ding(.24),26.97);m.fx(miyav(.2,.4,600),26.1)
# ışınlar
m.fx(hum(4.2,.16),29.0);m.fx(yuksel(1.2,.22,200,1100),29.9);m.fx(squeak(.2),30.95);m.fx(isin(1.5,420,300,.24),31.1);m.fx(whoosh(1.0,.7),31.2);m.fx(simsek(.5,.3),31.5);m.fx(simsek(.5,.3),31.85);m.fx(pop(.3),32.4)
m.fx(isin(.3,300,900,.1),32.86);m.fx(ding(.24),33.6)
# sürü
m.fx(bum(1.4,1.2),34.64);m.fx(tasdus(.4),34.7);m.fx(haa(1.0,.14,95,120),35.0);m.fx(haa(1.0,.14,110,90),36.2)
for q in (35.4,36.0,36.6,37.2,37.8,38.4):m.fx(bum(.5,.4),q)
m.fx(yuksel(1.4,.26,110,700),37.5);m.fx(klik(1.0),38.95);m.fx(bip(700,.3),38.96);m.fx(whoosh(.22,.8),39.08);m.fx(bum(1.6,1.5),39.32);m.fx(cin(.4),39.33);m.fx(sarsil(.6,.3),39.35)
m.fx(sparkle(.14),40.1);m.fx(bark(.14),40.4)
for q in (39.9,41.0,41.9):m.fx(bum(.55,.5),q);m.fx(bum(.5,.5),q+.2)
# virüs bu odada
m.fx(alarm(2.0,.2),42.68);add(m,stinger('hit'),42.7,.4);m.fx(bum(1.0,.9),42.7)
for i,q in enumerate(np.arange(44.9,50.4,.62)):m.fx(kalp(.6),q);m.fx(kalp(.45),q+.17)
m.fx(squeak(.12),46.8);m.fx(gasp(.12),47.25);m.fx(whoosh(.2,.4),49.85)
# itiraf
for q in (50.75,51.55,52.0):m.fx(kalp(.8),q);m.fx(kalp(.6),q+.18)
m.fx(slide_up(.18,.4),52.35);m.fx(lop(.9),52.72);add(m,stinger('hit'),52.75,.42);m.fx(bum(1.1,1),52.75)
for i in range(4):m.fx(fokur(.25),53.0+i*.16)
m.fx(gasp(.4),53.58);m.fx(squeak(.24),53.7);m.fx(bark(.18),54.0);m.fx(squeak(.2),54.3)
for q in (55.4,55.8):m.fx(kalp(.9),q);m.fx(kalp(.7),q+.17)
m.fx(yuksel(.7,.3,90,900),55.5);m.fx(cin(.5),56.17);m.fx(pof(1.0),56.17);m.fx(bum(1.2,1.2),56.17);m.fx(isin(.5,300,200,.12),56.3);m.fx(fokur(.5),57.3);m.fx(fokur(.4),57.5);m.fx(pop(.8),57.35);m.fx(ding(.4),57.38);m.fx(haa(1.1,.16,120,85),57.6);add(m,stinger('drumroll'),57.9,.2)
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
for a,b in [(0,2),(2,5.1),(5.1,9.4),(9.4,15.4),(15.4,21.7),(21.7,25.9),(25.9,32.8),(32.8,37.4),(37.4,42.6),(42.6,50.5),(50.5,55.3),(55.3,59.3)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
