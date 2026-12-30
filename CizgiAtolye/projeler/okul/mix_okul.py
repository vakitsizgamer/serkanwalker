# Tahtadaki Canavar: ses kurgusu (konuşma hızlandırılmadı; müzik/efekt sentez)
from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np,wave,json
J=json.load(open('data.json'));D=J['D']
def pop(v): t=_t(.12);return np.sin(2*np.pi*np.cumsum(420+2600*t)/SR)*np.exp(-t*30)*v
def klik(v): t=_t(.12);return (noise(.12,900,5200)*np.exp(-t*60)+.8*np.sin(2*np.pi*210*t)*np.exp(-t*38))*v
def pof(v): t=_t(.6);return (noise(.6,120,1500)*np.exp(-t*8)+.9*np.sin(2*np.pi*np.cumsum(100-70*t)/SR)*np.exp(-t*8))*v
def ding(v): t=_t(1.5);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in [(1568,1,3),(3136,.45,5),(4704,.2,8),(2093,.3,4)])*v
def citir(v): t=_t(.13);return noise(.13,1200,7000)*np.exp(-t*30)*v
def fokur(v):t=_t(.16);return np.sin(2*np.pi*np.cumsum(170+520*t/.16)/SR)*np.sin(np.pi*t/.16)*v
def lop(v):t=_t(.4);return (np.sin(2*np.pi*np.cumsum(260*np.exp(-t*9)+60)/SR)+.4*noise(.4,200,1800))*np.exp(-t*9)*v
def bum(v,d=.9):t=_t(d);return (1.5*np.sin(2*np.pi*np.cumsum(95*np.exp(-t*7)+34)/SR)*np.exp(-t*4)+.8*noise(d,60,1400)*np.exp(-t*7)+.4*noise(d,1500,7000)*np.exp(-t*20))*v
def cin(v):t=_t(1.3);return sum(np.sin(2*np.pi*f*t)*g for f,g in ((880,.6),(1320,.5),(2210,.35),(3170,.2)))*np.exp(-t*4)*v
def hum(d,v):t=_t(d);return (np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*165.5*t))*(.8+.2*np.sin(2*np.pi*5*t))*np.minimum(1,np.minimum(t*6,(d-t)*6))*v
def yuksel(d,v,a=120,b=900):t=_t(d);return (np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/SR)+.4*noise(d,800,5000))*(t/d)**1.5*v
def hik(v):t=_t(.2);return np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.07,.2],[380,980,700]))/SR)*np.minimum(1,np.minimum(t*90,(.2-t)*18))*v
def sak(v):t=_t(.25);return (noise(.25,1500,9000)*np.exp(-t*70)+.8*np.sin(2*np.pi*1150*t)*np.exp(-t*55))*v
def agiz(f0,f1,d,v,a=(700,1150)):
    """tebeşir canavarın sesi: burun-ağız arası sevimli hırıltı"""
    t=_t(d);p=2*np.pi*np.cumsum(np.linspace(f0,f1,len(t))*(1+.02*np.sin(2*np.pi*11*t)))/SR;x=np.zeros(len(t));f=np.linspace(f0,f1,len(t))
    for k in range(1,16):x+=np.sin(k*p)/k**.6*(np.exp(-((k*f-a[0])/220)**2)+.7*np.exp(-((k*f-a[1])/260)**2)+.12)
    return x*np.minimum(1,np.minimum(t*45,(d-t)*16))*v*.5
def ham(v):
    x=np.zeros(int(1.1*SR));k=agiz(250,150,.24,1.0);x[:len(k)]+=k
    for i,q in enumerate((.2,.36,.52,.68,.84)):
        c=citir(.9)+0;j=int(q*SR);x[j:j+len(c)]+=c*(1-.12*i);l=lop(.35);x[j:j+len(l)][:len(x)-j]+=l[:len(x)-j]*(1-.15*i)
    c=klik(1.2);x[int(.2*SR):int(.2*SR)+len(c)]+=c
    return x*v
def kikir(v,n=5,f=420):
    x=np.zeros(int((n*.1+.15)*SR))
    for i in range(n):
        k=agiz(f*(1+.05*(i%2)),f*.86,.075,1.0,(520,2100));j=int(i*.1*SR);x[j:j+len(k)]+=k*(1-.08*i)
    return x*v
