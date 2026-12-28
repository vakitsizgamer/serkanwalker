from sfx import *
from sfx import _t
from muzik import cue,stinger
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
O=json.load(open('olay.json'));globals().update(O)
M=[('happy',0,HA0-.1,120,62,.75),('tense',HA0,s(6)-.2,96,53,.85),('gizem',s(6)-.1,VAK-.1,84,57,.95),('epik',VAK,KAPH-.05,146,57,1.15),('gizem',KAPH+.5,t2-.1,72,57,.8),
('epik',t2,tB-.1,150,59,1.05),('happy',tB,s(17)-.3,140,64,1),('sneaky',s(17)-.2,s(20)-.2,92,58,.75),('happy',s(20)-.1,tM-.1,112,62,.8),('kesif',tM,s(24)-.2,92,62,1.2),('gizem',s(24)-.1,t3-.1,76,57,.95),
('sneaky',t3,s(31)-.2,92,57,.8),('happy',s(31)-.1,s(38)-.2,112,60,.75),('sneaky',s(38)-.1,s(39)-.2,120,62,.85),('gizem',s(39)-.1,s(43)-.2,80,55,.95),('happy',s(43)-.1,s(45)-.6,108,62,.75),
('gizem',s(45)-.5,s(49)-.2,84,53,1),('tense',s(49)-.1,s(53)-.2,92,53,.9),('epik',s(53)-.1,s(54)-.2,120,55,.85),('sneaky',s(54)-.1,s(55)-.1,132,57,.9),('march',s(55),KOS1,164,57,1.2),
('happy',KOS1+.1,s(62)-.2,108,62,.8),('sneaky',s(62)-.1,s(64)-.2,100,58,.75),('huzun',s(64)-.1,s(66)-.2,76,60,.95),('happy',s(66)-.1,tOR-.1,118,64,.8),('kesif',tOR,SKC-.1,108,60,1),('march',SKC,s(72)-.2,150,60,1),('sneaky',s(72)-.1,SKA-.1,88,55,.8),
('zafer',SKA,s(76)-.2,112,62,1),('happy',s(76)-.1,s(79)-.6,112,60,.8),('tense',s(79)-.5,t6-.1,84,53,.95),
('epik',t6,s(82)-.2,132,55,1.1),('sneaky',s(82)-.1,s(83)-.2,104,57,.8),('march',s(83)-.1,K1V-.05,158,58,1.1),('sneaky',K1V+.5,s(87)-.2,100,56,.8),('march',s(87)-.1,tKU-.1,152,57,1),('gizem',tKU,s(93)-.2,96,57,.9),('epik',s(93)-.1,s(94)-.2,128,57,.85),('sneaky',s(94)-.1,s(96)-.3,112,60,.85),
('sleepy',s(96)-.2,s(99)-.2,66,60,1),('sneaky',s(99)-.1,s(101)-.2,84,57,.75),('epik',s(101)-.1,tGA-.2,152,57,1.3),('zafer',tGA-.1,s(106)-.2,120,62,1.05),('huzun',s(106)-.1,t7-.2,72,58,1),
('gizem',t7,SLN-.1,80,52,1),('epik',SLN,tKO-.1,156,55,1.3),('tense',tKO,s(115)-.2,100,53,.95),('epik',s(115)-.1,DUZ-.05,148,56,1.2),('tense',DUZ+.6,YKL-.1,120,55,1),('zafer',YKL,t8-.1,120,60,.85),
('kesif',t8,s(121)-.2,104,62,1.1),('sneaky',s(121)-.1,KLK-.1,92,57,.85),('tense',KLK,s(126)-.5,100,50,1.1),('sneaky',s(126)-.4,s(129)-.2,96,57,.85),('epik',s(129)-.1,SAV-.05,144,54,1.35),
('huzun',SAV+.7,s(138)-.2,66,57,1.1),('epik',s(138)-.1,DUR-.05,96,52,.9),('gizem',DUR+.7,s(142)-.2,80,54,1.1),('epik',s(142)-.1,VKR-.02,160,57,1.4),('zafer',VKR+.6,s(145)-.2,126,62,1.15),('march',s(145)-.1,t9-.1,168,58,1.2),
('gizem',t9+.6,s(147)-.2,72,60,.85),('zafer',s(147)-.1,s(150)-.2,116,64,1.15),('happy',s(150)-.1,s(154)-.2,110,62,.8),('kesif',s(154)-.1,s(157)-.3,84,60,.95),('huzun',s(157)-.2,s(163)-.1,68,60,1.1),('happy',s(163),TSO-.2,100,62,.7),
('gizem',TSO,TSV-.1,84,57,.95),('kesif',TSV,GOA-.1,96,59,.9),('tense',GOA,t11-.1,84,52,1),('gizem',t11,s(175)-.1,72,55,1.05),('tense',s(175),s(179)-.2,76,51,1),('gizem',s(179)-.1,SLK-.1,66,53,1.1),('tense',SLK,GUM[0]-.1,108,53,.95),('tense',GUM[0],s(187)-.2,72,48,1.05),('sleepy',s(187)-.1,t12-.2,60,57,.9),
('happy',t12,s(192)-.2,116,65,.85),('sneaky',s(192)-.1,t13-.1,92,58,.8),('kesif',t13,s(198)-.4,100,64,1.25),('tense',HYK-.2,s(201)-.2,96,52,1.05),('gizem',s(201)-.1,KLKD-.1,72,50,1.05),('epik',KLKD,PNT-.05,138,53,1.35),('gizem',PNT,D-.2,64,52,1.2)]
for mood,a,b,bpm,key,g in M:
    b=max(b,a+1.2);x=np.asarray(cue(mood,a,b,bpm,key),float)
    if x.ndim==1:x=np.repeat(x[:,None],2,1)
    n=int((b-a+.35)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.35*SR));x[-f:]*=np.linspace(1,0,f)[:,None];i=int(a*SR);U[i:i+len(x)]+=x[:max(0,len(U)-i)]
