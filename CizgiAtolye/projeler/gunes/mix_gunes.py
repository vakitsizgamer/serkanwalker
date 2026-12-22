from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np,wave,json
J=json.load(open('data.json'));D=J['D']
def pop(v): t=_t(.12);return np.sin(2*np.pi*np.cumsum(420+2600*t)/SR)*np.exp(-t*30)*v
def pof(v): t=_t(.6);return (noise(.6,120,1500)*np.exp(-t*8)+.9*np.sin(2*np.pi*np.cumsum(100-70*t)/SR)*np.exp(-t*8))*v
def sonme(v): t=_t(.75);return (np.sin(2*np.pi*np.cumsum(620*np.exp(-t*4.2)+45)/SR)*np.exp(-t*3)+.4*noise(.75,200,2500)*np.exp(-t*9))*v
def roket(d,v): t=_t(d);return noise(d,60,900)*(.8+.2*np.sin(2*np.pi*11*t))*np.minimum(1,np.minimum(t*5,(d-t)*2.5))*v
def citir(v,d=.13): t=_t(d);return noise(d,2200,9000)*np.exp(-t*30)*v
def tin(f,v): t=_t(.5);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*9)*v
def horr(d,v,f=62):  # horlama: titrek nefes + ıslık
    t=_t(d);a=d*.55;h1=np.minimum(1,np.minimum(t*8,np.maximum(0,(a-t)*8)));am=.5+.5*np.sign(np.sin(2*np.pi*27*t))*.8
    ph=np.cumsum(f+18*np.sin(2*np.pi*.9*t))/SR;x=(np.tanh(3*np.sin(2*np.pi*ph))+.6*noise(d,150,1300))*am*h1
    u=np.maximum(0,t-a);h2=np.minimum(1,np.minimum(u*10,np.maximum(0,(d-t)*8)));x+=.35*(np.sin(2*np.pi*np.cumsum(1250-650*u/(d-a))/SR)+.5*noise(d,2500,7000))*h2
    return x*v
def ha(d,v,f0,f1):  # "haa" nefes alma
    t=_t(d);f=f0+(f1-f0)*t/d;ph=np.cumsum(f)/SR;x=sum(np.sin(2*np.pi*k*ph)*g for k,g in [(1,.6),(2,.9),(3,1),(4,.7),(5,.5),(6,.3)]);return (x*.35+.5*noise(d,700,4200))*np.minimum(1,np.minimum(t*9,(d-t)*14))*v
def hapsu(v):
    t=_t(.9);ph=np.cumsum(360*np.exp(-t*2.6)+70)/SR;x=sum(np.sin(2*np.pi*k*ph)*g for k,g in [(1,.8),(2,1),(3,.8),(4,.5)])*np.exp(-t*5)
    return (x*.6+1.3*noise(.9,500,9000)*np.exp(-t*5.5)+np.sin(2*np.pi*np.cumsum(80-50*t)/SR)*np.exp(-t*6))*v
def cekis(v): t=_t(.35);return noise(.35,400,3500)*np.minimum(1,t*9)*np.exp(-t*3)*v
def titre(d,v): t=_t(d);return citir(1,d)*0+noise(d,2500,7000)*(np.sin(2*np.pi*13*t)>.6)*np.minimum(1,(d-t)*8)*v
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('sneaky',.95,2.7,112,57,.4),('march',2.7,6.7,132,60,.44),('sneaky',7.0,11.2,104,57,.42),('tense',13.8,16.3,112,57,.38),('sneaky',16.95,18.6,120,60,.4),('march',19.3,20.9,138,57,.42),('sleepy',22.0,25.1,88,57,.42),('sneaky',25.2,31.2,112,60,.4),('tense',31.7,33.7,144,57,.44),('happy',35.1,37.8,128,60,.44)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
m.fx(sparkle(.16),.02);m.fx(sonme(.8),.42);m.fx(pop(.4),.44);m.fx(gasp(.22),.72)
m.fx(bark(.14),2.55);m.fx(whoosh(.2,.5),3.85);m.fx(roket(2.0,.5),4.05);m.fx(roket(2.4,.14),5.9);m.fx(slide_up(.14,.6),4.1)
for i in range(7):m.fx(citir(.32),6.55+i*.62);m.fx(tin(1900+170*(i%4),.1),6.57+i*.62)
m.fx(titre(.5,.16),7.0);m.fx(titre(.5,.14),11.0)
m.fx(horr(.85,.34),11.3);m.fx(horr(.75,.6,54),13.1);m.fx(roket(.5,.3),13.5)
add(m,stinger('rise'),13.78,.24);m.fx(tin(1500,.12),14.0)
for i in range(4):m.fx(squeak(.08),16.45+i*.5)
m.fx(horr(.62,.95,48),18.7);m.fx(boing(.14,200,420,.3),18.74);m.fx(gasp(.18),19.15)
m.fx(cekis(.5),20.95);m.fx(whoosh(.35,.6),21.28);m.fx(slide_down(.16,.6),21.35);add(m,stinger('sadtrombone'),21.95,.22)
m.fx(squeak(.08),23.1)
for i in range(3):m.fx(tin(900+200*i,.16),25.22+i*.09)
m.fx(boing(.1,300,180,.3),29.55);m.fx(squeak(.1),31.0)
m.fx(ha(.36,.42,190,240),31.36);m.fx(ha(.34,.5,220,290),32.3);m.fx(ha(.62,.62,250,420),33.2)
m.fx(hapsu(1.25),33.9);m.fx(whoosh(.4,.6),33.95);m.fx(slide_down(.22,.42),34.55);m.fx(pof(1.0),34.98);m.fx(boing(.12,240,420,.3),35.05);m.fx(meow(.12,.3),35.15);m.fx(sparkle(.18),35.3)
m.fx(gasp(.12),36.7)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).astype(float)/32768;return (x if x.shape[1]==2 else np.repeat(x,2,1)),w.getframerate()
v,sv=rd('voice.wav');st=lambda x:np.repeat(np.asarray(x,float).reshape(-1,1),2,1)
f=st(m.fxb+m.mus);u=st(mu.mus)
ref=20*np.log10(np.sqrt(np.mean(v[np.abs(v[:,0])>.01]**2)))
lv=lambda x,q:x*10**((ref+q-20*np.log10(np.sqrt(np.mean(x[np.abs(x[:,0])>.004]**2))+1e-9))/20)
f=lv(f,-3);u=lv(u,-2.5)
n=int(D*sv);pad=lambda x:np.pad(x[:n],((0,max(0,n-len(x))),(0,0)))
v,f,u=map(pad,(v,f,u));T=np.arange(n)/sv;g=np.ones(n)
for l in J['L']:g=np.minimum(g,1-.62*np.clip(np.minimum((T-l['s']+.15)/.15,(l['e']+.25-T)/.25),0,1))
F=f*(.5+.5*g)[:,None]*.9;U=u*g[:,None]*.9;o=np.tanh((v+F+U)*.95)
r=lambda x,a,b:20*np.log10(np.sqrt(np.mean(x[int(a*sv):int(b*sv)]**2))+1e-9)
for a,b in [(0,.95),(.95,4),(4,7),(7,11.2),(11.3,12.1),(13.1,13.8),(14,18.7),(18.7,19.3),(19.3,22),(22,31.3),(31.35,33.9),(33.9,35),(35,37.8)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(F,a,b),r(U,a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
