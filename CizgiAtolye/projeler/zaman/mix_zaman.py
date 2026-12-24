from sfx import *
from sfx import _t
from score import cue,stinger,add
import numpy as np,wave,json,sys
J=json.load(open('data.json'));D=J['D'];L=J['L'];N=int(D*SR)
s=lambda n:L[n-1]['s'];e=lambda n:L[n-1]['e'];wd=lambda n,i:L[n-1]['w'][i][0]
F=np.zeros(N+SR*8);U=np.zeros((N+SR*8,2))
def fx(x,t):
    if t<0:return
    i=int(t*SR);F[i:i+len(x)]+=x
def pop(v):t=_t(.12);return np.sin(2*np.pi*np.cumsum(420+2600*t)/SR)*np.exp(-t*30)*v
def pof(v):t=_t(.6);return (noise(.6,120,1500)*np.exp(-t*8)+.9*np.sin(2*np.pi*np.cumsum(100-70*t)/SR)*np.exp(-t*8))*v
def sonme(v):t=_t(.75);return (np.sin(2*np.pi*np.cumsum(620*np.exp(-t*4.2)+45)/SR)*np.exp(-t*3)+.4*noise(.75,200,2500)*np.exp(-t*9))*v
def yanma(v):t=_t(.5);return np.sin(2*np.pi*np.cumsum(300+900*t)/SR)*np.exp(-t*6)*v
def roket(d,v):t=_t(d);return noise(d,60,900)*(.8+.2*np.sin(2*np.pi*11*t))*np.minimum(1,np.minimum(t*5,(d-t)*2.5))*v
def tin(f,v,d=.6):t=_t(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*8)*v
def tik(v,f=1):t=_t(.22);return (np.sin(2*np.pi*190*f*t)*np.exp(-t*30)+.7*noise(.22,300,2600)*np.exp(-t*60)+.5*np.sin(2*np.pi*520*f*t)*np.exp(-t*45))*v
def esne(d,v):t=_t(d);f=150+90*np.sin(np.pi*t/d)-50*t/d;ph=np.cumsum(f)/SR;return (sum(np.sin(2*np.pi*k*ph)*g for k,g in [(1,.8),(2,1),(3,.7),(4,.4)])*.4+.4*noise(d,200,1800))*np.sin(np.pi*np.minimum(1,t/d))**.6*v
def ruzgar(d,v):t=_t(d);return noise(d,300,2200)*(.6+.4*np.sin(2*np.pi*.9*t))*np.minimum(1,np.minimum(t*2,(d-t)*2))*v
def gicir(d,v):t=_t(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(90+40*np.sin(2*np.pi*1.3*t)+22*np.sin(2*np.pi*17*t))/SR))*noise(d,200,3000)*np.minimum(1,np.minimum(t*4,(d-t)*4))*v+roket(d,v*.4)
def kirik(v):t=_t(.4);return noise(.4,900,9000)*np.exp(-t*14)*v+np.pad(tin(700,v*.5,.3),(0,_t(.4).size-_t(.3).size))
def fabrika(d,v):
    t=_t(d);x=.35*noise(d,60,260)
    for k in np.arange(0,d-.2,.5):i=int(k*SR);y=tik(.5,.6 if int(k*2)%2 else .8);x[i:i+len(y)]+=y[:len(x)-i]
    return x*np.minimum(1,np.minimum(t*2,(d-t)*2))*v
def kikir(v):# kalbin gülüşü
    x=np.zeros(int(1.5*SR))
    for i in range(6):y=tin(900+140*(i%3)+60*i,.5,.16);j=int(i*.17*SR);x[j:j+len(y)]+=y
    return x*v