def st(kind,t,g):
    x=np.asarray(stinger(kind),float);x=x.mean(1) if x.ndim>1 else x;fx(x/(np.abs(x).max()+1e-9)*g,t)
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

def inle(d,v,f0=95,k=0):# yumuşak zombi homurtusu
    t=_t(d);f=f0+22*np.sin(2*np.pi*(1.1+.2*k)*t+k)-14*t/d;ph=np.cumsum(f)/SR;return np.tanh(1.6*sum(np.sin(2*np.pi*q*ph)*g for q,g in [(1,1),(2,.7),(3,.5),(4,.25)]))*np.sin(np.pi*t/d)**.7*v
def suru(a,b,v,ad=.75):
    k=0;t=a
    while t<b:fx(inle(.9+.5*((k*7)%5)/5,v,80+14*((k*3)%6),k),t);k+=1;t+=ad*(.8+.4*((k*5)%4)/4)
def telsiz(t):fx(noise(.22,900,5200)*np.exp(-_t(.22)*9)*.4,t);fx(bip(1250,.18),t+.05)
def zil(t,v=.5):x=_t(.62);fx((np.sin(2*np.pi*880*x)+np.sin(2*np.pi*1108*x))*(.5+.5*np.sign(np.sin(2*np.pi*22*x)))*np.minimum(1,(.62-x)*20)*v,t)
def ding(t,v=.6):fx(tin(1319,v,1.4),t);fx(tin(1047,v,1.6),t+.32)
def teker(a,b,v=.16):
    d=max(.3,b-a);t=_t(d);fx((noise(d,400,3200)*(.5+.5*np.sin(2*np.pi*13*t))+.35*np.sin(2*np.pi*(1700+120*np.sin(2*np.pi*3*t))*t)*(np.sin(2*np.pi*4*t)>.6))*np.minimum(1,np.minimum(t*6,(d-t)*6))*v,a)
def yagmur(d,v):t=_t(d);return noise(d,1500,9000)*np.minimum(1,np.minimum(t*2,(d-t)*1.2))*v
def kos(a,b,v=.3):fx(step_patter(v,max(3,int((b-a)/.1)),.1),a)
def balina(d,v,f0=240):t=_t(d);f=f0*(1+.5*np.sin(np.pi*t/d)-.35*t/d);ph=np.cumsum(f)/SR;return (np.sin(2*np.pi*ph)+.4*np.sin(4*np.pi*ph+.6))*np.sin(np.pi*t/d)**.8*(.85+.15*np.sin(2*np.pi*5*t))*v
def pencere(t,kr=0,mor=0,v=.3):
    if mor:fx(tin(440,v,1.4),t);fx(tin(622,v,1.6),t+.12);fx(tin(932,v*.8,1.8),t+.24)
    elif kr:fx(bip(330,v*.8,.13),t);fx(bip(247,v*.8,.2),t+.15)
    else:fx(tin(988,v,.5),t);fx(tin(1319,v,.7),t+.09);fx(noise(.18,3000,9000)*np.exp(-_t(.18)*22)*v*.6,t)
