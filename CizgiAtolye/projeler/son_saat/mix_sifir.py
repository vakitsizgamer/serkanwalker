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
M=[('tense',0,GOZ-.1,112,53,.95),('gizem',GOZ,s(5)-.2,64,52,1.15),('tense',s(5)-.1,s(6)-.2,104,53,.95),('sneaky',s(6)-.1,s(10)-.2,96,58,.8),('gizem',s(10)-.1,s(11)-.2,72,55,.9),('happy',s(11)-.1,s(14)-.3,108,62,.7),('gizem',s(14)-.1,SND1[0]-.05,80,54,1),('gizem',SND1[3]+.3,s(18)-.2,56,48,1.2),('tense',s(18)-.1,s(21)-.2,84,52,.95),('march',s(21)-.1,s(22)-.2,120,57,.8),('tense',s(22)-.1,KPS-.05,112,53,1.05),('epik',KPS+.05,t2-.05,152,57,1.2),
('kesif',t2+.3,s(30)-.1,108,62,1),('happy',s(30),s(31)-.2,112,64,.75),('kesif',s(31)-.1,t2b-.05,108,62,.85),('epik',t2b,s(33)-.2,146,55,1.05),('happy',s(33)-.1,t2c-.1,116,62,.8),('sneaky',t2c,s(39)-.3,98,58,.85),('zafer',s(39)-.2,s(40)-.2,104,60,.85),('sneaky',s(40)-.1,t2d-.1,96,60,.65),('kesif',t2d,s(42)-.1,96,60,1),('zafer',s(42),s(44)-.2,108,62,.8),('sneaky',s(44)-.1,ESN+.7,104,60,.75),('gizem',s(47)-.2,s(49)-.2,72,55,.9),('happy',s(49)-.1,s(51)-.3,104,62,.6),('gizem',s(51)-.2,s(52)-.2,68,54,.9),('huzun',s(52)-.1,HVL[0]-.35,64,57,.95),('sneaky',s(53)-.1,t3-.1,92,57,.8),
('gizem',t3,s(56)-.1,74,55,.95),('gizem',s(56),s(58)-.2,66,52,1.05),('sneaky',s(58)-.1,s(59)-.2,88,56,.75),('gizem',s(59)-.1,s(61)-.1,64,51,1.05),('tense',s(61),RZG-.1,76,50,1),('huzun',s(62)-.2,DGL-.1,70,60,.95),('tense',DGL+.2,s(64)-.2,96,52,.95),('gizem',s(64)-.1,s(67)-.2,66,51,1.05),('tense',s(67)-.1,s(69)-.2,92,52,.95),('gizem',s(69)-.1,s(71)-.2,76,54,1),('happy',s(71)-.1,t4-.1,110,62,.8),
('march',t4,t4b-.05,116,57,.95),('sneaky',t4b,KSU-.1,92,57,.85),('sneaky',KAY1+.3,s(80)-.2,92,58,.8),('kesif',s(80)-.1,GC1+.1,88,62,.85),('zafer',s(81)-.1,s(83)-.1,116,62,.85),('huzun',s(83),s(84)-.2,76,62,.85),('zafer',s(84)-.1,t4c-.1,120,62,.85),('sneaky',t4c,s(88)-.2,104,60,.85),('sneaky',s(88)-.1,s(92)-.2,116,59,.9),('tense',s(92)-.1,s(93)-.3,104,54,.95),('huzun',s(93)-.2,s(94)-.2,72,62,.8),('zafer',s(94)-.1,s(95)-.1,124,62,.95),('march',s(95)+.05,s(96)-.2,150,60,1),('zafer',s(96)-.1,t4d-.1,112,62,.85),
('gizem',t4d,s(101)-.2,72,54,1),('kesif',s(101)-.1,s(102)-.2,92,60,.95),('sneaky',s(102)-.1,s(104)-.2,96,60,.8),('gizem',s(104)-.1,s(106)-.2,64,51,1.1),('tense',s(106)-.1,t5-.1,96,51,1.1),
('tense',t5,s(110)-.2,88,51,1.05),('gizem',s(110)-.1,s(114)-.2,68,54,1),('gizem',s(114)-.1,s(115)-.3,54,48,1.25),('huzun',s(115)+.2,s(116)-.1,60,57,1.1),('happy',s(116),s(117)-.2,100,62,.55),('huzun',s(117)-.1,s(120)-.2,64,57,1.1),('huzun',s(120)-.1,s(121)-.2,70,60,1),('gizem',s(121)-.1,t5b-.2,60,50,1.15),('huzun',t5b,t5c-.1,58,55,1.2),('gizem',t5c,t5d-.1,66,53,1),('kesif',t5d,s(128)-.2,84,62,.95),('sneaky',s(128)-.1,s(129)-.2,80,58,.65),('huzun',s(129)-.1,s(130)-.1,72,57,1),('tense',s(130),s(131)-.2,84,52,1),('huzun',s(131)-.1,s(132)-.2,72,62,1),('gizem',s(132)-.1,s(134)-.2,60,50,1.1),('tense',s(134)-.1,YRL-.05,92,50,1.05),
('gizem',t6,s(136)-.1,72,54,1),('sneaky',s(136),s(137)-.2,96,60,.75),('epik',s(137)-.1,SLN1-.05,132,55,1.05),('gizem',s(138)-.1,s(140)-.4,54,47,1.25),('gizem',s(141)-.2,t6b-.1,72,57,.95),('tense',t6b,KPN1-.05,84,52,.95),('tense',s(144)-.1,s(146)-.2,116,52,1.05),('huzun',s(146)-.1,s(148)-.2,60,55,1.1),('tense',s(148)-.1,s(149)-.1,92,52,.95),('huzun',s(149),s(151)-.1,66,57,1.05),('huzun',s(151),SRS-.05,62,60,1.1),('epik',SRS+.1,t7-.1,144,53,1.15),
('epik',t7,GSN-.1,156,53,1.2),('gizem',GSN+.2,s(159)-.2,60,49,1.2),('march',s(159)-.1,s(160)-.2,140,58,.9),('tense',s(160)-.1,s(161)-.1,100,49,1.2),('epik',s(161),s(162)-.1,132,55,1.1),('zafer',s(162),VR7[0]-.4,120,62,.95),('epik',VR7[0]-.35,s(163)-.1,148,53,1.15),('zafer',s(163),PF0-.3,100,57,1.05),('epik',PF0-.2,PF1+.05,164,58,1.3),('sneaky',s(165)-.1,BOO-.15,116,60,.85),('zafer',BOO+.3,s(167)-.2,132,60,1.05),('march',s(167)-.1,s(168)-.2,150,60,1),('epik',s(168)-.1,s(169)-.1,140,53,1.15),('tense',s(169),s(171)-.2,116,51,1.1),('gizem',s(171)-.1,s(172)-.1,72,53,1),('sneaky',s(172),s(173)-.2,120,58,.85),('epik',s(173)-.1,SAK-.05,176,57,1.35),('happy',s(174)-.1,s(175)-.2,120,64,.8),('gizem',s(175)-.1,t7e-.1,64,55,1.05),('sneaky',t7e,s(178)-.2,92,60,.85),('kesif',s(178)-.1,t8-.1,120,62,1.05),
('tense',t8,s(181)-.2,96,52,1.05),('gizem',s(181)-.1,s(182)-.2,64,55,1.05),('huzun',s(182)-.1,s(185)-.1,56,55,1.15),('gizem',s(185),s(187)-.2,72,57,1.05),('happy',s(187)-.1,s(188)-.2,84,60,.6),('huzun',s(188)-.1,s(192)-.2,58,57,1.2),('happy',s(192)-.1,s(195)-.2,100,62,.6),('huzun',s(195)-.1,SRL-.05,60,60,1.2),('zafer',SRL+.1,s(198)-.2,84,60,1.2),('happy',s(198)-.1,s(199)-.1,104,62,.7),('zafer',s(199),t9-.1,120,62,.95),
('zafer',t9,HL9-.1,108,60,1.05),('epik',HL9+.05,s(202)-.2,132,57,1.05),('tense',s(202)-.1,s(204)-.2,96,52,1),('huzun',s(204)-.1,s(207)-.2,60,57,1.2),('tense',s(207)-.1,s(208)-.1,132,53,1.1),('epik',s(208),t9b-.1,164,57,1.35),
('kesif',t9b+.2,s(211)-.2,84,62,1),('huzun',s(211)-.1,s(213)-.2,60,60,1.05),('huzun',s(213)-.1,s(214)-.2,64,57,1),('gizem',s(214)-.1,s(216)-.25,62,53,1.1),('epik',s(216)+.45,YKL-.05,172,57,1.3),('tense',YKL+.1,YUT-.05,124,53,1.15),('huzun',YUT1+.1,s(220)-.1,62,57,.9),('march',s(220),t9c-.1,130,60,1.05),
('kesif',t9c+.2,s(223)-.2,96,64,.9),('gizem',s(223)-.1,KRR-.05,66,53,1.1),('huzun',KRR+.2,s(227)-.25,54,52,1.15),('gizem',tSON+.3,D-.2,60,49,1.25)]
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
# yeni sesler
def pervane(a,b,v,f=17):
    d=max(.3,b-a);t=_t(d);fx((noise(d,150,1500)*(.35+.65*np.maximum(0,np.sin(2*np.pi*f*t))**2)+.25*np.sin(2*np.pi*f*4*t))*np.minimum(1,np.minimum(t*3,(d-t)*3))*v,a)