def hup(v,d=.34):t=_t(d);return (noise(d,500,5200)*(.4+.6*(np.sin(2*np.pi*38*t)>0))*(t/d)+.5*np.sin(2*np.pi*np.cumsum(np.linspace(260,1500,len(t)))/SR)*(t/d)**2)*np.minimum(1,(d-t)*40)*v
def cizik(d,v,f=(2200,6500)):t=_t(d);return noise(d,*f)*(.45+.55*np.abs(np.sin(2*np.pi*3.1*t+.4)))*np.minimum(1,np.minimum(t*60,(d-t)*40))*v
def silsil(v,d=.13):t=_t(d);return noise(d,350,2600)*np.sin(np.pi*t/d)*v
def perde(v,d=.85):
    t=_t(d);x=noise(d,900,6000)*np.sin(np.pi*t/d)**.6*.6
    for i in range(int((d-.1)/.06)):
        c=klik(.55);j=int((.04+i*.06)*SR);c=c[:len(x)-j];x[j:j+len(c)]+=c*(.5+.5*(i%2))
    return x*v
def gicir(v,d=.4):t=_t(d);f=np.interp(t,[0,.15,.3,d],[310,520,430,640]);return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.3+.4*noise(d,900,3000))*np.sin(np.pi*t/d)*(.6+.4*np.sin(2*np.pi*31*t))*v
def adim(v):t=_t(.22);return (np.sin(2*np.pi*np.cumsum(130*np.exp(-t*18)+48)/SR)*np.exp(-t*20)+.25*noise(.22,200,1500)*np.exp(-t*45))*v
def sayfa(v,d=.22):t=_t(d);return noise(d,1800,8500)*(.5+.5*np.sin(2*np.pi*27*t))*np.sin(np.pi*t/d)*v
m=Mix(D);mu=Mix(D)
for mood,a,b,bpm,key,g in [('march',0,1.1,168,60,.3),('sneaky',1.2,5.6,118,57,.44),('march',5.7,7.3,160,60,.42),('happy',7.36,10.0,138,62,.42),('sneaky',10.4,11.7,118,57,.42),('tense',11.78,13.8,148,55,.42),('sneaky',13.98,18.6,112,55,.42),('sneaky',18.7,20.9,126,58,.46),('happy',21.66,26.5,132,60,.46),('sleepy',26.6,29.9,104,65,.6),('happy',30.02,34.05,132,62,.46),('march',34.1,37.6,168,60,.3)]:
    add(mu,cue(mood,a,b,bpm,key),a,g)