def boot(v):t=_t(.5);return np.sin(2*np.pi*np.cumsum(70*np.exp(-t*3)+30)/SR)*np.exp(-t*7)*v
O=json.load(open('olay.json'));globals().update({k:v for k,v in O.items()})
# ---- müzik: (ruh, a, b, bpm, ton, güç)
M=[('sneaky',.4,s(4)-.2,104,57,.85),('happy',s(4)-.1,s(7)-.2,120,60,.75),('tense',s(7)-.1,ZGL-.1,96,55,.8),('march',ZGL,s(14)-.2,116,53,.95),('tense',s(14)-.1,s(18)-.2,100,55,.85),('march',s(18)-.1,s(19)-.2,136,62,1.2),('sneaky',s(19)-.1,tA-.1,116,60,.9),
('happy',tA+.1,s(24)-.2,118,60,.85),('sneaky',s(24)-.1,s(26)-.2,96,57,.8),('happy',s(26)-.1,EMI-.1,132,62,.9),('march',EMI,tS-.1,160,62,1.25),
('sneaky',tS+.3,s(33)+1.6,92,59,.8),('tense',s(33)+1.7,tV-.1,140,57,1),('happy',tV+.4,s(39)-.1,104,62,.85),('sneaky',s(39),YAK-.1,100,57,.8),('march',YAK,tZ-.1,164,57,1.3),
('tense',tZ+.1,s(50)-.7,104,53,.95),('march',PAT,s(52)-.2,140,55,1.1),('sneaky',s(52)-.1,DEV-.4,112,60,.85),('march',DEV,TIK+.3,152,62,1.35),('happy',TIK+.4,s(61)-.2,96,62,.85),('sleepy',s(61)-.1,s(63)-1,76,60,.85),
('march',tG,s(66)-.4,138,62,.95),('sneaky',s(66)-.3,s(69)-.2,112,57,.85),('happy',s(69)-.1,s(71)-.2,132,62,.95),('sneaky',s(71)-.1,GEL-.1,100,57,.8),('tense',GEL,GID-.1,144,55,1.1),('happy',GID,s(76)-1,150,60,1.1),('tense',s(76)-.9,s(80)-.2,108,55,.9),('march',s(80)-.1,s(84)-.2,150,57,1.2),('march',s(84)-.1,s(86)-.1,162,62,1.35),('sneaky',s(86),tT3-.2,96,57,.8),
('tense',tN+.2,s(92)-.2,100,57,.9),('sneaky',s(92)-.1,HAP-.1,88,55,.9),('march',HAP+.2,tC-.1,156,57,1.1),('march',tC,s(98)-.3,144,62,1.15),('tense',s(98)-.2,DIR-.1,160,57,1.2),('march',DIR,tB-.1,166,64,1.35),
('sneaky',tB+.2,s(106)-.2,90,57,.75),('tense',s(106)-.1,s(109)-.2,88,55,.8),('sneaky',s(109)-.1,s(115)-.2,108,59,.8),('sleepy',s(115)-.1,s(118)-.2,74,57,.85),('happy',s(118)-.1,s(121)-.2,92,62,.85),('tense',s(121)-.1,s(126)-.2,100,55,.85),('march',s(126)-.1,tKu-.1,140,57,1),
('march',tKu,tDi-.1,120,57,1.1),('march',tDi,tTe-.1,158,60,1.15),('tense',tTe,VRS-.1,108,53,.95),('march',VRS,DUR-.02,164,57,1.3),('tense',GER,KUV-.1,150,55,1.1),('sneaky',KUV+.2,s(142)-.3,118,62,.9),('tense',s(142)-.2,CIK-.1,92,53,.95),('sleepy',CIK+.2,s(151)-.2,70,57,.95),('march',s(151)-.1,s(152)+.2,160,57,1.15),('happy',s(152)+.3,s(155)-.2,136,62,1),
('tense',s(155)-.1,DV2-.05,132,55,1.1),('march',DV2,s(158)+.3,166,62,1.45),('happy',s(158)+.4,s(159)-.2,120,60,.8),('tense',s(159)-.1,SMT-.02,168,57,1.25),('march',OTR+.1,tF-.1,150,64,1.25),
('happy',tF+.2,s(167)-.2,132,62,1.1),('sleepy',s(167)-.1,s(170)-.1,70,57,.9),('happy',s(170),PST-.1,100,60,.8),('happy',PST,s(177)-.1,136,62,1.1),('sneaky',s(177),DON-.1,96,57,.8),('tense',DON+.5,D-.4,110,55,1)]
for mood,a,b,bpm,key,g in M:
    b=max(b,a+1.2);x=np.asarray(cue(mood,a,b,bpm,key),float)
    if x.ndim==1:x=np.repeat(x[:,None],2,1)
    n=int((b-a+.35)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.35*SR));x[-f:]*=np.linspace(1,0,f)[:,None];i=int(a*SR);U[i:i+len(x)]+=x[:max(0,len(U)-i)]