def silinme(a,b,v):# dünyanın sıfırlanması: sayısal cızırtı
    d=b-a;t=_t(d);r=np.random.default_rng(3);k=np.repeat(r.integers(3,24,int(d*18)+2)*110.,SR//18)[:len(t)];x=np.sign(np.sin(2*np.pi*np.cumsum(k)/SR))*.22*(np.repeat(r.random(int(d*18)+2),SR//18)[:len(t)]>.45)+noise(d,90,700)*.8;fx(x*np.minimum(1,np.minimum(t*1.2,(d-t)*2))*np.linspace(.45,1,len(t))*v,a)
def adim(t,v):fx(np.pad(boom(1.5)*.8,(0,0))*v,t);fx(gicir(.5,.12*v),t+.05)
def dalga(a,b,v):d=b-a;t=_t(d);fx(noise(d,150,2600)*(.45+.55*np.sin(2*np.pi*.16*t-1.2)**2)*np.minimum(1,np.minimum(t,(d-t)))*v,a)
def horla(t,v):fx(esne(1.3,v),t);fx(noise(.7,500,2500)*np.sin(np.pi*_t(.7)/.7)*v*.35,t+1.35)
def kus(a,b,v):
    q=a;k=0
    while q<b:
        for i in range(2+k%3):x=_t(.09);fx(np.sin(2*np.pi*np.cumsum(2600+900*np.sin(2*np.pi*(9+k%4)*x)+k%5*180)/SR)*np.sin(np.pi*x/.09)*v,q+i*.13)
        q+=1.7+(k*7%5)*.55;k+=1
# geçişler ve pencereler
for b in (t2,tB,tM,t3,t5,tOR,t6,tKU,tGA,t7,tKO,t8,t8b,t8c,t9,t11,tGE,t12,t13):fx(whoosh(.36,.45),b-.24)
for w in WN:
    if w['id'] in ('TS','KS','L1','L2','DK','M1'):pencere(w['a'],0,0,.26);fx(sparkle(.22),w['a']+.12)
    else:pencere(w['a'],w['kr'],w['mor'])
# 1 PİKNİK
kus(0,HA0,.1);fx(pop(.5),UCS);fx(slide_up(.4,.7),UCS+.03);fx(whoosh(.35,.5),UCS);fx(slide_up(.3,.8),UCF);fx(bark(.3),UCF+.15);fx(bark(.3),UCF+.6);fx(clank(.6),UCC);fx(slide_up(.3,.7),UCC+.05);fx(tin(147,.6,2.2),HA0);fx(ruzgar(KAPH-HA0+.6,.3),HA0);fx(ruzgar(GIRC-VAK+.6,.55),VAK)
fx(tin(1760,.3,.9),s(6)-.1);fx(tin(220,.4,1.6),AYK);fx(zap(.6,.3),AYA);fx(boom(.9),AYA);fx(sparkle(.3),AYA+.15);fx(whoosh(.9,.9),VAK-.1);fx(boom(.7),VAK);fx(boing(.4),VAK+.35);fx(whoosh(.4,.6),VAK+.35);fx(thud(1),VAK+2.12);fx(slide_up(.25,.6),NVA);fx(gicir(1.1,.8),SOK-1.0);fx(kirik(1),SOK);fx(boom(1.4),SOK);st('hit',SOK,.3)
[(fx(zip_(.45),g-.22),fx(pop(.9),g),fx(tin(q,.35,.8),g+.03)) for g,q in ((GIRH,392),(GIRD,523),(GIRN,587),(GIRC,659))];fx(meow(.12),GIRC-.45);fx(boom(1.5),KAPH);fx(tin(2093,.3,1.6),KAPH+.05);fx(slide_down(.3,.7),YSA);fx(thud(.8),YSB);fx(squeak(.25),YSB+.05)
# 2 DÜŞÜŞ
fx(ruzgar(tB-t2+.2,.6),t2);fx(slide_down(.35,1.1),t2+.05);[fx(whoosh(.35,.6),t2+1.4+i*1.9) for i in range(int((tB-t2-1.5)/1.9))]
[(fx(boing(.55,150+40*i,560+60*i,.55),c),fx(thud(.6),c)) for i,c in enumerate(CZ[:3])];fx(thud(1),CZ[3]);fx(thud(.7),CZ[3]+.09);fx(squeak(.4),CIM);fx(boing(.15),s(20)-.2);kus(tB+3,tM,.07)
dalga(tM,t3,.3);fx(sparkle(.3),s(21)-.1);[fx(balina(1.7,.42,f),t) for f,t in ((230,s(22)-.5),(180,s(22)+1.6),(260,s(23)-.7),(200,s(24)+2),(240,s(24)+5.2))];kos(tM,tM+1.5,.16)
# 3 TEPE
kus(t3+.5,s(45)-.5,.05);kos(t3,t3+1,.18);fx(gasp(.3),s(26)-.4);fx(tin(196,.4,1.4),s(29)-.1);fx(boing(.2),s(33)-.3);fx(bark(.3),s(36)-.2);fx(purr(.35,1.6),s(37)+.2);fx(bip(196,.35,.3),s(39)-.35);fx(zap(.25,.25),s(41)-.3)
# 4 ANA GÖREV
st('hit',s(45)-.6,.3);fx(tin(131,.5,2.4),s(48)+.4);[(fx(tin(880,.4,.7),s(54)-.05+k*.78),fx(thud(.6),s(54)-.05+k*.78)) for k in range(4)];kos(KOS0,KOS1,.4);fx(whoosh(.5,.5),KOS0-.1)
# 5 SEPET ve SANDIK
fx(clank(.35),TEP-.8);fx(whoosh(.35,.4),TEP);fx(clank(.9),TEP+.55);fx(whoosh(.35,.4),KAS);fx(tik(1.4),KAS+.6);fx(squeak(.2),KAS+.7);fx(clank(.35),CAT0);fx(zap(.3,.4),CAT1);fx(clank(.6),CAT1+.2);fx(sparkle(.45),ZRH-.6);fx(sonme(.6),ZRH)
[fx(bark(.32),tOR+.3+i*.5) for i in range(3)];kos(tOR,tOR+1.3,.2);fx(boing(.45),SKC);fx(gasp(.3),SKC+.1);[fx(tik(.7),SKC+.25+i*.13) for i in range(9)];fx(gicir(.5,.5),SKA-.45);fx(clank(.4),SKA);fx(sparkle(.6),SKA);st('fanfare',SKA+.05,.4);fx(slide_up(.3,.6),COR);[fx(kirik(.18),s(79)-.4+i*.7) for i in range(4)];fx(gicir(.5,.3),s(80)+.4)
# 6 KOZAKAP
[fx(thud(.9),t6+.1+i*.16) for i in range(4)];[fx(tik(.6,.7),t6+.9+i*.3) for i in range(8)];fx(zip_(.35),K1A-.2);fx(tik(1.6,1.5),K1A);fx(squeak(.6),K1A+.04);fx(whoosh(.5,.35),K1V-.2);fx(clank(.8),K1V);fx(tik(1.6,.8),K1V);fx(squeak(.35),e(85)-.1);fx(tik(1.6,1.5),K2I);fx(gasp(.35),K2I+.05)
[fx(bip(q,.5,.18),wd(88,i)) for i,q in ((1,392),(2,349),(3,311))];fx(gicir(.35,.5),s(92)+.9);[horla(q,.33) for q in np.arange(s(98)+.6,s(101)-1.6,2.4)];fx(slide_down(.25,.8),UYU);fx(boing(.4),s(101)-.2);fx(whoosh(.7,.55),s(103)-1.9);fx(whoosh(.6,.4),KRI[0]-.35)
[(fx(boom(1.1),k),fx(tik(2,.8),k),fx(tin(784+110*i,.5,.9),k+.02),fx(pof(.9),k+.35)) for i,k in enumerate(KRI)];fx(tada(.35),tGA+.1);[fx(tin(1319+130*i,.2,.3),s(104)+1.6+i*.12) for i in range(4)]
# 7 SIFIRLAMA ve KÖPRÜ
fx(tin(98,.6,2.6),t7+.1);fx(boom(1),SLN);silinme(SLN,t8-.1,.5);kos(KOS2,tKO,.42);kos(tKO,tKO+1.5,.25);[fx(gicir(.5,.45),q) for q in (PAKO[0]-.5,PAKO[0]+.5,PAKO[0]+1.5,PAKO[0]+2.6,PAKO[0]+3.8)];kos(PAKO[0]-.4,DUZ-.2,.3)
fx(kirik(1.2),DUZ);fx(boom(1.3),DUZ);fx(slide_down(.4,.8),DUZ+.1);fx(clank(.8),DUZ);fx(gasp(.4),DUZ+.1);[fx(tik(.9,.7),DUZ+.15+i*.09) for i in range(8)];fx(slide_up(.4,.6),YKL);fx(thud(.8),YKL+.75);fx(clank(.3),YKL+.8);kos(t8,t8+1.4,.25);fx(sparkle(.25),s(119)-.1)
# 8 KÖK BEKÇİ
silinme(t8+4,t8c,.16);silinme(t8c,KPN,.34);fx(gicir(1.6,.9),KLK-.1);fx(kirik(.9),KLK);fx(boom(1.6),KLK+.1);fx(kukre(1.6,1),KLK+.7);st('hit',KLK+.1,.4);[fx(boom(.8),KLK+d) for d in (1.3,2.1)]
[(fx(whoosh(.7,.4),v-.32),fx(boom(1.5),v),fx(clank(1.1),v),fx(tin(262,.5,1),v)) for v in (VR1,VR2)];fx(gicir(1.2,.5),s(130)+.3);fx(kirik(.4),s(131)+.4);fx(kukre(.8,.8),SUT-1.1);fx(whoosh(.9,.5),SUT-.4);fx(boom(1.2),SUT);fx(gicir(.6,.8),SUT);fx(boom(1.8),SUD);fx(kirik(1.4),SUD);fx(kukre(.9,.7),SUD+.2)
[(fx(whoosh(.5,.25),v-.15),fx(tik(2.2,.8),v),fx(boom(.7),v)) for v in VUR];fx(kirik(.9),CTL);fx(kukre(.7,.8),SAV-.6);fx(whoosh(1,.4),SAV-.3);fx(boom(1.8),SAV);fx(slide_up(.4,.7),SAV+.03);fx(clank(.9),SAV+.75);fx(clank(.4),SAV+1.0);fx(thud(1.2),SAV+.72)
[fx(zap(.3,.22),q) for q in (s(136)-.4,s(136)+.8,s(137)+.6,s(138)+.9)];fx(kukre(1.4,1),KOL);fx(don(1),DUR+.02);fx(boom(1),DUR);[fx(zap(.25,.35),q) for q in (s(140)-.3,s(140)+1.2,e(140)+.4)];kos(SCR_,SCR_+.45,.4);fx(whoosh(.9,.7),SCR_+.4);fx(slide_up(.35,.55),SCR_+.45)
fx(boom(2.2),VKR);fx(kirik(1.2),VKR);fx(tin(1568,.6,1.6),VKR+.02);st('hit',VKR,.45);fx(kukre(1.3,.9),VKR+.15);fx(zap(1.2,.3),VKR+.5);fx(tin(1175,.5,1.2),TSD);fx(tik(1.4),TSD+.35);kos(KPN-2.3,KPN-.2,.42);fx(gicir(.4,.6),KPN-.35);fx(boom(1.4),KPN);fx(clank(.8),KPN+.05)
# 9 KULE
silinme(t9,t9+1.6,.6);fx(boom(1.1),t9+.25);fx(yanma(.3),t9+1.6);[fx(noise(.05,900,5000)*np.exp(-_t(.05)*60)*.35,t9+1+i*.43+((i*7)%5)*.05) for i in range(int((t11-t9-1)/.43))];st('fanfare',s(147)-.55,.5);fx(sparkle(.6),SVA);fx(roket(2.6,.22),SVA);[fx(tin(523*2**(k/12),.3,.7),SVA+i*.16) for i,k in enumerate((0,4,7,12,16,19,24))];fx(thud(.6),SVA+2.9);fx(squeak(.3),s(152)-.2)
[fx(tin(784+130*i,.35,.4),wd(154,2)+i*.2) for i in range(3)];fx(zap(.3,.12),s(157)-.3)
# 10 TAŞ
fx(tik(1),TSO);fx(tin(330,.4,1.6),TSO+.2);fx(zap(.5,.3),s(166)+1.4);fx(tin(440,.4,1.4),TSV);fx(sparkle(.3),TSV+.1);fx(don(.7),GOA);fx(boom(1),GOA);fx(tin(110,.6,2.4),GOA+.1)
# 11 DUVAR RESMİ
fx(gicir(.5,.2),t11);[(fx(yanma(.4),wd(175,i)-.1),fx(tin(q,.45,1.8),wd(175,i))) for i,q in ((0,262),(3,220),(6,147))];fx(boom(.9),wd(175,6));fx(tin(1245,.3,1.4),s(176)+1);fx(tin(98,.7,2.6),s(179)-.4);[fx(zap(.35,.4),q) for q in (s(181)-.2,s(181)+1.3,SLK)];fx(sonme(.6),SLK);fx(zap(2.2,.22),SLK+.2)
[adim(g,.95) for g in GUM];[fx(tin(2100+200*(i%3),.1,.15),g+.1+i*.07) for g in GUM for i in range(4)];fx(kukre(1.6,.28),DVG+.4);[horla(q,.12) for q in (wd(187,4)-.2,wd(187,4)+2.2)]
# 12 SABAH
kus(t12,s(198)-.3,.08);[fx(noise(.05,900,5000)*np.exp(-_t(.05)*60)*.3,t12+i*.5) for i in range(int((t13-t12)/.5))];[(fx(pop(.6),s(189)+1.4+i*.22),fx(tin(1047+260*i,.35,.6),s(189)+1.42+i*.22)) for i in range(3)];dalga(t13,tSON,.42);fx(sparkle(.3),t13+.1);fx(clank(.6),s(195)-.5);fx(sparkle(.3),s(195)-.4);fx(tin(147,.5,2),s(196)-.1)
fx(alarm(1.3,.22),HYK);st('hit',HYK,.35);[fx(zap(.2,.3),s(200)-.2+i*.5) for i in range(4)];fx(boom(.8),s(201)-.8);fx(gicir(1.4,.4),s(201)-.6);fx(boom(1.8),KLKD);fx(kukre(2.2,.9),KLKD+.1);[fx(boom(1),KLKD+d) for d in (1.4,2.6)];fx(boom(1.4),KLB);fx(slide_up(.35,.6),KLB-.1);fx(sparkle(.6),KLB+.05);fx(tin(523,.5,2),KLB);[fx(tin(1047,.12,.9),KLB+1+i*2.4) for i in range(6)]
fx(don(.7),PNT);fx(boom(1.6),s(207)+.3);fx(tin(73,.9,3),s(207)-.2);fx(balina(2.4,.35,90),s(207)+.6);st('hit',tSON,.5);fx(boom(2),tSON);fx(tin(98,.7,3.5),tSON+.1)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x
from scipy.signal import butter,sosfilt,fftconvolve
def bnd(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def oda(x,sn,isl,bas=300,ust=6000):# yankı: üstel sönen gürültü ile evrişim
    r=np.random.default_rng(7);t=_t(sn);h=bnd(r.standard_normal(len(t))*np.exp(-t*6.5/sn),bas,ust);h/=np.sqrt((h**2).sum());return x+isl*fftconvolve(x,h)[:len(x)]
def kat_(k):
    x=rd(f'voice_{k}.wav')[:N];return np.pad(x,(0,N-len(x)))
vS=kat_('S');tt=np.arange(N)/SR;hS=bnd(vS,220,7500);d1=int(.011*SR);d2=int(.023*SR)
gl=np.zeros(N)
for a,b in [(s(39),e(39)),(s(140),e(140)),(s(181),e(181)),(s(200),e(200))]:gl[int(a*SR):int(b*SR)]=1
hS=hS*(1-.30*(1-np.cos(2*np.pi*62*tt))/2)+.34*np.roll(hS,d1)-.22*np.roll(hS,d2);hS=hS*(1-gl*.5*((tt*13)%1<.18));hS=oda(hS,.35,.10);hS*=np.sqrt((vS**2).sum()/((hS**2).sum()+1e-9))
vA=kat_('A');hA=oda(vA,1.5,.30);i7=int((s(207)-.1)*SR);dv=vA[i7:].copy();k=len(dv);alt=sosfilt(butter(2,900,'low',fs=SR,output='sos'),dv)
hA[i7:]=oda(dv*.9+.35*np.roll(dv,int(.03*SR))+.5*alt*(.8+.2*np.sin(2*np.pi*31*tt[:k])),2.4,.55,120,4500);hA*=1.5*np.sqrt((vA**2).sum()/((hA**2).sum()+1e-9))
v=kat_('P')+kat_('H')+kat_('T')+hS+hA
w=wave.open('voice_son.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(v,-1,1)*32767).astype(np.int16).tobytes());w.close()
F=F[:N];U=U[:N]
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
BB=[0,t2,tB,tM,t3,t5,tOR,t6,tKU,tGA,t7,tKO,t8,t8b,t8c,t9,t11,tGE,t12,t13,D];B=list(zip(BB[:-1],BB[1:]))
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