# çekişme, HAM
for q in (.0,.17,.33):m.fx(squeak(.12),q)
m.fx(slide_up(.12,.3),.05);m.fx(pop(.8),.46);m.fx(zip_(.2,.3),.5);m.fx(ham(1.0),.84);m.fx(gasp(.18),.5)
m.fx(sayfa(.2),1.75);m.fx(tick(.3),2.14);m.fx(ding(.10),2.2);m.fx(kikir(.3,3,440),2.98)
# parmak ucunda, kol uzanır, ikinci HAM
for i in range(5):m.fx(klik(.28),3.3+i*.2)
m.fx(slide_down(.10,.9),4.3);m.fx(tick(.3),5.1);m.fx(tick(.3),5.32);m.fx(pop(.8),5.52);m.fx(sayfa(.4),5.55);m.fx(zip_(.22,.3),5.72);m.fx(ham(1.05),6.08);m.fx(gasp(.16),5.9)
# Bıdık ve silgi
m.fx(slide_up(.10,.4),7.36);m.fx(whoosh(.12,.4),7.4);m.fx(hum(2.0,.03),7.4)
for i in range(6):m.fx(silsil(.55),9.58+i*.075)
m.fx(kikir(.55,4,470),9.6);m.fx(hup(.8,.3),9.96);m.fx(ham(.95),10.26);m.fx(pop(.5),10.05);m.fx(hik(.5),11.3);m.fx(pof(.45),11.3);m.fx(sparkle(.10),11.42)
# öğretmen geliyor
for q in (11.84,12.18,12.52):m.fx(adim(1.5),q)
m.fx(gasp(.16),12.55);m.fx(perde(.75),12.94);m.fx(bark(.14),12.9);m.fx(step_patter(.12,7,.1),12.96);m.fx(pof(.6),13.66);m.fx(squeak(.1),13.7);m.fx(meow(.07,.3),13.72)
# kapı
m.fx(klik(.9),13.96);m.fx(gicir(.35),13.98)
for i in range(4):m.fx(adim(.8),14.15+i*.24)
m.fx(sparkle(.10),14.62);m.fx(gasp(.10),15.5)
# şüphe, elma
m.fx(slide_up(.08,.25),17.5);m.fx(kikir(.22,3,460),17.85);m.fx(perde(.25,.3),18.66);m.fx(slide_down(.09,.45),18.75);m.fx(pop(.8),19.18);m.fx(zip_(.2,.24),19.2);m.fx(ham(.9)[:int(.5*SR)]*np.linspace(1,0,int(.5*SR))**.4,19.46)
for q in (19.95,20.2,20.45,20.7):m.fx(squeak(.05),q)
# arkasını döner
m.fx(perde(.8,.36),21.08);m.fx(ding(.16),21.32);m.fx(gasp(.12),21.3);add(m,stinger('drumroll'),20.98,.18)
m.fx(tada(.26),21.66);m.fx(sparkle(.2),21.74);m.fx(boing(.14,260,560,.3),21.64);m.fx(kikir(.4,5,470),21.8)
m.fx(whoosh(.2,.25),22.76);m.fx(sak(1.3),22.95);m.fx(pof(.7),22.95);m.fx(sparkle(.18),23.0);m.fx(kikir(.3,4,470),23.5)
for q in (24.72,24.78,24.84):m.fx(pop(.35),q)
m.fx(kikir(.25,3,450),25.95)
# hatıra
m.fx(sparkle(.24),26.56);m.fx(cizik(.88,.16),26.64);m.fx(tada(.18),27.56);m.fx(pof(.7),27.56);m.fx(sparkle(.22),27.6);m.fx(kikir(.35,4,520),27.8)
m.fx(slide_down(.08,.35),28.28);m.fx(pop(.7),28.66);m.fx(sayfa(.3),28.7);m.fx(ham(.95),29.02)
# aferin, birlikte ödev
m.fx(tada(.3),30.92);m.fx(sparkle(.2),31.0);m.fx(boing(.10,280,520,.3),31.12)
for a,d in ((32.0,.36),(32.42,.2),(32.66,.34),(33.06,.2),(33.32,.4)):m.fx(cizik(d,.14),a)
for i in range(9):m.fx(cizik(.12,.05,(1500,4200)),32.1+i*.2)
m.fx(ding(.24),33.73)
# yine yedi
m.fx(sparkle(.18),34.2);m.fx(boing(.10,300,560,.3),34.18);m.fx(slide_down(.10,.35),34.6);m.fx(pop(.8),35.0);m.fx(zip_(.2,.28),35.06);m.fx(ham(1.05),35.36);m.fx(gasp(.18),35.1);m.fx(kikir(.3,4,470),36.38)
m.fx(sayfa(.3),36.9);m.fx(pop(.6),36.98);m.fx(pop(.8),37.18);m.fx(squeak(.12),37.25);m.fx(squeak(.12),37.43)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).astype(float)/32768;return (x if x.shape[1]==2 else np.repeat(x,2,1)),w.getframerate()
v,sv=rd('voice.wav');st=lambda x:np.repeat(np.asarray(x,float).reshape(-1,1),2,1)
f=st(m.fxb+m.mus);u=st(mu.mus)
ref=20*np.log10(np.sqrt(np.mean(v[np.abs(v[:,0])>.01]**2)))  # konuşma düzeyi
# çok hareketli bölümde bile konuşma önde
lv=lambda x,q:x*10**((ref+q-20*np.log10(np.sqrt(np.mean(x[np.abs(x[:,0])>.004]**2))+1e-9))/20)
f=lv(f,-5);u=lv(u,0.5)
n=int(D*sv);pad=lambda x:np.pad(x[:n],((0,max(0,n-len(x))),(0,0)))
v,f,u=map(pad,(v,f,u));T=np.arange(n)/sv;g=np.ones(n)
for l in J['L']:g=np.minimum(g,1-.62*np.clip(np.minimum((T-l['s']+.15)/.15,(l['e']+.25-T)/.25),0,1))
o=v*1.0+f*(.55+.45*g)[:,None]*.9+u*g[:,None]*.9;o=np.tanh(o*.95)
r=lambda x,a,b:20*np.log10(np.sqrt(np.mean(x[int(a*sv):int(b*sv)]**2))+1e-9)
for a,b in [(0,1.1),(1.1,3.2),(3.2,5.7),(5.7,7.3),(7.3,10.3),(10.3,11.7),(11.7,13.9),(13.9,18.6),(18.6,20.9),(20.9,24.1),(24.1,26.5),(26.5,30),(30,34),(34,37.6)]:print(a,b,'ses %.1f fx %.1f müzik %.1f toplam %.1f'%(r(v,a,b),r(f*(.55+.45*g)[:,None],a,b),r(u*g[:,None],a,b),r(o,a,b)))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sv);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