def simsek(t,v):fx(noise(.12,1500,12000)*np.exp(-_t(.12)*30)*v*1.6,t);fx(zap(.45,.5*v),t);fx(boom(1.8*v),t+.03);fx(ruzgar(1.6,.35*v),t+.2)
def hickirik(t,v):x=_t(.16);fx(np.sin(2*np.pi*np.cumsum(420+1900*x/.16)/SR)*np.sin(np.pi*x/.16)*v,t);fx(pop(.4*v),t+.14)
def alev(t,d,v):x=_t(d);fx(noise(d,180,3200)*(.7+.3*np.sin(2*np.pi*19*x))*np.minimum(1,np.minimum(x*9,(d-x)*3))*v,t)
def tebesir(t,v=.4,d=.28):x=_t(d);fx(noise(d,2400,7000)*(.5+.5*np.sin(2*np.pi*47*x))*np.sin(np.pi*x/d)**.5*v,t)
def ates(a,b,v):[fx(noise(.05,700,5000)*np.exp(-_t(.05)*60)*v*(.6+.4*((i*7)%5)/4),a+i*.31+((i*13)%7)*.03) for i in range(int((b-a)/.31))]
def solun(a,b,v):# dev nefesi
    q=a
    while q<b-1.6:fx(noise(1.6,60,420)*np.sin(np.pi*_t(1.6)/1.6)**1.5*v,q);q+=2.6
