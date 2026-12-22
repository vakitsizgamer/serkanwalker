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
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('sneaky',.75,5.9,116,57,.42),('sneaky',5.95,9.05,104,60,.38),('march',9.1,10.4,132,57,.38),('sleepy',11.0,15.4,92,62,.44),('tense',16.7,19.5,126,57,.4),('happy',19.8,23.0,132,60,.42),('tense',23.2,29.0,138,57,.42),('sneaky',31.45,34.8,112,60,.4),('happy',36.0,37.7,128,60,.4)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
m.fx(klik(.8),.5);m.fx(pop(.45),.56);m.fx(gasp(.2),1.0)
m.fx(alarm(.55,.12),.72);m.fx(alarm(.5,.07),3.68)
# sayaç bipleri (yalnız ekrandaki sayı değişince)
t=1.75
while t<10.3:m.fx(bip(880,.09),t);t+=1
m.fx(klik(.85),10.32);m.fx(slide_up(.2,.55),10.4)
for i in range(6):m.fx(bip(900+90*i,.13,.06),10.42+i*.085)
m.fx(slide_up(.12,.9),10.95);m.fx(sparkle(.16),11.2)
t=11.93
while t<19.5:m.fx(bip(880 if t<16 else 1040,.08),t);t+=1
m.fx(squeak(.12),15.05);m.fx(klik(.8),15.5);m.fx(slide_down(.18,.3),15.8);m.fx(pof(.95),16.12);m.fx(boing(.12,240,420,.3),16.2);m.fx(bark(.14),16.45)
m.fx(ugul(3.0,.07),16.6);m.fx(squeak(.12),19.2);m.fx(pop(.6),19.62);m.fx(civ(.5),19.63);m.fx(slide_down(.16,.45),19.7);m.fx(tada(.16),21.05)
add(m,stinger('hit'),23.1,.42);m.fx(bip(660,.3,.3),23.1)
for i,(a,f) in enumerate([(24.6,700),(25.97,760),(27.07,830),(28.17,920)]):m.fx(bip(f,.17+.02*i,.2),a)
for a in (25.3,26.7,27.8,28.75,29.0):m.fx(kalp(.5),a);m.fx(kalp(.35),a+.15)
m.fx(ugul(5.0,.07),24.2);m.fx(bip(440,.2,.45),29.2)
for a in (29.75,29.9,30.05,30.2):m.fx(citir(.12),a)
m.fx(ding(.42),30.4);m.fx(boing(.13,300,700,.2),30.42);m.fx(whoosh(.13,.3),30.5);m.fx(meow(.16,.3),30.75)
for i in range(4):m.fx(citir(.4),31.75+i*.26+.02)
m.fx(sparkle(.16),32.3)
add(m,stinger('sadtrombone'),34.55,.34);m.fx(step_patter(.14,4,.13),36.05);m.fx(gasp(.14),37.35)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).astype(float)/32768;return (x if x.shape[1]==2 else np.repeat(x,2,1)),w.getframerate()
v,sv=rd('voice.wav');st=lambda x:np.repeat(np.asarray(x,float).reshape(-1,1),2,1)
f=st(m.fxb+m.mus);u=st(mu.mus)
ref=20*np.log10(np.sqrt(np.mean(v[np.abs(v[:,0])>.01]**2)))  # konuşma düzeyi
lv=lambda x,q:x*10**((ref+q-20*np.log10(np.sqrt(np.mean(x[np.abs(x[:,0])>.004]**2))+1e-9))/20)
f=lv(f,-5);u=lv(u,-2.5)
n=int(D*sv);pad=lambda x:np.pad(x[:n],((0,max(0,n-len(x))),(0,0)))
v,f,u=map(pad,(v,f,u));T=np.arange(n)/sv;g=np.ones(n)
for l in J['L']:g=np.minimum(g,1-.62*np.clip(np.minimum((T-l['s']+.15)/.15,(l['e']+.25-T)/.25),0,1))
o=v*1.0+f*(.55+.45*g)[:,None]*.9+u*g[:,None]*.9;o=np.tanh(o*.95)
r=lambda x,a,b:20*np.log10(np.sqrt(np.mean(x[int(a*sv):int(b*sv)]**2))+1e-9)
for a,b in [(0,4),(4,9),(9,16),(16,23),(23,29.2),(29.2,30.3),(30.3,34.5),(34.5,37.7)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