def st(kind,t,g):
    x=np.asarray(stinger(kind),float);x=x.mean(1) if x.ndim>1 else x;fx(x/(np.abs(x).max()+1e-9)*g,t)
# ---- efektler
def boom(v):t=_t(1.5);return (np.sin(2*np.pi*np.cumsum(95*np.exp(-t*2.4)+30)/SR)*np.exp(-t*2.6)*1.2+noise(1.5,60,3800)*np.exp(-t*3.6)*.9)*v
def zap(d,v):t=_t(d);return np.sign(np.sin(2*np.pi*np.cumsum(90+60*np.sin(2*np.pi*23*t))/SR))*noise(d,500,7000)*(.5+.5*(np.sin(2*np.pi*31*t)>0))*np.minimum(1,np.minimum(t*30,(d-t)*8))*v
def don(v):# zaman donması: ters çan + buz
    x=tin(2093,.5,1.3)+tin(1568,.4,1.3);return (x+np.pad(noise(.5,3000,9000)*np.exp(-_t(.5)*7),(0,len(x)-len(_t(.5))))*.7)*v
def geri(d,v):# kaset geri sarma
    t=_t(d);return np.sin(2*np.pi*np.cumsum(700+500*np.sin(2*np.pi*9*t)+900*t)/SR)*noise(d,600,6000)*np.minimum(1,np.minimum(t*20,(d-t)*8))*v
def kukre(d,v):t=_t(d);f=120+70*np.sin(np.pi*t/d);ph=np.cumsum(f)/SR;return np.tanh(2.6*(sum(np.sin(2*np.pi*k*ph)*g for k,g in [(1,1),(2,.8),(3,.6)])*(.7+.3*np.sin(2*np.pi*27*t))+.6*noise(d,100,1400)))*np.sin(np.pi*np.minimum(1,t/d))**.5*v
def alarm(d,v):t=_t(d);return np.sin(2*np.pi*np.cumsum(620+260*np.sign(np.sin(2*np.pi*2*t)))/SR)*np.minimum(1,np.minimum(t*20,(d-t)*10))*v
def bip(f,v,d=.09):t=_t(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*18)*v
def clank(v):return tin(310,v,.5)+np.pad(noise(.2,800,6000)*np.exp(-_t(.2)*25)*v*.7,(0,len(_t(.5))-len(_t(.2))))
fx(don(.4),.1);fx(gasp(.25),.35);fx(tin(1500,.2),s(1)+.5);fx(squeak(.2),s(4)-.1);fx(whoosh(.6,.8),ZGL-.1);fx(roket(1.1,.7),ZGL);fx(boom(.6),ZGL+.62);st('hit',ZGL+.65,.35)
fx(clank(.4),s(11));fx(sparkle(.35),s(13)-.1);st('sadtrombone',e(12)+.0,.1);fx(roket(1.3,.8),e(17)+.1);fx(whoosh(.6,.9),e(17)+.2);fx(tada(.25),e(18)-.05);fx(boing(.25),e(18));fx(pop(.6),CAL);fx(sparkle(.2),CAL+.05);fx(slide_up(.2,.4),CAL-.4)
for b in (tA,tB,tKu,tF):fx(whoosh(.4,.5),b-.26);fx(tik(.6),b)
fx(yanma(.35),s(21)+.85);fx(ruzgar(3,.14),s(21)+.9);fx(tik(.4),s(24)+.9);fx(bip(880,.2),s(24)+1.3);fx(step_patter(.3,4,.08),SIK-.6);fx(slide_up(.2,.3),SIK-.3);fx(thud(1),SIK);fx(squeak(.4),SIK+.05);fx(squeak(.25),s(28)+.45);fx(squeak(.25),s(28)+1.1)
for a,b,c in ((EMI,tT,tS),(tT2-.75,tT2,tG),(tT3-.75,tT3,tN)):fx(ruzgar(b-a+.4,.8),a);fx(slide_up(.3,b-a),a);fx(whoosh(.7,.7),b-.3);fx(ruzgar(c-b,.55),b);fx(sparkle(.35),b+.1);fx(slide_down(.3,.8),c-.45)
for i in range(4):fx(thud(.55),tV+.43+i*.05);fx(thud(.55),tG+.4+i*.05);fx(thud(.55),tN+.38+i*.05)
fx(pof(.5),tS+.05);fx(roket(2.4,.22),s(32)+.4);fx(gasp(.35),O['tV']-2.6);fx(kukre(.8,.4),wd(33,8)-.2);st('hit',wd(33,8)-.1,.3);fx(slide_down(.35,.8),tV-.35);fx(squeak(.2),s(35)-.4);fx(sparkle(.3),s(36)-.8);fx(sparkle(.35),s(38)+.2)
fx(kukre(1.5,1.3),YAK+.05)
for i in range(11):
    a=tK+.1+i*.6
    if a<KUY-.3:fx(boot(.8),a);fx(step_patter(.16,5,.1),a)
