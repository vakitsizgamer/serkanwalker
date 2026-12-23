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
JP=.34;LND=8.36;F0=11.0;F1=12.05;RIP=14.2;SLW=15.38;IMP=20.72;PSH=22.42;THR=24.68;BNK=25.72;KNK=28.24;CRS=28.66;POP=34.08;PLK=37.86;SET=38.74;WAV=41.12
for mood,a,b,bpm,key,g in [('march',.5,8.2,164,57,.5),('tense',8.4,14.0,140,53,.44),('march',14.2,20.4,160,60,.48),('march',22.4,28.5,168,62,.5),('happy',29.5,32.2,124,60,.34),('sneaky',33.4,37.8,108,55,.42),('tense',38.8,44.8,150,57,.5),('sneaky',45.0,49.3,126,60,.42),('march',49.4,52.9,132,50,.46),('sneaky',53.2,58.1,104,57,.4),('tense',58.3,63.7,132,53,.46)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
# şehir: pençe ve kovalamaca
m.fx(whoosh(.3,.7),.1);m.fx(bum(1.1,1),JP);m.fx(tasdus(.5),JP+.08);m.fx(squeak(.18),.24);m.fx(boing(.14,300,640,.25),.62)
for i in range(16):m.fx(pop(.16),1.0+i*.1)
for i in range(30):m.fx(pop(.13),2.7+i*.1)
m.fx(whoosh(.35,.5),2.62)
for q in (3.55,4.65):m.fx(whoosh(.24,.6),q-.24);m.fx(bum(1.0,.8),q);m.fx(tasdus(.4),q+.05);m.fx(boing(.14,320,700,.25),q+.1)
# lunapark, ışın düellosu
m.fx(whoosh(.5,.45),5.76);m.fx(bark(.16),5.8);m.fx(yuksel(.35,.18,900,300),8.0);m.fx(bum(.8,.9),LND);m.fx(cin(.24),9.12);m.fx(yuksel(.5,.25),10.5)
m.fx(isin(1.05,520,440,.34),F0);m.fx(cin(.34),F0+.05);m.fx(isin(.85,1100,900,.16),F0+.2);m.fx(simsek(.7,.2),F0+.36);m.fx(bum(1.0,1),F1);m.fx(tasdus(.5),F1+.1);m.fx(citir(.4),F1+.05)
for i in range(7):m.fx(squeak(.05),12.4+i*.24);m.fx(citir(.3),12.5+i*.26)
m.fx(ding(.2),13.05)
# dolap sökülür, yuvarlanır
m.fx(citir(.8),RIP);m.fx(bum(.7,.9),RIP+.1);m.fx(tasdus(.7),RIP+.12);m.fx(slide_up(.2,.4),14.45);m.fx(whoosh(.25,.6),15.18);m.fx(bum(1.2,1.1),SLW);m.fx(tasdus(.5),SLW+.05)
m.fx(sarsil(5.1,.22)*np.linspace(.4,1,len(_t(5.1))),15.6)
for i in range(16):m.fx(bum(.12+.02*i,.35),15.8+i*.3)
m.fx(gasp(.2),16.0);m.fx(yuksel(1.9,.16,90,500),18.7)
m.fx(bum(1.5,1.4),IMP);m.fx(tasdus(.8),IMP+.05);m.fx(cin(.2),IMP);m.fx(noise(1.4,200,2400)*np.linspace(.45,.08,len(noise(1.4,200,2400))),IMP+.05);m.fx(squeak(.09),21.3);m.fx(squeak(.09),21.8)
m.fx(whoosh(.3,.7),PSH-.2);m.fx(bum(.9,.8),PSH);m.fx(slide_up(.18,.5),PSH+.05)
# çekiç
m.fx(simsek(1.3,.4),23.1);m.fx(yuksel(.75,.25),23.9);m.fx(simsek(.6,.4),24.2);m.fx(whoosh(.4,.9),THR-.1);m.fx(simsek(1.0,.35),THR);m.fx(isin(.95,300,900,.14),THR)
m.fx(bum(1.4,1.2),BNK);m.fx(ding(.6),BNK);m.fx(cin(.34),BNK);m.fx(simsek(.9,.6),BNK+.02);add(m,stinger('hit'),BNK,.4)
for i in range(5):m.fx(ding(.09),26.3+i*.3)
m.fx(bum(.9,.8),KNK);m.fx(slide_up(.2,.4),KNK+.02);m.fx(pof(1.2),CRS);m.fx(bum(1.0,1),CRS);m.fx(buhar(1.2,.4),CRS);m.fx(sparkle(.2),CRS+.2);add(m,stinger('fanfare'),29.45,.22)
# Fıstık nerede?
m.fx(whoosh(.3,.35),31.25);m.fx(ding(.24),32.22);m.fx(kalp(.7),32.7);m.fx(kalp(.7),33.05)
for i in range(4):m.fx(fokur(.3),33.46+i*.13)
m.fx(pof(1.2),POP);m.fx(slide_up(.22,.35),POP);add(m,stinger('hit'),POP+.05,.35);m.fx(bark(.16),35.72)
m.fx(whoosh(.2,.4),37.6);m.fx(pop(.8),PLK);m.fx(squeak(.16),PLK+.05);m.fx(yuksel(.86,.24,300,1400),PLK+.02);m.fx(klik(1.0),SET);m.fx(ding(.55),SET);m.fx(cin(.3),SET)
m.fx(hum(2.1,.14),38.95);m.fx(simsek(1.9,.24),39.0);m.fx(sparkle(.2),39.1);m.fx(slide_down(.16,.7),41.05);m.fx(boing(.14,280,560,.25),41.76)
m.fx(yuksel(.35,.3),40.75);m.fx(bum(1.4,1.4),WAV);m.fx(whoosh(1.2,.8),WAV);m.fx(sparkle(.34),WAV+.7);m.fx(hum(1.2,.12),WAV+.2)
# küçülme
for q in (43.2,43.75):m.fx(pop(.8),q);m.fx(slide_down(.2,.25),q)
for i,q in enumerate((45.3,46.05,46.8)):m.fx(pof(.7),q);m.fx(slide_down(.24,.3+.05*i),q);m.fx(pop(.6),q+.12)
for q in (47.95,48.55):m.fx(pof(.9),q);m.fx(slide_down(.28,.45),q)
m.fx(bum(.7,1),49.42);m.fx(isin(.6,500,900,.24),51.0);m.fx(slide_down(.2,.5),51.05);m.fx(pop(.9),51.6);m.fx(ding(.3),51.62);m.fx(bum(.8,1),52.27);m.fx(whoosh(.7,.8),52.3)
# minik dünya, dev Mırmır
m.fx(boing(.14,400,800,.25),53.0);m.fx(sparkle(.1),53.1)
for i in range(3):m.fx(bum(.9+.2*i,.8),55.75+i*.28);m.fx(tasdus(.2),55.8+i*.28)
t=_t(6.6);m.fx(((noise(6.6,60,420)*.8+.5*np.sin(2*np.pi*52*t))*(.5+.5*np.sin(2*np.pi*23*t))*(.55+.45*np.sin(2*np.pi*.75*t))*np.minimum(1,np.minimum(t*2,(6.6-t)*3)))*.34,56.3)
add(m,stinger('hit'),58.26,.4);m.fx(gasp(.2),60.98);m.fx(kalp(.7),62.6);m.fx(kalp(.8),62.95)
m.fx(yuksel(.75,.3,70,260),63.05);m.fx(whoosh(.25,1.0),63.62);m.fx(bum(1.6,1.5),63.86);m.fx(pop(.6),64.2);m.fx(ding(.36),64.26);add(m,stinger('drumroll'),64.3,.22)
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
for a,b in [(0,1),(1,8),(8,14),(14,20.5),(20.5,25),(25,31),(31,38.9),(38.9,45),(45,53),(53,63),(63,66.4)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