# geçişler ve pencereler
def kubbe(t,v):fx(tin(392,v,1.2),t);fx(tin(1568,v*.5,.9),t+.02)
for b in (t2c,t2d,t3,t4,t4b,t4c,t4d,t5,t6,t6b,t6d,t6f,t7b,t8,t8b,t9):fx(whoosh(.34,.4),b-.24)
for b in (t5b,t5c,t5d,t5e):fx(sparkle(.22),b-.1);fx(whoosh(.3,.6),b-.3)
for q in (t6c,t6e,t7e):fx(whoosh(.2,.3),q-.15)
for w in WN:
    if w['id'] in ('AT','AZ','FS','EJ','YT','DA','GY','KU'):pencere(w['a'],0,w['mor'],.26);fx(sparkle(.22),w['a']+.12)
    else:pencere(w['a'],w['kr'],w['mor'],.26)
GOLGE=lambda t,v=1:(fx(tin(62,.55*v,3),t),fx(balina(2,.22*v,70),t+.05))
# 1 TAM ARKANIZDA
fx(ruzgar(3,.45),0);fx(boom(1.5),.02);GOLGE(.05,.9);fx(balina(1.8,.25,95),2.6);ates(LMB,SND1[0],.05);fx(gasp(.2),e(2)+.1)
fx(don(.35),GOZ);fx(tin(110,.6,2.2),GOZ+.05);st('hit',GOZ,.25);[fx(pof(.45),LMB+i*.13) for i in range(4)];fx(gasp(.22),s(5)-.3);[fx(tik(.4,1.9),s(12)+.5+i*.15) for i in range(2)]
fx(clank(.35),s(14)-.3);solun(s(16),KPS,.3)
[(fx(tik(1.4,.6),q),fx(sonme(.75),q+.02)) for q in SND1];GOLGE(SND1[3]+.1,1.3);fx(ruzgar(3,.3),SND1[3]);fx(gasp(.25),e(17)+.12);adim(s(18)-.35,.6);adim(s(20)-.4,.5);fx(clank(.7),s(21)-.2);adim(s(22)+2.1,.6)
fx(boom(1.4),KPS);fx(sparkle(.6),KPS+.05);fx(slide_up(.35,.8),KPS);fx(tin(523,.5,2),KPS+.05);fx(roket(max(1,t2-KPS-.2),.14),KPS+.3);kos(KOS,t2-.05,.4);[fx(pop(.5),KOS+.18+i*.09) for i in range(5)];fx(whoosh(.9,.6),t2-.45)
# 2 ÖĞLE ŞEHRİ
kus(t2+.2,t2c-.3,.05);[(fx(whoosh(.28,.3),t2+.1+i*.15),fx(thud(.75),t2+.88+i*.15),fx(boing(.22+.03*(i%3)),t2+.9+i*.15)) for i in range(7)];fx(bark(.2),t2+2.3)
[fx(tin(1047+90*i,.22,.4),wd(28,8)+i*.16) for i in range(4)];fx(gicir(.5,.35),wd(30,2)+.1);fx(tin(392,.3,.8),wd(30,2)+.5)
fx(whoosh(.4,.3),t2b-.1);fx(clank(.55),t2b+.05);fx(slide_up(.35,.3),KZP);fx(pof(.8),KZP+.02);fx(boing(.45),KZP+.08);st('hit',KZP+.02,.3);[fx(pop(.24),s(33)+2.3+i*.33) for i in range(5)];fx(tin(1319,.4,1),e(33)-.4)
ding(t2c+.05,.4);fx(gicir(.7,.4),s(36)+2.4);[fx(tik(.4,1.6),q) for q in YUM];fx(gicir(.45,.55),TRL-.1);fx(pop(.6),TRL);fx(thud(.5),TRL+.25);fx(squeak(.3),wd(38,6));fx(tin(784,.4,1.2),s(39)+.1);fx(tin(1175,.35,1.4),s(39)+.22);fx(gasp(.2),s(40)-.2)
dalga(t2d,t2d+6,.07);fx(sparkle(.45),s(41)-.6);fx(tin(523,.4,1.6),s(42)+.1);fx(bonk(.35),e(44)+.05);fx(tin(330,.4,1.4),s(46)-.25);fx(meow(.3,.8),ESN);fx(purr(.3,1.6),ESN+1);fx(bonk(.3),e(49)+.05)
fx(tin(131,.4,2),s(52)-.2);[(fx(bark(.5),q),fx(bark(.38,900),q+.16)) for q in HVL];fx(boing(.2),HVL[0]);fx(tin(98,.4,2.4),e(53)-.3)
# 3 KURAL YÜZ KİMİN
kus(t3,s(60),.03);fx(tin(110,.45,2.4),wd(57,9) if len(L[56]['w'])>9 else s(57)+2.4);fx(zap(.2,.14),e(58)-.1);GOLGE(e(61)-.4,.8);fx(gasp(.2),e(61)+.05)
fx(ruzgar(1.6,.8),RZG-.1);fx(whoosh(.5,.9),RZG);[fx(kirik(.22),DGL+i*.28) for i in range(5)];fx(slide_down(.25,1),DGL);fx(tin(82,.45,2.4),DGL+.05);fx(sonme(.4),s(65)-.3);fx(clank(.5),e(67)-.1);fx(tin(98,.5,2.6),s(69)+3);fx(slide_down(.2,.7),e(72)-.6);fx(bonk(.3),e(73)+.05);fx(gicir(.35,.3),s(75)+2.2);fx(gicir(.3,.25),s(75)+2.8)
# 4 KAPILAR
[fx(tik(.7,.8+.1*(i%3)),t4+.05+i*.11) for i in range(int((t4b-t4)/.11))];ates(t4b,t5,.035);fx(tin(98,.45,2.4),t4b+.05)
kos(KSU,VUR1-.05,.4);fx(bonk(1.2),VUR1);fx(boom(1),VUR1);fx(clank(.8),VUR1);fx(squeak(.45),VUR1+.08);fx(gicir(1,.35),VUR1+.35);fx(slide_down(.35,.9),KAY1-.85);fx(thud(.7),KAY1);[fx(tin(1760+140*(i%3),.16,.4),KAY1+.2+i*.17) for i in range(7)]
fx(zip_(.25),GC0);fx(balina(1.2,.2,320),GC0+.3);fx(sparkle(.45),GC0+.8);fx(tada(.3),GC1+.05);fx(tik(1.6,.8),KOL);fx(gicir(.7,.6),KOL+.02);fx(clank(1),KOL+.28);fx(boom(.6),KOL+.28);kos(TOPL,t4c-.1,.35)
fx(tin(196,.5,1.6),t4c+.1);sy=next(w for w in WN if w['id']=='SY');[fx(tick(.42 if k%2 else .3),sy['a']+.3+k) for k in range(int(s(94)-sy['a']-.4))];fx(pop(.3),s(88)-.2)
[fx(squeak(.12+.03*i),q) for i,q in enumerate((e(88)+.4,e(89)+.1,e(90)+.2,e(91)+.1,e(92)+.3,e(92)+.9))];fx(slide_up(.22,1.2),e(92)+.35);ding(s(94)-.1,.45);fx(boom(1.3),s(95)-.05);fx(ruzgar(1.4,.7),s(95));fx(pof(1),s(95)-.02);[fx(kirik(.15),s(95)+.5+i*.8) for i in range(3)];fx(sonme(.35),wd(95,7))
fx(sparkle(.6),ZRH);fx(tada(.32),ZRH+.05);fx(slide_up(.3,.6),ZRH);fx(whoosh(.5,.6),ZRG-.65);fx(clank(1.1),ZRG);fx(thud(.6),ZRG);fx(tin(1047,.4,1),ZRG+.04);fx(bark(.45),ZRG+.55);fx(bark(.4,900),ZRG+.72);fx(sparkle(.4),s(98)+2.4)
fx(tin(1568,.3,1.8),t4d+.1);fx(tin(2093,.22,1.8),t4d+.25);fx(sparkle(.3),s(100)+1.2);fx(kukre(1.1,.3),s(101)+1.6);fx(whoosh(.5,.5),s(101)+1.9);fx(kukre(1.1,.35),s(102)+1.2);fx(meow(.2),e(103)+.1);GOLGE(s(106)+1.1,.9);st('hit',s(106)+3.1 if e(106)-s(106)>3.4 else s(106)+2,.4);fx(gasp(.3),e(106)+.05)
# 5 ÖTEKİ PITIR
fx(clank(1),KIL5);fx(tin(1568,.45,1.4),KIL5+.04);fx(whoosh(.5,.3),KIL5-.15);fx(tin(147,.4,2),s(110)-.2);fx(gasp(.2),e(110)+.05);fx(tin(98,.55,2.6),s(112)+.6);fx(tin(82,.6,3),s(114)+2.1)
fx(don(.4),INDR-.05);fx(boom(1),INDR);fx(tin(110,.6,3),INDR+.05);fx(sonme(.5),INDR+.3);fx(sparkle(.3),s(115)+.4);fx(bonk(.3),e(116)+.05);fx(tin(131,.35,2.2),s(118)-.2);fx(sparkle(.2),s(119)-.05);fx(whoosh(.4,.8),wd(119,8));fx(tin(73,.6,3),s(122)+1.5);[fx(tick(.25),s(122)+.1+i*.11) for i in range(12)]
fx(ruzgar(t5c-t5b,.45),t5b);[fx(tin(523+131*(i%3),.14,1.2),t5b+1+i*1.7) for i in range(4)];fx(sparkle(.25),t5d+.3);[tebesir(t5d+.5+i*.42,.2) for i in range(5)];fx(tin(196,.4,1.6),s(127)-.2);fx(zap(.2,.12),e(128)+.05);fx(balina(1.4,.2,90),s(130)+1.8);fx(sonme(.5),s(133)+2.3);fx(kirik(.4),s(134)-.1)
fx(boom(1.6),YRL);fx(gicir(1.4,.7),YRL);fx(sparkle(.4),YRL+.5);fx(tin(131,.5,2.4),YRL+.6)
# 6 SIFIRINCI KAT
fx(zap(.25,.12),s(135)-.2);[fx(tin(330+30*i,.3,1),q) for i,q in enumerate((s(135)+.1,wd(135,8)))];fx(tin(98,.55,2.6),s(137)+1.4);fx(sparkle(.5),TSD);fx(zap(.7,.45),TSD+.05);fx(slide_up(.35,.6),TSD);fx(roket(SLN1-SLN_+.2,.3),SLN_);fx(boom(1.1),SLN1);fx(bip(196,.35,.3),SLN1);fx(clank(.7),SLN1);fx(tin(73,.6,3),s(138)+2.2)
fx(zap(.35,.4),s(140)-.25);fx(sonme(.8),e(140)+.02);GOLGE(e(139)+.4,.9);fx(sparkle(.35),s(141)+2.7);fx(tin(784,.3,1.4),s(141)+2.7);fx(tin(110,.45,2.4),e(142)-.2)
fx(gicir(.9,1),KPN);fx(whoosh(.5,.6),KPN+.2);fx(boom(2),KPN1);fx(clank(1.4),KPN1);st('hit',KPN1,.35);fx(tik(1.6,.6),KPN1+.45);fx(squeak(.3),KPN1+.1);[fx(thud(.75),s(145)-.1+i*.3) for i in range(4)];fx(tin(131,.35,2.4),s(147)-.2);[fx(thud(.45),t6e+.3+i*.36) for i in range(3)];fx(tin(262,.25,2),s(151)+.1)
fx(boom(2),SRS);fx(gicir(1.8,.7),SRS);[fx(kirik(.45),SRS+.15+i*.33) for i in range(5)];fx(alarm(1.7,.2),s(155)-.4);fx(clank(.7),s(157)+.3);[fx(clank(.7),q) for q in (wd(157,4),)];fx(boom(1),wd(157,6));fx(slide_down(.35,1.2),e(157)-1.1)
# 7 KARANLIK
fx(slide_down(.5,max(.4,SEK[0]-GD0)),GD0);[(fx(boom(1.9-.35*i),q),fx(thud(1),q),fx(boing(.5-.1*i),q+.03),fx(kirik(.6),q)) for i,q in enumerate(SEK)];fx(roket(.6,.35),SEK[2]);fx(boom(2),GD1);fx(kirik(1.2),GD1);fx(tin(98,.7,3),GD1);fx(sonme(1.2),GSN-.4);GOLGE(GSN+.2,1.3);kos(GSN+.4,t7b-.2,.2);solun(t7b,PF0-.4,.4)
adim(t7b+.15,1);adim(t7b+1.1,.9);[fx(thud(.35),s(159)+1+i*.21) for i in range(9)];[fx(squeak(.16),s(159)+.8+i*.4) for i in range(5)];kubbe(KLK,.7);fx(slide_up(.3,.5),KLK);fx(sparkle(.45),KLK+.05);kos(s(161)+1.8,s(162)+.4,.25);fx(tada(.2),e(162)-.3)
fx(kukre(1.2,.5),VR7[0]-1);[(fx(whoosh(.8,.35),v-.3),fx(boom(1.7),v),kubbe(v,.7),fx(kirik(.3),v+.03)) for v in VR7];fx(clank(.7),s(163)-.2);fx(tin(523,.4,1.6),wd(163,5))
fx(slide_up(.5,.7),PF0-.1);pervane(PF0-.4,PF1+.4,.6,21);fx(ruzgar(PF1-PF0+.6,.9),PF0);[(fx(whoosh(.7,.25),PF0+1.15+i*.3),fx(clank(.45),PF0+1.25+i*.3)) for i in range(5)];fx(kukre(1,.5),PF0+1.5);fx(thud(.9),PF1);fx(boom(.8),PF1)
fx(boom(1.1),BOO);fx(boing(.55),BOO+.03);fx(squeak(.45),BOO+.1);fx(slide_up(.5,.8),EJ0);fx(kukre(1.4,.8),EJ0+.2);fx(sparkle(.45),EJ0+.1);fx(tada(.3),EJ0+.1);fx(boom(1.2),EJ0+.32);pervane(EJ1,EJ2,.5,2.6);[alev(s(168)+d,1.1,1.1) for d in (-1.4,.1,1.5)];fx(kukre(1,.5),s(168)-1.6);[fx(whoosh(.45,.5),s(168)+d+.4) for d in (-1.4,.1,1.5)]
[(fx(whoosh(.6,.28),s(169)-.1+i*.62),fx(zap(.18,.18),s(169)+.1+i*.62)) for i in range(3)];fx(kirik(.6),s(170)-.1);fx(tin(82,.5,2.6),s(170)+.1);fx(tin(147,.45,1.8),s(172)-.2);fx(clank(.3),s(172)+.2)
fx(whoosh(1.1,.5),TRA-.1);fx(slide_up(.4,.7),TRA);[fx(whoosh(.5,.22),TRA+.35+i*.3) for i in range(int((SAK-TRA-.4)/.3))];fx(slide_down(.4,.5),SAK-.5);fx(tik(3,.8),SAK);fx(boom(2.4),SAK);fx(noise(.25,700,9000)*np.exp(-_t(.25)*26)*1.8,SAK);st('hit',SAK,.5);fx(kirik(.8),SAK+.05);fx(balina(1.6,.5,130),SAK+.5);fx(slide_down(.25,.9),SAK+.4)
fx(balina(1.8,.3,120),s(175)+1.6);fx(thud(.5),s(176)-.4);fx(thud(.5),s(176)-.15);[fx(bip(880,.2,.07),s(177)+.3+i*.35) for i in range(4)];fx(tik(1.8,1),KL7);fx(clank(.9),KL7+.02);fx(clank(.7),KL7+.42);fx(tik(.9),KL7+.66);fx(gicir(.7,.6),KL7+.1);fx(sparkle(.4),KL7+.2);kos(KC7,t8-.05,.3)
# 8 SEN BENİM GÖLGEMSİN
fx(gicir(.5,.4),TCK-.15);fx(tik(1.2,.8),TCI+.06);fx(sparkle(.22),TCI+.34);kos(TCK,TCI,.3);fx(whoosh(.5,.3),s(179)-.25);solun(t8+1,s(188),.28);adim(s(180)+.6,.6);fx(balina(1.5,.3,110),e(181)+.02);fx(tin(131,.35,2.4),e(183));fx(sparkle(.25),s(185)+1.1);fx(tin(784,.3,1.4),wd(186,3));fx(tin(1047,.3,1.6),wd(186,3)+.14);fx(tin(98,.5,3),s(188)-.2);fx(tin(392,.3,2),e(188)-.2)
[fx(pop(.12),q) for q in (s(189)+1,s(191)+.7,s(195)+1.2,s(196)+1,s(196)+2.1)];fx(tin(523,.3,2.4),s(191)+.3);fx(bonk(.35),e(194)+.05);fx(tin(392,.3,2),e(197)-.1)
fx(whoosh(.35,.9),SRL-.1);fx(balina(1.6,.28,260),SRL+.2);fx(sparkle(.55),SRL+.75);fx(tada(.35),SRL+.8);[fx(tin(784+131*(i%4),.2,1),SRL+.9+i*.24) for i in range(9)];fx(sparkle(.45),SRL1);fx(sonme(.3),SRL1-.2);fx(sparkle(.5),s(199)+.4);fx(slide_up(.3,.8),s(199)+.3)
# 9 HALKA
fx(slide_up(.5,max(.5,GDG1-GDG)),GDG);fx(sparkle(.55),GDG+.2);fx(tin(523,.5,2.4),GDG1);fx(tada(.35),GDG1);kus(GDG1+.5,s(206),.03);fx(boom(1.4),HL9);fx(tin(392,.5,2.4),HL9);fx(tin(784,.4,2.6),HL9+.08);fx(sparkle(.55),HL9+.05);fx(roket(max(1,HL1+1.6-HL9),.12),HL9+.2)
ka=next(w for w in WN if w['id']=='KA');[fx(tick(.3 if q<s(207) else .55),q) for q in np.arange(ka['a']+.4,HL1+1.4,1)];fx(clank(.6),s(202)+2.6);fx(bip(196,.3,.3),s(202)+2.6);fx(tin(131,.35,2.2),s(204)-.2);fx(tin(196,.3,2.2),s(206)-.2);fx(alarm(1.2,.18),s(207)-.2)
fx(slide_up(.45,.6),RZ0-.1);pervane(RZ0,HL1+1,.6,21);fx(ruzgar(HL1-RZ0+1.2,1),RZ0);[(fx(whoosh(.6,.4),HL0+i*.3+.2),fx(squeak(.25),HL0+i*.3+.25),fx(pop(.6),HL0+i*.3+1)) for i in range(6)];fx(sonme(.8),ka['b']-.5);fx(boom(1),t9b-.25)
kus(t9b+.2,TKO,.05);[(fx(whoosh(.3,.3),t9b+.1+i*.17),fx(thud(.7),t9b+.77+i*.17),fx(boing(.22),t9b+.79+i*.17)) for i in range(6)];fx(ruzgar(2,.12),s(210)+.5);[fx(tin(1568+120*i,.35,.8),q) for i,q in enumerate((s(211)+.15,s(211)+.85,s(211)+1.5))];fx(tin(1175,.3,1.4),wd(211,4));fx(tin(110,.4,2.6),s(214)+.4);fx(roket(4,.07),s(215))
kos(TKO,TAT,.5);fx(whoosh(.9,.5),TAT);fx(slide_up(.35,.8),TAT);kos(YKL-.5,YKL-.15,.4);fx(whoosh(.5,.3),YKL-.25);fx(squeak(.5),YKL);fx(tik(1.4,1.2),YKL);st('hit',YKL,.3);fx(ruzgar(max(1,YUT1-YKL),.75),YKL);fx(roket(max(1,YUT1-YKL),.2),YKL);fx(gicir(1,.25),s(218)+.4)
fx(slide_up(.6,1.1),YUT);fx(whoosh(1.1,.8),YUT);fx(zip_(.5),YUT1-.3);fx(pop(.9),YUT1-.02);fx(boom(1),YUT1);fx(sparkle(.4),YUT1);fx(clank(1.1),ZG9);fx(bark(.5),ZG9+.45);fx(bark(.4,900),ZG9+.62);fx(clank(.5),ZG9+.9);kos(t9c-.7,t9c-.05,.3)
fx(boom(.7),t9c+.05);fx(whoosh(.5,.5),t9c);[(fx(thud(.9),q),fx(boing(.3),q+.02),fx(squeak(.3),q+.05)) for q in (t9c+.92,t9c+1.1)];kus(t9c+1.4,KRR-.2,.05);fx(tin(1175,.25,1.4),s(222)+.1);fx(zap(.3,.25),s(225)-.2);fx(tin(98,.5,2.8),e(225)-.4)
fx(sonme(.7),KRR);fx(ruzgar(5,.22),KRR);fx(tin(82,.5,3.4),KRR+.2);[tebesir(s(226)+i*.62,.13,.4) for i in range(7)];fx(tin(73,.6,3),s(227)-.35);fx(zap(.35,.2),e(227)+.05)
st('hit',tSON,.5);fx(boom(2),tSON);fx(tin(73,.9,3.5),tSON+.1);fx(balina(2.4,.3,90),tSON+.6);[tebesir(tSON+1.3+i*.24,.3,.2) for i in range(7)]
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
for a,b in [(s(23),e(23)),(s(140),e(140)),(s(223),e(223)),(s(225),e(225))]:gl[int(a*SR):int(b*SR)]=1
hS=hS*(1-.30*(1-np.cos(2*np.pi*62*tt))/2)+.34*np.roll(hS,d1)-.22*np.roll(hS,d2);hS=hS*(1-gl*.5*((tt*13)%1<.18));hS=oda(hS,.35,.10);hS*=np.sqrt((vS**2).sum()/((hS**2).sum()+1e-9))
vA=kat_('A');hA=oda(vA,1.5,.30);hA*=1.5*np.sqrt((vA**2).sum()/((hA**2).sum()+1e-9))
# son cümle: hikâyenin içinden değil, çok yakından ve karanlıktan
i7=int((s(227)-.1)*SR);dv=vA[i7:].copy();k=len(dv);alt=sosfilt(butter(2,900,'low',fs=SR,output='sos'),dv);dk=oda(dv+.5*alt*(.85+.15*np.sin(2*np.pi*31*tt[:k])),2.2,.40,90,4500);dk*=1.6*np.sqrt((dv**2).sum()/((dk**2).sum()+1e-9));hA[i7:]=dk
# gölge devi: Pıtır'ın sesi, hızı aynı, kalın ve yankılı (son sözleri daha yumuşak)
import subprocess
def kalin(p):subprocess.run(['ffmpeg','-v','error','-y','-i','voice_G.wav','-af',f'rubberband=pitch={p}:tempo=1:pitchq=quality','-ar',str(SR),'-ac','1','voice_Gk.wav'],check=True);x=rd('voice_Gk.wav')[:N];return np.pad(x,(0,N-len(x)))
vG=kat_('G');g1,g2=kalin(.60),kalin(.72);yum=np.zeros(N);yum[int((s(188)-.2)*SR):]=1;hG=g1*(1-yum)+g2*yum;alt=sosfilt(butter(2,500,'low',fs=SR,output='sos'),hG);hG=oda(hG+.5*alt,2.4,.42,80,4200);hG=hG+.9*sosfilt(butter(2,[650,3200],'band',fs=SR,output='sos'),hG);hG*=1.6*np.sqrt((vG**2).sum()/((hG**2).sum()+1e-9))
# beyaz dünya ve ayna odası: Öteki Pıtır'ın sesinde hafif yankı
vO=kat_('O');ek=np.zeros(N)
for a,b,q in ((t4d,t6,.35),(t5b,t5c,.9),(t5d,t5e,.7)):ek[int(a*SR):int(b*SR)]=q
yo=oda(vO,1.3,.30,300,5000);yo*=np.sqrt((vO**2).sum()/((yo**2).sum()+1e-9));hO=vO*(1-ek)+yo*ek
# kapının arkasında kalan Pıtır: duvarın öbür yanından gelen boğuk ses yalnız dışarıdaki çekimlerde
v=kat_('P')+kat_('H')+kat_('T')+kat_('B')+hO+hG+hS+hA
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
BB=[0,t2,t2c,t3,t4,t4c,t4d,t5,t5b,t6,t6d,t7,PF0,TRA,t8,t9,RZ0,t9b,TKO,t9c,tSON,D];B=list(zip(BB[:-1],BB[1:]))
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