fx(whoosh(.8,.6),KUY-.4);fx(boom(1),KUY);fx(clank(.9),KUY);fx(zap(1.6,.4),s(44)+.4);fx(slide_up(.3,.4),KOP);fx(clank(1),KOP+.42);fx(boom(.5),KOP+.42);fx(step_patter(.4,14,.09),GEC+.1);fx(kukre(.9,.6),GEC+.7)
fx(roket(1,.5),tZ);fx(roket(1.3,.6),PAT-1.2);fx(boom(1.5),PAT);fx(boom(.9),PAT+.35);fx(ruzgar(s(52)-PAT,.35),PAT+.4)
for i in range(6):fx(pof(.35),PAT+1+i*.9)
fx(gasp(.3),e(53)+.0);fx(yanma(.5),DEV-.3);fx(kukre(1.2,1),DEV+.05);fx(boom(.9),DEV+.05);fx(slide_up(.35,.6),DEV+.1);fx(thud(1),s(56)-.05);fx(gicir(1.0,.5),KAL-1.1);fx(roket(1.4,.9),FLE);fx(slide_up(.3,1),FLE);fx(whoosh(.9,.7),ATS);fx(boom(1.2),TIK);fx(pop(.8),TIK);st('fanfare',TIK+.25,.3)
fx(squeak(.2),s(59)-.4);fx(sparkle(.4),AKR+.05);fx(slide_down(.15,.8),s(60)+.6)
fx(squeak(.5),tG+.44);fx(pof(.9),tG+.42);fx(ruzgar(s(66)-tG,.2),tG);fx(pop(.5),tG+1.0);fx(step_patter(.3,12,.1),s(66)-.5);fx(thud(.7),e(66)+.3);fx(tada(.2),s(69)+.1);fx(zip_(.35),s(70)+.15);fx(step_patter(.35,10,.08),e(71)+.1)
fx(boom(1),GEL+.35);fx(noise(1.2,300,5000)*np.exp(-_t(1.2)*3)*.8,GEL+.3);fx(kukre(1.1,.6),GEL+.4);fx(gicir(1.8,.7),s(73));fx(kirik(.6),GEL+1.1)
for i in range(7):fx(kikir(.3),GID+.15+i*.62) if GID+.15+i*.62<DUS+.3 else None
fx(slide_down(.3,.6),DUS);fx(tin(1200,.5),DUS+.6);fx(roket(1.2,.6),DUS+1.2);fx(zip_(.4),BLK_-.1);fx(pop(.6),BLK_)
for q in range(8):fx(thud(.25),BLK_+.15+q*.2)
for i,(a,b) in enumerate(TP):fx(boom(.55),a-.42);fx(whoosh(.4,.4),a-.4);fx(clank(1.1),a);fx(boom(1.1),b);fx(kirik(.6),b+.05)
fx(whoosh(.6,.7),SAL);fx(slide_up(.3,.5),SAL);fx(tin(1568,.5),KAP);fx(pop(.6),KAP);fx(whoosh(.5,.7),KAP+.2);fx(thud(.7),SAL+(KAP-SAL)/.34*.87);st('hit',e(86)-.1,.2)
fx(roket(2.5,.14),tN+.4);[fx(bip(500+(i*137)%600,.13),s(92)-.2+i*.22) for i in range(16)];fx(gasp(.5),HAP-.45);fx(pof(1.2),HAP);fx(noise(.3,900,8000)*np.exp(-_t(.3)*12),HAP);fx(alarm(ARB-HAP-.35,.3),HAP+.4)
fx(roket(1.2,.9),ARB);fx(whoosh(.6,.8),ARB+.1);fx(boing(.3),ARB+.9);fx(roket(DIR-tC,.28),tC)
for i in range(5):fx(whoosh(.25,.4),tC+1+i*1.9)
fx(slide_up(.35,.6),TER);fx(whoosh(.6,.6),TER);fx(gasp(.3),TER+.3);fx(slide_down(.3,.5),s(99)-.35);fx(tik(1.2),TEK);fx(boing(.4),TEK+.05);fx(kirik(.6),TEK+.05);fx(slide_down(.3,1.2),TEK+.3);fx(alarm(1.4,.2),e(99)+.2);fx(squeak(.7),DIR-.12);fx(whoosh(.9,.8),DIR);fx(roket(tB-DIR,.8),DIR);fx(bark(.3),DIR+.25);fx(bark(.3),e(101)+.1)
fx(tin(420,.3),s(103)-.1);st('sadtrombone',e(105)+.05,.18);fx(tin(330,.3,1),s(107)-.2);fx(pop(.35),s(111)+.25);fx(gasp(.3),s(114)-.3);st('hit',s(115)+.3,.2);fx(sparkle(.25),SAR+.1);fx(squeak(.2),SAR+.05);fx(step_patter(.12,8,.16),s(119)+.1);fx(gicir(.35,.3),CKI-.25);fx(pop(.6),CKI);fx(zap(.5,.3),e(122)+.35);fx(bip(300,.3,.2),e(122)+.4);fx(step_patter(.4,12,.09),e(126)-.1)
fx(ruzgar(tDi-tKu,.5),tKu);[fx(tin(196,.7,2),tKu+.4+i*1.5) for i in range(3)]
[ (fx(tik(.8),tDi+i*.31),fx(boing(.16,300,520,.25),tDi+.2+i*.62)) for i in range(int((tTe-tDi)/.62))]
[fx(tik(.25),tTe+i*1.0) for i in range(int(VUR-tTe)) if not DUR<tTe+i<GER]
st('hit',tTe+.1,.4);fx(whoosh(.7,.5),VRS);fx(zap(DUR-VRS,.9),VRS);fx(boom(.7),VRS);fx(don(1),DUR);fx(ruzgar(GER-DUR,.12),DUR);fx(geri(1.05,.9),GER-.05);fx(zap(2.2,.5),s(134)-.3);fx(step_patter(.4,22,.1),s(134)-.3);fx(yanma(.5),KUV-.4);fx(sparkle(.5),KUV);fx(pof(1),KUV);fx(slide_down(.35,.6),KUV+.05);fx(gicir(.5,.25),s(139)-.1)
fx(alarm(.5,.16),s(142)-.3);fx(step_patter(.15,6,.16),CIK);st('hit',CIK+.45,.35);fx(boing(.3),KOS+.1);fx(zap(1.0,.4),SOK-1.0);fx(kirik(1),SOK);fx(boom(.7),SOK);fx(sparkle(.5),SOK+.1);fx(sonme(.8),SOK+.15);fx(pof(.8),SOK+.38);fx(slide_up(.3,.5),SOK+.4)
fx(kukre(1.2,1.1),DV2);fx(boom(1),DV2);fx(whoosh(.8,.5),VUR-.4);fx(zap(.55,1),VUR-.45);fx(roket(.5,.7),VUR-.45);fx(boom(2),VUR);fx(boom(1.2),VUR+.12);fx(kirik(1),VUR+.05)
for i in range(9):fx(clank(.35),VUR+.6+i*.11)
fx(squeak(.2),s(158)+.3)
[fx(tin(784,.55,.4),s(159)-.1+i*.5) for i in range(int((s(161)-s(159))/.5)) ]
for q in(TK1,TK2):fx(whoosh(.35,.5),q-.55);fx(clank(.9),q)
fx(boing(.8,200,600,.5),s(160)-.55);fx(squeak(.3),s(160)-.1)
for q in(s(161),wd(161,1),SMT):fx(tin(1047,.9,.8),q-.03)
fx(whoosh(.8,OTR-SMT+.1),SMT);fx(boing(.5),SMT+.05);fx(boom(1.1),OTR);fx(clank(.8),OTR);fx(sparkle(.6),OTR+.05);st('fanfare',OTR+.2,.4);[fx(tin(262,.9,2.2),OTR+.1+i*1.1) for i in range(3)]
fx(yanma(.6),COZ-.35);fx(whoosh(.6,.8),COZ);fx(sparkle(.5),COZ);fx(squeak(.2),COZ+.4);fx(ruzgar(DON-COZ,.05),COZ);fx(squeak(.3),PST+.2);fx(whoosh(.3,.9),PST+.1);fx(tada(.4),SUS);fx(pop(.6),SUS);fx(pop(.5),SUS+.2);fx(noise(.7,500,3500)*np.sin(np.pi*_t(.7)/.7)*.5,UFL);fx(tada(.3),UFL+.5)
fx(yanma(.4),PAR);fx(sparkle(.4),PAR+.1);fx(tin(300,.3,1.2),s(179)-.3);fx(pop(.4),s(180)-.3);[fx(tik(.6),DON-1.6+i*.4) for i in range(4)];fx(don(1),DON);fx(boom(.8),DON);fx(gasp(.35),DON+.4);st('hit',e(181)+.02,.45)
# ---- yeni etkilesimlerin sesleri
fx(step_patter(.35,12,.08),s(34)+.2);fx(pop(.45),ALN);fx(tin(1320,.3),ALN+.03);fx(boing(.22),NKY+.05);fx(squeak(.2),NKY+.5)
fx(zip_(.3),HRT-.1);[fx(tik(.18),HRT+.55+i*.2) for i in range(8)];fx(tin(1568,.3),HRT+2.1)
fx(pop(.7),YKL);fx(tin(1760,.45),YKL+.02)
[fx(pop(.16),s(86)-.05+i*.095) for i in range(16)]
[fx(boing(.2+.05*(i%2),220,420,.22),KOS+.7+i*.42) for i in range(int((SOK-KOS-.8)/.42))]
fx(pop(.45),AK1);fx(roket(TK1-AK1-.1,.35),AK1+.05);fx(pop(.45),AK2);fx(whoosh(.45,.35),AK3)
[fx(squeak(.12),PST+.15+i*.28) for i in range(4)];fx(thud(.5),PST+1.25)
fx(boing(.3),e(164)-.1)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x
v=rd('voice.wav')[:N];v=np.pad(v,(0,N-len(v)));F=F[:N];U=U[:N]
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);ref=db(v[np.abs(v)>.01])
F*=10**((ref-2-db(F[np.abs(F)>.01]))/20);U*=10**((ref-2-db(U[np.abs(U[:,0])>.004]))/20)
g=np.ones(N)
for l in L:
    a=max(0,int((l['s']-.18)*SR));b=min(N,int((l['e']+.3)*SR));w=np.ones(b-a);k=int(.18*SR);w[:k]=np.linspace(0,1,k);k=int(.3*SR);w[-k:]=np.linspace(1,0,k);g[a:b]=np.minimum(g[a:b],1-.58*w)
