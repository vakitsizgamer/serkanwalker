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
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('happy',0,.5,132,60,.4),('sneaky',1.0,8.7,118,57,.42),('sneaky',8.8,15.9,108,60,.4),('march',16.0,18.5,132,57,.4),('happy',18.75,19.95,150,62,.46),('tense',20.1,25.9,138,57,.4),('sneaky',26.0,30.7,112,60,.4),('tense',31.65,39.2,150,59,.42),('sneaky',40.9,42.6,96,55,.36),('happy',42.8,48.7,128,62,.46),('sneaky',49.4,51.5,120,57,.42)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
for t0 in (.42,48.75):m.fx(klik(.9),t0);m.fx(squeak(.16),t0-.1);m.fx(alarm(.5,.11),t0+.3)
m.fx(sarsil(1.2,.2),.5);m.fx(buhar(.8,.4),.86);m.fx(slide_up(.2,.4),.98);m.fx(whoosh(.2,.5),1.3);m.fx(gasp(.2),1.0);m.fx(lop(.6),1.9);m.fx(boing(.12,240,420,.3),2.05)
t=1.7
while t<18.4:m.fx(bip(880,.07),t);t+=1
m.fx(klik(.9),18.5);m.fx(slide_down(.2,.5),18.55);m.fx(tada(.2),18.75);m.fx(sparkle(.16),19.0)
add(m,stinger('hit'),20.0,.4)
c=42.99;t=20.0
for i in range(39):m.fx(bip(960+i*8,.075,.08),20.0+i*(16.05/39))
m.fx(sarsil(4.9,.05),20.1);m.fx(sarsil(14,.07),25.2)
for i in range(7):m.fx(pop(.3),24.0+i*.13)
for t0 in (30.8,31.05,31.3):m.fx(fokur(.4),t0)
m.fx(step_patter(.14,4,.13),23.3);m.fx(squeak(.12),28.7);m.fx(boing(.12,300,520,.25),34.0)
for (a,f) in [(36.05,700),(36.32,790),(36.85,900)]:m.fx(bip(f,.2,.18),a)
for a in (37.6,38.1,38.5,38.85,39.1):m.fx(kalp(.5),a);m.fx(kalp(.35),a+.15)
m.fx(ding(.36),38.05);add(m,stinger('drumroll'),38.1,.3)
m.fx(buhar(1.0,.5),39.35);m.fx(slide_up(.24,.95),39.4);m.fx(sarsil(1.0,.18),39.3);add(m,stinger('fanfare'),40.25,.4);m.fx(sparkle(.2),40.45)
m.fx(bark(.12),40.6);m.fx(boing(.13,300,700,.2),43.45);m.fx(sparkle(.14),47.4)
m.fx(slide_down(.22,.32),49.0);m.fx(pof(1.0),49.32);m.fx(buhar(.6,.35),49.33);m.fx(gasp(.18),49.1)
t=50.4
while t<51.4:m.fx(bip(880,.08),t);t+=1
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
for a,b in [(0,1.3),(1.3,8.7),(8.7,18.5),(18.5,20),(20,30.7),(30.7,39.3),(39.3,42.6),(42.6,48.6),(48.6,51.5)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
