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
for mood,a,b,bpm,key,g in [('tense',.3,4.9,150,53,.46),('happy',6.2,8.5,126,60,.36),('tense',8.6,13.5,132,55,.46),('march',13.6,18.8,172,62,.52),('march',20.6,22.6,176,64,.5),('sneaky',22.9,28.3,112,56,.42),('happy',28.8,31.2,140,62,.4),('tense',31.4,33.2,140,53,.42),('march',33.3,41.1,150,57,.56),('march',41.6,45.1,164,60,.48),('happy',45.3,50.9,128,60,.38),('march',51.0,52.9,184,64,.46),('happy',53.0,55.0,150,62,.44),('sneaky',55.2,60.5,104,57,.4),('tense',60.7,63.2,140,53,.48)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
# 0-9 pati, burun, hapşırık, atlayış
m.fx(slide_down(.2,1.4),.25);m.fx(whoosh(.4,1.0),1.32);m.fx(bum(1.6,1.4),1.7);m.fx(tasdus(.6),1.75);m.fx(boing(.13,320,700,.25),1.22);m.fx(boing(.12,280,620,.25),1.32)
m.fx(whoosh(.5,.6),2.05);m.fx(simsek(.8,.18),2.1);m.fx(simsek(1.0,.14),3.2);m.fx(simsek(.4,.5),4.5);m.fx(cin(.24),4.5);m.fx(haa(.42,.5),4.9);m.fx(hapsu(1.3),5.32);m.fx(bum(.9,.8),5.38)
for i in range(4):m.fx(squeak(.13),5.45+i*.13)
m.fx(miyav(.3),6.12);m.fx(mirla(2.0,.4),6.5);m.fx(sparkle(.12),6.55)
for i in range(4):m.fx(boing(.13,300+40*i,700,.25),8.05+i*.05);m.fx(pop(.4),8.38+i*.05)
# ay ve güneş
m.fx(hum(2.7,.12),8.65);m.fx(isin(.8,300,700,.2),9.32);m.fx(slide_down(.2,.5),9.6);m.fx(pop(.9),10.15);m.fx(ding(.4),10.17);m.fx(isin(.55,360,900,.22),10.78);m.fx(slide_up(.2,.4),10.85);m.fx(cin(.3),11.25);m.fx(gasp(.18),11.45)
# koşu ve sıçrayış
k=np.pi/9.5
for i in range(6):m.fx(bum(.5,.3),13.62+(np.ceil(13.62/k)+i)*k-13.62);m.fx(tasdus(.14),(np.ceil(13.62/k)+i)*k)
m.fx(whoosh(.5,.6),13.62);m.fx(miyav(.45,.6,560),15.65);m.fx(whoosh(.55,.8),15.9);m.fx(pof(1.1),16.45);m.fx(squeak(.2),16.5);m.fx(mirla(2.2,.3),16.8);m.fx(citir(.25),17.4);m.fx(haa(.62,.6,230,440),18.86)
m.fx(hapsu(1.7,1.4),19.45);m.fx(bum(1.4,1.2),19.5);m.fx(whoosh(.8,.9),19.55);m.fx(slide_up(.18,.6),19.65);m.fx(ding(.24),20.35)
# uçan eldiven
m.fx(whoosh(1.7,.6),20.6)
for i in range(6):m.fx(ding(.06),20.8+i*.28)
m.fx(slide_down(.18,.3),22.52);m.fx(sak(1),22.8);m.fx(bum(.9,.7),22.8);m.fx(cin(.42),22.82);m.fx(miyav(.22,.4),22.9)
m.fx(hum(3.2,.09),24.9);m.fx(yuksel(.75,.24,150,700),27.6)
m.fx(sak(1.8),28.4);m.fx(bum(1.0,1),28.42);m.fx(sparkle(.36),28.45);add(m,stinger('fanfare'),28.5,.2)
for i in range(16):m.fx(pop(.2),28.95+i*.12);m.fx(boing(.05,300+30*(i%5),600,.18),29.4+i*.13)
m.fx(citir(.3),30.2);m.fx(whoosh(.25,.7),31.1);m.fx(lop(1.4),31.3);m.fx(squeak(.22),31.32);m.fx(bum(1.2,1),32.5);m.fx(tasdus(.4),32.55)
# güç birliği
m.fx(whoosh(.3,.5),34.6);m.fx(cin(.3),34.85);m.fx(yuksel(.4,.2),35.55);m.fx(simsek(1.1,.75),35.95);m.fx(bum(1.0,1),35.95);m.fx(simsek(.55,.5),36.65)
m.fx(yuksel(.4,.18,300,1200),37.35);m.fx(isin(1.25,480,560,.26),37.75);m.fx(cin(.24),37.75)
m.fx(simsek(1.7,.3),39.2);m.fx(hum(1.9,.18),39.1);m.fx(yuksel(1.9,.36,110,1100),39.15)
for q in (39.3,39.9,40.5):m.fx(bum(.5,.5),q)
m.fx(isin(1.9,260,220,.34),41.2);m.fx(whoosh(.35,1),41.15);m.fx(bum(1.7,1.6),41.5);m.fx(cin(.4),41.52);m.fx(sarsil(1.5,.35),41.55);m.fx(simsek(1.4,.35),41.6);m.fx(bum(1.1,1),42.1);m.fx(bum(1.3,1.2),42.6);add(m,stinger('hit'),41.5,.4)
for i,q in enumerate((43.35,43.95,44.55)):m.fx(pof(.9),q);m.fx(slide_down(.26,.35+.04*i),q);m.fx(pop(.7),q+.14)
for q in (45.6,46.0):m.fx(pop(.9),q);m.fx(slide_up(.24,.3),q);m.fx(sparkle(.2),q)
m.fx(slide_down(.12,.45),47.1);m.fx(ding(.24),47.35);m.fx(lop(1.1),47.75);m.fx(bark(.14),48.1)
m.fx(yuksel(.4,.25),49.15);m.fx(pof(1.2),49.55);m.fx(bum(1.1,1),49.55);m.fx(bum(1.0,.9),50.1)
for i in range(18):m.fx(pop(.14),51.05+i*.1);m.fx(squeak(.05),51.1+i*.1)
m.fx(miyav(.35,.4,600),51.65);m.fx(whoosh(.2,.6),51.85);m.fx(pof(.9),52.05);m.fx(squeak(.3),52.07)
add(m,stinger('fanfare'),53.05,.34)
for q in (53.15,53.55,53.95,54.35,54.65):m.fx(bum(.45,.6),q);m.fx(sparkle(.2),q+.05)
# altıncı taş nerede
m.fx(whoosh(.25,.4),55.05);m.fx(ding(.2),56.2);m.fx(kalp(.7),57.0);m.fx(kalp(.7),57.35);add(m,stinger('hit'),57.02,.26)
m.fx(hik(.7),58.2);m.fx(cin(.24),58.24);m.fx(hum(2.0,.1),58.6);m.fx(kalp(.7),60.0);m.fx(kalp(.7),60.3)
for i,q in enumerate((60.85,61.6,62.35)):m.fx(hik(.6),q-.12);m.fx(pof(1.1),q);m.fx(bum(1.1+.3*i,1.1),q);m.fx(slide_up(.2,.35),q)
m.fx(sarsil(.8,.35),62.45);m.fx(bark(.26),62.75);m.fx(whoosh(.35,.8),63.1);m.fx(pop(.7),63.75);m.fx(ding(.4),63.8);add(m,stinger('drumroll'),63.95,.2)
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
for a,b in [(0,2),(2,5),(5,8.6),(8.6,13.6),(13.6,19.4),(19.4,22.6),(22.6,28.8),(28.8,33.2),(33.2,41),(41,45.2),(45.2,53),(53,60.6),(60.6,65.8)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