F=np.tanh(F*1.1)
# konusma onceligi: her 20 ms'de 300-4000 Hz bandinda ses, efekt+muzikten en az 9/12 dB ustte kalir
from scipy.signal import butter,sosfiltfilt
from scipy.ndimage import maximum_filter1d,minimum_filter1d,gaussian_filter1d
so=butter(3,[300,4000],'band',fs=SR,output='sos');h=int(SR*.02);nf=N//h+1
def ev(x):
    y=sosfiltfilt(so,x)**2;y=np.pad(y,(0,nf*h-len(y)));return np.sqrt(y.reshape(nf,h).mean(1))+1e-7
eV=maximum_filter1d(gaussian_filter1d(ev(v),3),9);act=np.zeros(nf)
for l in L:act[int(l['s']*50)-4:int(l['e']*50)+3]=1
eV=np.where(act>0,np.maximum(eV,.035),9)
def duck(x,db_,fl):
    e=maximum_filter1d(ev(x),5);k=np.clip(eV*10**(-db_/20)/e,fl,1);k=minimum_filter1d(k,7);k=gaussian_filter1d(k,3.2);return np.interp(np.arange(N),np.arange(nf)*h+h/2,k)
gF=duck(F,10,.13);U1=U*g[:,None];gU=duck(U1.mean(1),14,.12);F=F*gF;g=g*gU
o=np.tanh((v[:,None]+F[:,None]+U*g[:,None])*.95)
B=[(0,ZGL),(ZGL,tA),(tA,tT),(tT,tV),(tV,tZ),(tZ,tT2),(tT2,s(72)),(s(72),tT3),(tT3,tC),(tC,tB),(tB,tKu),(tKu,VRS),(VRS,s(142)),(s(142),VUR),(VUR,tF),(tF,D)]
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
