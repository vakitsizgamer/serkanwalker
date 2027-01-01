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
KCG_=e(19)+.1;TNE=e(40)+.12;SAL=wd(72,8)-.12;CK0=CK[0]-.1
M=[('gizem',.25,s(1)-.1,76,52,1.1),('happy',s(1)-.05,s(2)-.1,112,64,.7),('sneaky',s(2),s(4)-.25,98,59,.8),('gizem',s(4)-.15,s(5)-.2,66,51,1.15),('sneaky',s(5)-.1,TIK0-.1,100,57,.75),('tense',TIK0+.3,s(7)-.6,104,53,1),('epik',CTL+.15,PRC0-.1,132,55,.95),('gizem',PRC0,s(9)-.15,80,57,.95),('tense',s(9)-.05,tBAS-.1,88,51,1),('gizem',tBAS,t2-.1,60,49,1.1),
('sneaky',t2,s(12)-.25,104,58,.9),('march',s(12)-.15,s(13)-.2,132,60,.8),('huzun',s(13)-.1,s(15)-.3,72,60,.95),('tense',s(15)-.2,BKN-.1,88,52,1.05),('gizem',BKN,KRY0-.02,52,46,1.1),('tense',KRY0+1.3,s(17)-.2,72,48,1.1),('epik',s(17)-.1,KRY1-.1,120,50,.95),('gizem',KRY1+.4,s(19)-.2,56,47,1.2),('tense',s(19)-.1,KCG_-.05,116,52,1),('epik',KCG_,t3b-.05,156,57,1.15),('epik',t3b,TUT_-.12,148,53,1.2),('huzun',TUT_+.7,t3c-.1,66,60,1.05),('march',t3c,KPT-.05,156,60,.9),
('gizem',t4+.3,s(25)-.3,66,55,.9),('gizem',s(25)-.2,s(26)-.2,74,57,.95),('sneaky',s(26)-.1,s(29)-.5,96,58,.75),('kesif',t4m-1.9,t4n-.1,92,60,.95),('gizem',t4n,s(32)-.2,70,54,1),('march',s(32)-.1,s(33)-.2,120,62,.8),('gizem',s(33)-.1,s(34)-.1,66,53,1),('sneaky',s(34),s(35)-.2,92,57,.75),('march',s(35)-.1,s(37)-.2,112,58,.8),('sneaky',s(37)-.1,t5-.1,104,57,.85),
('gizem',t5,s(40)-.2,64,50,1.1),('tense',s(40)-.1,TNE-.02,96,50,1.1),('happy',s(41)-.2,s(43)-.3,104,62,.7),('sneaky',s(43)-.2,t5g-.1,108,57,.9),('sneaky',t5g+.2,t6c-.1,88,56,.75),('tense',t6c,t5r-.1,100,52,1),('gizem',t5r,s(49)-.3,60,49,1.1),('kesif',s(49)-.2,s(51)-.5,76,58,1),('tense',s(51)-.3,s(52)-.1,84,47,1.15),('epik',s(52)-.05,t6-.05,160,57,1.1),
('epik',t6,s(54)-.2,140,54,1.1),('huzun',s(54)-.1,ITM-.1,62,57,1.15),('epik',KIR+.9,TUTK-.15,152,53,1.2),('tense',TUTK+.3,CK0-.1,112,51,1.05),('epik',CK0,CKS-.05,148,57,1.2),('zafer',CKS+.3,s(61)-.2,104,60,.9),('happy',s(61)-.1,t7-.1,108,62,.7),
('sneaky',t7,t7a-.1,104,58,.75),('tense',t7a,s(66)-.2,96,52,.95),('gizem',s(66)-.1,s(67)-.1,72,55,1),('kesif',s(67),s(69)-.2,96,60,.95),('epik',s(69)-.1,t7b-.1,140,55,1),
('gizem',t7b,s(71)-.2,70,59,1),('happy',s(71)-.1,SAL-.1,108,64,.7),('gizem',SAL+.1,s(74)-.1,54,49,1.2),('huzun',s(74),s(76)-.2,60,57,1.15),('gizem',s(76)-.1,s(78)-.2,58,50,1.15),('tense',s(78)-.1,CTA-.1,100,52,1.05),('epik',CTA+.3,s(81)-.2,144,55,1),('kesif',s(81)-.1,s(82)-.2,108,62,.9),('happy',s(82)-.1,t8-.1,120,64,.75),
('kesif',t8,KPA-.1,76,55,1.15),('gizem',KPA+.3,s(85)-.2,56,48,1.2),('tense',s(85)-.1,s(86)-.2,88,51,1),('huzun',s(86)-.1,ADM-.1,66,60,1.05),('kesif',ADM+.05,t8b-.1,100,62,1.05),('gizem',t8b,s(92)-.2,60,50,1.15),('sneaky',s(92)-.1,s(93)-.3,100,58,.8),('tense',s(93)-.2,s(95)-.2,120,52,1.1),('kesif',s(95)-.1,DOS-.1,96,60,1),('zafer',DOS+.1,t8c-.1,120,62,.9),
('gizem',t8c,s(97)-.2,56,48,1.15),('huzun',s(97)-.1,s(101)-.2,64,58,1.15),('kesif',s(101)-.1,s(102)-.5,112,62,1.05),('zafer',GNS+.05,t9-.1,132,60,1),
('epik',TVN+.4,DON-.05,152,53,1.2),('gizem',DON+.6,ORM-.1,60,52,1.15),('kesif',ORM,ORM1-.05,120,62,1.15),('happy',s(107)-.1,s(108)-.1,108,64,.7),('tense',s(108),s(109)-.05,120,53,.9),('sneaky',s(109),s(110)-.6,100,60,.7),('tense',s(110)-.4,s(112)-.3,92,51,1.05),('kesif',s(112)-.2,KZL-.05,108,62,1),('tense',KZL,AL1-.35,136,50,1.1),('zafer',s(114)-.1,s(115)-.75,120,62,.8),('epik',s(115)-.6,t9s-.05,152,54,1.15),('tense',t9s,s(117)-.3,108,51,1.1),('huzun',s(117)-.1,PTL-.05,54,50,1.1),
('epik',PTL+.8,s(119)-.4,136,50,1.1),('huzun',s(119)-.2,s(121)-.2,60,55,1.15),('kesif',s(121)-.1,s(122)-.1,66,57,1.05),('tense',s(122),tm1-.05,84,52,.9),('kesif',tm1,s(124)-.2,84,60,1.1),('sneaky',s(124)-.1,s(125)-.2,88,57,.7),('huzun',s(125)-.1,s(126)-.2,60,57,1.1),('gizem',s(126)-.1,s(128)-.1,56,46,1.25),('tense',s(128),s(130)-.2,76,50,1),('huzun',s(130)-.1,tm3-.05,64,60,1.15),('huzun',tm3,s(132)-.2,76,64,1.2),('gizem',s(132)-.1,HCL-.05,52,48,1.2),
('tense',HCL+.4,t11b-.05,104,49,1.15),('epik',t11b,s(139)-.2,144,52,1.15),('huzun',s(139)-.1,s(140)-.1,72,57,1.05),('epik',s(140),s(141)-.3,132,55,1.2),('huzun',s(141)-.2,s(142)-.05,60,57,1.15),('kesif',s(142),t12u-.05,84,60,1.1),('epik',t12u,BOL-.05,156,55,1.1),('huzun',BOL+.5,s(146)-.1,58,53,1.15),('kesif',s(146),t12w-.05,108,60,1.1),('tense',t12w,ELE-.05,144,52,1.15),('epik',ELE,PAR-.35,168,57,1.35),
('zafer',e(151)+.1,g6-.05,132,62,1.25),('gizem',g6+.2,g7-.05,60,57,.8),('kesif',g7,t14-.1,88,62,1.15),('zafer',t14,t13-.1,108,60,1.05),('huzun',t13,s(156)-.05,68,64,.95),('happy',s(156),s(158)-.2,108,62,.75),('kesif',s(158)-.1,s(160)-.1,84,60,1),('happy',s(160),s(161)-.2,112,62,.75),('huzun',s(161)-.1,s(163)-.15,64,62,1.15),('march',s(163)-.05,HVF-.05,128,60,1),('zafer',HVF+.05,s(164)-.1,136,62,1.2),
('gizem',s(164),PRB-.05,60,53,1.05),('tense',PRB+.2,s(165)-.2,72,50,.95),('gizem',s(165)-.1,s(166)-.1,54,46,1.25),('tense',s(166),s(167)-.35,104,49,1.05),('gizem',s(167)-.2,tSON-.08,50,44,1.25),('gizem',tSON+.35,D-.2,60,49,1.2)]
M=[(m,a,b,bp,k,g*(1.3 if t4<=a<t5-.2 else 1.22 if t7<=a<t7b-.2 else 1.12 if t7b-.1<=a<t8-.2 or t5<=a<t6-.2 else 1)) for m,a,b,bp,k,g in M]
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
def kubbe(t,v):fx(tin(392,v,1.2),t);fx(tin(1568,v*.5,.9),t+.02)
# ---------- bu filmin yeni sesleri ----------
def kalp(t,v=.6):fx(np.pad(boom(.55),(0,0))[:int(.35*SR)]*np.exp(-_t(.35)*9)*v*2,t);fx(boom(.4)[:int(.3*SR)]*np.exp(-_t(.3)*10)*v*2,t+.23)
def kagit(t,v=.3,d=.4):x=_t(d);fx(noise(d,1800,9000)*(.4+.6*np.abs(np.sin(2*np.pi*9*x+np.sin(x*31)*2)))*np.sin(np.pi*x/d)**.7*v,t)
def damla(t,v=.25,f=1500):
    for k,g in ((0,1),(.19,.4),(.38,.16)):x=_t(.12);fx(np.sin(2*np.pi*np.cumsum(f+900*x/.12)/SR)*np.exp(-x*34)*v*g,t+k)
def cingir(a,b,v=.05):# uzak yılbaşı zilleri
    q=a;k=0
    while q<b:fx(tin(2637+(k%3)*392,v*(1 if k%4==0 else .55),.25),q);q+=.25;k+=1
def dino(t,v=.3):x=_t(.42);f=520+260*np.sin(np.pi*x/.42)-120*x;fx(np.sin(2*np.pi*np.cumsum(f)/SR)*(.75+.25*np.sin(2*np.pi*34*x))*np.sin(np.pi*x/.42)*v,t)
def rad(t0,t1):telsiz(t0-.16);fx(noise(.2,900,5200)*np.exp(-_t(.2)*12)*.28,t1+.04)
def havai(t,v=.8,i=0):# havai fişek: ıslık, patlama, çıtırtı
    x=_t(.35);fx(np.sin(2*np.pi*np.cumsum(700+2600*x/.35)/SR)*np.sin(np.pi*x/.35)*.12*v,t);fx(boom(1.25*v),t+.35);fx(noise(.16,500,9000)*np.exp(-_t(.16)*28)*v,t+.35)
    r=np.random.default_rng(40+i);[fx(noise(.03,2500,11000)*np.exp(-_t(.03)*90)*v*.35*(1-u),t+.5+u*.9) for u in np.sort(r.random(22))]
def alkis(a,b,v=.25):
    r=np.random.default_rng(int(a));n=int((b-a)*42)
    for u in r.random(n):fx(noise(.045,900,6500)*np.exp(-_t(.045)*70)*v*(.4+.6*r.random())*min(1,(1-u)*4),a+u*(b-a))
def yank(t,v,f=98):fx(tin(f,v,3),t);fx(balina(1.8,v*.3,f*1.1),t+.05)
def saatler(a,b,v=.07):[fx(tick(v*(1 if k%2 else .7)),q) for k,q in enumerate(np.arange(a+.3,b-.2,1.))]
def magara(a,b,v=.05):
    fx(ruzgar(b-a,v),a);[damla(q,.13,1300+170*((i*5)%4)) for i,q in enumerate(np.arange(a+1.1,b-.5,2.7))]
def yikim(t,v,d=1.6):fx(boom(1.9*v),t);fx(roket(d,.45*v),t);fx(gicir(min(1.3,d),.4*v),t+.05);[fx(kirik(.5*v),t+.06+i*.17) for i in range(5)]
# geçişler
for b in (tBAS,t2,t4m,t4n,t7,t7b,t8,t8a,t8b,t8c,t9,t13,t14):fx(whoosh(.3,.45),b-.24)
for b in (t6c,t5r,t7a,t7c,t7d,t7e,t7f,t7g,t9r,t9s,t9k,t12r,t12s,t12k,t12u,t12v,t12w,t12x,g1,g2,g3):fx(whoosh(.16,.28),b-.14)
# sayaç tıkları: ekranda görülen her saniye
for q in TCK:
    v=.42 if q<s(7)-1.8 else .16 if q<tBAS else .3 if q<t2 else .1 if q<t4 else 0
    if t7a<q<t7b:v=.12
    if AL1<q<s(117):v=.34
    if t12r<=q<ELE:v=.3
    if q>=ELE-.1:v=.75
    if v:fx(tick(v),q);fx(tik(v*.5,1.5),q)
# telsiz: konuşmanın başında ve sonunda cızırtı
[rad(s(n),e(n)) for n in TELS if n>35]
# 1 SAYAÇ
fx(boom(1.6),.02);st('hit',.03,.45);fx(tin(110,.6,3),.05);fx(sparkle(.4),.35);fx(gasp(.25),1.2);[fx(tin(55,.4,1.4),q) for q in (1.1,2.1)];cingir(s(1)-.2,TIK0-.4,.035);fx(squeak(.22),s(1)+.15);fx(pop(.25),s(3)+.2);yank(s(4)+2.3,.4);fx(tin(82,.4,2.4),t4s);fx(gasp(.25),e(4)+.1)
fx(boom(1.3),TIK0);fx(tin(98,.5,2.4),TIK0);[(fx(tik(.9,.7+.05*i),q),fx(sonme(.4),q+.02)) for i,q in enumerate(SNKL)];fx(sonme(1.1),SNKL[-1]+.12);fx(gasp(.3),SNKL[-1]+.25)
yikim(CTL,1,1.7);fx(kirik(1),CTL);[fx(tin(1760-150*i,.2,.7),CTL+.35+i*.21) for i in range(5)];fx(slide_down(.3,max(.8,PRC1-PRC0-.1)),PRC0);fx(tin(1047,.5,1.2),PRC1);fx(pop(.7),PRC1);fx(squeak(.3),PRC1+.05);fx(sparkle(.35),PRC1+.3);fx(pop(.35),CEP+.25);yank(s(9)+2.4,.35,82);fx(ruzgar(3,.35),tBAS-.2);fx(balina(2.2,.3,90),tBAS+.4)
# 2 YARATIKLAR VE DEV
for i,q in enumerate(YTK):
    a,d=q[4],q[5];fx(slide_down(.16,max(.5,d*.8)),a+.1)
    if q[3]:fx(boing(.45),a+d);fx(squeak(.4),a+d+.06);fx(squeak(.3),s(12)+.7);fx(squeak(.3),s(12)+2.0)
    else:fx(thud(.55),a+d-.1);fx(boing(.2+.03*(i%3)),a+d-.06)
fx(pop(.25),s(11)+.3);[fx(squeak(.1),s(13)+1.6+i*.5) for i in range(4)];kos(BKN-1.4,BKN-.3,.12);yank(BKN+.05,.55,82);solun(KRY0-.4,s(16),.3)
fx(roket(2.4,.6),KRY0);[(fx(boom(1.9),q),fx(gicir(.7,.4),q+.04)) for q in (KRY0+.55,KRY0+1.1)];fx(kukre(1.5,.22),KRY0+1.3);yank(s(16)-.1,.4,73);solun(s(16),KRY1,.22);fx(boom(1.9),KRY1);fx(gicir(.8,.5),KRY1+.05);fx(balina(1.8,.35,85),KRY1+.4);yank(TAM0,.5,65);solun(s(18),KCG_,.22);fx(gasp(.3),s(19)-.15)
kos(KCG_,t3b+1.1,.4);fx(alarm(1.2,.12),s(20)+.3);fx(roket(3.2,.4),ELU0);fx(gicir(1.4,.45),ELU0+.1);fx(whoosh(.7,.9),ELU0+.1);kos(t3b,s(21),.25);fx(squeak(.35),s(21)+2.1);fx(kirik(.9),DSP);fx(slide_down(.4,TUT_-DSP),DSP);fx(whoosh(.8,.35),TUT_-.3);fx(boom(1.6),TUT_);fx(clank(.6),TUT_);fx(tin(523,.55,2.4),TUT_+.03);fx(sparkle(.45),TUT_+.35);fx(balina(1.8,.25,150),wd(22,4))
kos(t3c,KPT-.4,.4);fx(gicir(.35,.5),KPT-.3);fx(boom(1.5),KPT);fx(clank(1.1),KPT);fx(tik(1.6,.6),KPT);fx(tin(1568,.2,.8),KPT+.05)
# 3 DÜKKÂN
for a,b in ((t4,t4m),(t4n,t5),(t7,t7a),(t7c,t7d),(t7f,t7g)):saatler(a,b)
[horla(q,.05) for q in (t4+2.2,s(26)+1,s(27)+3,s(34)+3.6,s(36)+.6)];fx(tin(131,.35,2),s(25)-.2);yank(s(25)+2.2,.3);fx(bonk(.25),e(26)+.05);fx(tin(1319,.25,.9),s(28)+.9)
kagit(HRT[0],.45,.6);kagit(HRT[1],.35);kagit(HRT[2]-.1,.3);kagit(t4m-.1,.45,.6);fx(sparkle(.3),t4m+.3);fx(balina(2,.2,140),t4m+.6);fx(pop(.4),wd(30,2)-.05);fx(tin(784,.3,1.2),wd(30,2));fx(tin(1047,.3,1.2),e(30)-.4);kagit(s(33)+.2,.25)
fx(pop(.35),TLA);fx(bip(1250,.3),TLT);telsiz(TLT+.1);kos(e(35)+.05,e(35)+1.7,.3);fx(tik(1.4,.7),e(35)+1.75);fx(gicir(.6,.5),MSA);fx(roket(.6,.25),MSA);fx(whoosh(.5,.5),HLC);fx(pof(.5),HLC+.2);fx(gicir(.5,.8),KPG);fx(clank(.9),KPG+.38);[(fx(boing(.25),q),fx(slide_down(.3,.8),q+.3),fx(whoosh(.4,.5),q+.35)) for q in (AT1,AT2)];fx(squeak(.35),AT2+.5)
# 4 TÜNEL
magara(t5,t6c);magara(t5r,t6);fx(thud(.6),t5+.05);yank(e(38)+.05,.35);yank(s(40)-.15,.45,73);fx(gasp(.3),e(40)+.05);dino(TNE+.05,.4);fx(boing(.3),TNE+.05);dino(s(41)+2.2,.22);fx(squeak(.25),s(42)+.1);dino(s(42)+2,.2);kagit(s(43)-.4,.3)
[(fx(whoosh(.35,.35),q-.1),fx(step_patter(.18,9,.12),q+.05)) for q in tp];fx(bonk(.5),t5g+.1);fx(tin(147,.3,1.4),s(44)-.2);kagit(s(45)+2.1,.35);fx(slide_down(.18,.7),e(45)-.3);fx(bonk(.25),e(46)+.05)
fx(ruzgar(t5r-t6c,.14),t6c);yank(s(48)+.6,.45,73);fx(sparkle(.22),s(49)-.8);fx(balina(1.8,.18,150),s(49)+3);fx(tin(196,.3,2),e(50)-.2);adim(s(51)-1.0,.7);adim(s(51)-.35,.9);solun(s(51)-.2,s(52),.35);adim(e(51)+.05,.8);kos(s(52)+.2,t6+1.3,.4);fx(bark(.35),s(52)+.6)
# 5 KÖPRÜ
fx(ruzgar(t6b-t6,.16),t6);[fx(gicir(.5,.28+.04*(i%3)),t6+.4+i*1.15) for i in range(12)];[fx(kirik(.28),s(53)-.2+i*.9) for i in range(8)];fx(tin(131,.3,2),s(54)-.2)
fx(whoosh(.7,.4),ITM-.05);fx(pop(.6),ITM+.02);fx(slide_up(.3,.55),ITM);fx(thud(.9),ITM+.62);yikim(KIR,1.05,1.5);fx(clank(.5),KIR+.05);fx(slide_down(.5,ASL-KIR+.1),KIR+.12);fx(gasp(.35),KIR+.3);st('hit',KIR+.02,.35);fx(gicir(.5,.5),ASL)
fx(pop(.9),TUTK);fx(thud(.8),TUTK);fx(tin(784,.45,1.8),TUTK+.02);[fx(gicir(.4,.3),TUTK+1+i*1.6) for i in range(5)];fx(squeak(.3),s(59)+.1);fx(bark(.4),wd(59,6)-.1);dino(wd(59,7),.35)
for i,q in enumerate(CK):fx(gicir(.5,.5),q);fx(squeak(.35),q+.05);fx(slide_up(.22+.05*i,.45),q);fx(roket(.4,.2),q)
fx(whoosh(.6,.4),CKS-.3);fx(thud(1.1),CKS);fx(boing(.4),CKS+.03);fx(pof(.8),CKS);fx(tada(.22),CKS+.35);fx(pop(.25),s(61)+1.6);fx(bonk(.35),e(62)+.05);fx(bark(.25,900),e(62)+.25)
# 6 TAMİR Mİ EDİYOR?
[fx(clank(.4),s(63)+d) for d in (-.35,.75,1.9)];kagit(s(63)+.3,.3);fx(tin(1319,.3,.7),s(63)+1.9);fx(ruzgar(t7c-t7a,.14),t7a);yank(s(64)+3.6,.25);fx(balina(t7f-t7e,.35,130),t7e);[fx(tin(784+147*i,.25,1.2),t7e+.8+i*.45) for i in range(6)];fx(tik(1.2,.9),t7e+1.6);fx(sparkle(.3),t7e+2.2);fx(tin(98,.4,2.2),e(67)-.2);fx(gasp(.2),s(68)-.1);fx(zap(.8,.3),e(69)-.5);fx(noise(1.1,900,7000)*np.exp(-_t(1.1)*3)*.35,e(69)-.1)
# 7 AYNALAR
magara(t7b,t8,.035);[fx(tin(1568+262*(i%4),.13,1.6),t7b+.3+i*.7) for i in range(6)];fx(sparkle(.3),t7b+.2);fx(boing(.35),wd(72,1)-.05);[fx(boing(.12+.02*i),wd(72,1)+.12+i*.09) for i in range(4)];fx(pop(.25),wd(72,5));fx(don(.3),SAL);yank(SAL+.05,.45,73);[damla(s(74)+2.6+i*.9,.2,1900) for i in range(3)];fx(tin(98,.4,2.6),s(75)+.9);fx(balina(2.4,.25,120),s(75)+2.2);[fx(kirik(.18),s(76)+.3+i*.5) for i in range(3)];fx(balina(2.2,.2,180),s(76)+2);yank(e(77)-.7,.5,65)
fx(zap(.4,.35),CTA);fx(sonme(.8),CTA);fx(don(.4),CTA+.05);[fx(kirik(.55+.1*(i%3)),AYK+.3+i*.62) for i in range(12)];fx(bark(.55),s(81)+.25);fx(bark(.45,900),s(81)+.5);fx(bark(.4),s(81)+2.2);fx(tin(1047,.3,1.4),wd(81,6) if len(L[80]['w'])>6 else e(81)-.6);fx(bark(.35,900),e(82)-.4);kos(KC7,t8+.05,.35);[fx(kirik(.7),KC7+.1+i*.22) for i in range(3)]
# 8 ÜÇ SINAV
magara(t8,t8a,.05);fx(tin(98,.6,3.2),t8+.1);fx(tin(147,.4,3),t8+.3);fx(gasp(.2),t8+.5);fx(gicir(1.4,1),KPA);fx(roket(2.2,.6),KPA);fx(boom(1.6),KPA+.1);fx(boom(1.2),KPA+1.5);fx(ruzgar(t8b-t8a,.3),t8a);fx(gasp(.25),t8a+.2);damla(t8a+2,.2,900)
w87=L[86]['w'];[fx(tin(523*2**(k/6),.35,.8),w87[len(w87)-3+k][0]) for k in range(3)];fx(tin(659,.6,2),ADM);fx(sparkle(.4),ADM);NO=[0,2,4,7,9,12,14,16,19,21,24,26,28,31]
[(fx(tin(523.25*2**(NO[i%14]/12),.26,.9),ADM+.45+i*.45),fx(thud(.2),ADM+.45+i*.45)) for i in range(int((t8b-ADM-.5)/.45))];fx(bonk(.22),e(90)+.05)
fx(boom(1.3),t8b+.05);yank(t8b+.3,.45);fx(ruzgar(t8c-t8b,.1),t8b);[fx(tin(2093,.12,.7),s(91)+2.9+i*.12) for i in range(2)];fx(clank(.6),s(92)+.15);[fx(tin(1760+220*(i%3),.2,.35),s(92)+.3+i*.07) for i in range(6)];fx(tin(98,.45,2.4),e(93)-.2);yikim(KUC,1,1.4);fx(sonme(.6),KUC);fx(gasp(.3),KUC+.3);fx(squeak(.35),s(94)-.1)
fx(boom(1),DOS);st('fanfare',DOS+.02,.4);fx(sparkle(.6),DOS);fx(roket(.8,.35),DOS);fx(clank(.8),DOS+.7);yank(t8c+.2,.5,73);fx(roket(max(1,GNS-t8c),.05),t8c);fx(bonk(.2),e(98)+.08);fx(tin(262,.3,2.2),s(100)-.15);fx(boom(1.2),GNS);fx(tada(.35),GNS+.05);fx(sparkle(.6),GNS+.1);fx(gicir(.7,.5),GNS);[fx(whoosh(.35,.4),KS3+i*.13) for i in range(4)];[fx(pop(.4),KS3+.5+i*.13) for i in range(4)]
# 9 BEKLENMEYEN GÜÇ VE TAŞ
yikim(TVN,1.1,2);fx(slide_down(.35,1.6),TVN+.4);[fx(thud(.5),TVN+1+i*.4) for i in range(4)];fx(gasp(.35),s(104)-.1);kos(s(104)-.2,s(104)+.5,.3);fx(don(.7),DON);fx(boom(1.3),DON);fx(tin(110,.6,3.2),DON+.03);st('rise',DON+.05,.25);fx(balina(ORM-DON,.18,200),DON+.4);[fx(tin(1047+131*(i%5),.12,1.4),DON+.6+i*.55) for i in range(9)]
[(fx(whoosh(.3,.45),ORM+k*.16+.35),fx(tik(1.1,.8+.05*k),ORM+k*.16+max(.9,ORM1-ORM-1.3)),fx(tin(784*2**([0,2,4,7,9,12,14][k]/12),.32,1.3),ORM+k*.16+max(.9,ORM1-ORM-1.3))) for k in range(7)];fx(tada(.3),ORM1);fx(sparkle(.55),ORM1);fx(clank(.8),ORM1-.05);fx(clank(.35),s(107)+3);fx(tin(98,.4,2),e(108)-.4)
[fx(zap(.16,.2),s(110)+d) for d in (.4,1.3,2.2,3.0)];fx(zap(.5,.35),e(110)-.1);fx(tin(131,.35,2.2),e(111)-.1);fx(sparkle(.45),s(112)-.35);fx(tin(784,.35,2),s(112)-.3);fx(alarm(1,.22),KZL);fx(boom(1.1),KZL);kos(AL0,AL0+.7,.25)
fx(boom(2.2),AL1);st('hit',AL1,.55);fx(tin(73,.75,3.4),AL1+.02);fx(sonme(.7),AL1+.1);fx(alarm(.8,.16),AL1+.25);fx(bip(196,.35,.35),e(114)+.15);yikim(s(115)-.55,.8,1.5);fx(ruzgar(t9s-t9r,.35),t9r);fx(kirik(.9),s(115)+2.6);fx(pop(.45),BLH);kagit(BLH+.1,.45,.6);fx(meow(.25,.5),BLH+.3);kagit(s(116)+3.4,.25);yank(e(116)-.6,.5,73);fx(tin(98,.6,3.2),s(117)-.3)
# 10 KORVAN
yikim(PTL,1.3,1.9);fx(boom(2.4),PTL);fx(kukre(1.4,.35),PTL+.25);[fx(boom(1.3),PTL+.45+i*.35) for i in range(2)];fx(boom(1.8),DIZ);fx(thud(1),DIZ+.05);fx(gicir(.8,.5),DIZ);fx(squeak(.3),s(118)-.25);solun(s(119)-.6,tm1,.16);[kalp(q,.5) for q in np.arange(s(119)+.2,s(120)-.2,1.15)];[kalp(q,.35) for q in np.arange(s(121)+4,s(122)-.3,1.2)];fx(tin(98,.4,2.6),s(120)-.1)
for a,b in ((tm1,tm1b),(tm2,tm2b),(tm3,tm3b),(tm4,tm4b)):fx(sparkle(.3),a);fx(whoosh(.3,.7),a-.35);fx(balina(1.5,.18,300),a+.05);fx(whoosh(.25,.5),b-.3)
fx(tik(1,.9),tm1+1.2);fx(tin(1047,.3,1.4),tm1+1.22);yank(e(123)-.5,.4);fx(bonk(.35),e(124)+.08);yank(s(126)+.9,.45,73);fx(ruzgar(tm2b-tm2+.3,.7),tm2);silinme(tm2,tm2b,.35);fx(boom(1),tm2);yank(e(127)-.5,.5,65);[fx(tin(784*2**(q/12),.22,1.2),tm3+.2+i*.4) for i,q in enumerate((0,4,7,12,11,7,4,7,9,12))];fx(tin(196,.35,2.4),e(131)-.3);fx(boom(1),tm4);yank(tm4+.5,.55,65);fx(sonme(.6),tm4+1.6)
# 11 HİÇLİK
fx(ruzgar(4.5,.8),HCL);silinme(HCL+.2,t11b,.4);fx(boom(1.8),HCL);yank(HCL+.1,.6,65);[fx(sonme(.45),s(134)+.4+i*.55) for i in range(4)]
for a,b in ((t11b,t12r),(t12k,t12u),(t12v,t12w),(t12x,g1),(g3,PAR)):fx(ruzgar(b-a+.2,.38),a);silinme(a,b,.2)
for a,b in ((t12r,t12s),(t12w,t12x),(g1,g2)):fx(ruzgar(b-a+.2,.45),a);silinme(a,b,.16)
for a,b in ((t12s,t12k),(t12u,t12v),(g2,g3)):fx(ruzgar(b-a+.2,.28),a);[fx(clank(.22),a+.5+i*.9) for i in range(int(b-a))]
fx(tin(392,.7,1.4),s(136)-.2);fx(zap(.5,.4),s(136)-.2);fx(boom(1.2),s(136)-.2);[fx(kirik(.4),s(139)+d) for d in (-.3,.8,1.6)];fx(boom(1.2),s(140)-.15);fx(tin(98,.45,2.8),s(140)-.1);[kalp(q,.4) for q in np.arange(s(141),s(143)-.6,1.05)];fx(tin(262,.3,2.4),s(142)-.1);fx(alarm(1,.16),s(143)-.2)
fx(kirik(1.3),BOL);fx(tin(1568,.5,2),BOL);fx(boom(1.3),BOL);fx(sonme(.8),BOL+.15);fx(gasp(.3),BOL+.3);[kalp(q,.35) for q in np.arange(s(145),s(146)-.3,1.5)];fx(kirik(.5),s(148)+.4);fx(sonme(.4),e(148)-.2)
fx(boom(1),ELE);fx(tin(523,.5,2.4),ELE);fx(tin(784,.4,2.4),ELE+.1);fx(sparkle(.45),ELE+.05);fx(roket(PAR-ELE,.4),ELE);st('drumroll',PAR-1.15,.35);x=_t(PAR-ELE-.1);fx(np.sin(2*np.pi*np.cumsum(180+1100*(x/x[-1])**2)/SR)*(x/x[-1])**1.6*.22,ELE);w150=L[149]['w'];[(fx(boom(1.5),q[0]),fx(tin(196,.4,1.2),q[0])) for q in w150]
fx(boom(1.3),PAR);fx(boom(2.6),e(151));fx(noise(.4,500,10000)*np.exp(-_t(.4)*12)*1.4,e(151)-.02);st('hit',e(151)-.02,.55);fx(tada(.5),e(151)+.1);fx(sparkle(.6),e(151));fx(whoosh(1,1),e(151)-.1);fx(tin(523,.6,3.4),e(151));fx(tin(1047,.4,3),e(151)+.05)
# 12 BİR SANİYE KALA
[(fx(tik(.8,.8+.04*i),g5+.02+i*.09),fx(tin(784*2**(NO[i%12]/12),.18,.8),g5+.02+i*.09)) for i in range(13)];fx(clank(1),g6+.15);fx(tin(392,.6,3),g6+.15);fx(tin(1319,.5,2.4),g6+.45);fx(sparkle(.35),KPY);fx(balina(2,.25,300),KPY);[kalp(KPV+i*.95,.75) for i in range(4)];fx(sparkle(.6),KPV);fx(boom(.8),KPV);fx(tin(659,.5,2.6),KPV+.03);[fx(tik(.6,1.2),s(152)+.3+i*.33) for i in range(4)]
kus(t14+.2,t13-.5,.045);fx(tin(1047,.4,1.6),e(153)-.6);fx(tada(.35),s(154)-.7);alkis(t14b+.2,s(155)-.8,.2);fx(clank(.7),s(154)+.1);cingir(t13,YLD0-.4,.022);fx(squeak(.2),s(155)-.15);horla(s(156)+3.6,.07);fx(purr(.12,1.2),e(156)-.8)
[(fx(slide_up(.17,1.7),s(157)-.6+d+.5),fx(sparkle(.22),s(157)-.6+d+2.6),fx(squeak(.14),s(157)-.6+d+.2)) for d in (0,.35,1.05,1.4)];fx(squeak(.3),e(157)-.5);fx(tin(784,.25,1.4),s(158)+.3);fx(whoosh(.45,.5),e(160)+.05);fx(pop(.6),e(160)+.77);fx(tin(1175,.3,1),e(160)+.8);fx(tin(262,.3,2.6),s(161)-.1);fx(sparkle(.25),s(161)+2.3)
fx(balina(2.4,.35,220),YLD0);fx(slide_up(.25,2.2),YLD0+.2);fx(sparkle(.6),YLD0+.1);[fx(tin(784*2**(NO[i]/12),.2,1.2),YLD0+.3+i*.24) for i in range(10)];fx(tin(2093,.6,3),YLD1);fx(tin(1568,.4,3),YLD1+.06);fx(sparkle(.5),YLD1);alkis(s(163)-.1,SY3[0]-.1,.1)
[(fx(boom(1.3),q),fx(tin(523*2**(i/6),.6,1.1),q),fx(pop(.5),q)) for i,q in enumerate(SY3)];st('fanfare',HVF,.45);fx(boom(1.6),HVF);alkis(HVF+.1,s(164)+.4,.3);cingir(HVF+.1,s(164),.07);fx(tada(.35),HVF+.15);fx(bark(.35),HVF+.5);dino(HVF+.8,.3)
for i in range(8):
    q=HVF+(i*.12 if i<3 else .35+i*.22)
    while q<t13d-.6:havai(q,.75 if q<s(164)-.4 else .22 if q<s(165)-.3 else .1,i);q+=2.2
# 13 SIRA SENDE
yank(s(164)-.25,.4,82);fx(tin(131,.4,2.6),wd(164,2));fx(pop(.7),PRB);fx(tin(1047,.45,1.8),PRB+.02);fx(sparkle(.3),PRB+.2);fx(sonme(.5),s(165)-.5);yank(s(165)-.2,.6,65);fx(ruzgar(t13e-t13d,.4),t13d);fx(boom(1.3),t13d);fx(balina(2,.3,75),t13d+.2);yank(GZA,.6,73);fx(gasp(.4),e(165)+.05);fx(tin(82,.5,2.6),s(166)+.8);fx(boom(1),t13f);fx(ruzgar(tSON-t13f,.35),t13f);[kalp(q,.55) for q in np.arange(t13f+.35,tSON-.3,1.0)];yank(s(167)-.35,.6,55)
st('hit',tSON,.6);fx(boom(2.4),tSON);fx(tin(73,.9,3.6),tSON+.05);fx(balina(2.4,.3,80),tSON+.6);fx(tick(.5),tSON+1.3);fx(tick(.5),tSON+2.3);fx(tick(.5),tSON+3.3)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x
from scipy.signal import butter,sosfilt,fftconvolve
import subprocess,os
def bnd(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def oda(x,sn,isl,bas=300,ust=6000):# yankı: üstel sönen gürültü ile evrişim
    r=np.random.default_rng(7);t=_t(sn);h=bnd(r.standard_normal(len(t))*np.exp(-t*6.5/sn),bas,ust);h/=np.sqrt((h**2).sum());return x+isl*fftconvolve(x,h)[:len(x)]
def kat_(k):x=rd(f'voice_{k}.wav')[:N];return np.pad(x,(0,N-len(x)))
esit=lambda y,x,k=1:y*k*np.sqrt((x**2).sum()/((y**2).sum()+1e-9))
def perde(k,p):# süre değişmeden kalınlaştırma
    c=f'voice_{k}k.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'voice_{k}.wav','-af',f'rubberband=pitch={p}:tempo=1:pitchq=quality','-ar',str(SR),'-ac','1',c],check=True);x=rd(c)[:N];return np.pad(x,(0,N-len(x)))
def maske(P,k=.05):
    m=np.zeros(N)
    for a,b in P:m[max(0,int(a*SR)):int(b*SR)]=1
    n=int(k*SR);return np.convolve(m,np.ones(n)/n,'same')
# KORVAN: biraz daha kalın, taş gövde yankısı; tapınaktan gelen sesi ve uzaktan gelişi daha yankılı
vK=kat_('K');gK=perde('K',.88);alt=sosfilt(butter(2,420,'low',fs=SR,output='sos'),gK);gK=gK+.35*alt+.75*bnd(gK,650,3200)
yakin=oda(gK,1.3,.20,150,4500);uzak=oda(gK,2.6,.50,150,4200);mU=maske([(s(n)-.1,e(n)+2) for n in (18,51,84,91,93,96,102)]);hK=esit(yakin*(1-mU)+uzak*mU,vK,1.35)
# KÖTÜ POFİ: aynı ses, daha kalın ve çift; soğuk yankı
vE=kat_('E');gE=perde('E',.84);d1=int(.017*SR);gE=gE+.35*np.roll(gE,d1)+.4*bnd(gE,700,3400);hE=esit(oda(gE,2.2,.38,120,4500),vE,1.45)
# TELSİZ: konuşan ekranda değilse dar bantlı ve cızırtılı
vB,vH=kat_('B'),kat_('H');yer=lambda t:[q[1] for q in SETS if t>=q[0]-1e-6][-1].split('(')[0]
def tel(x,k,ev):
    P=[]
    for n in TELS:
        if L[n-1]['who']!=k or n<=35:continue
        for t in np.arange(s(n),e(n),.05):
            if yer(t+.02) not in ev:P.append((t-.03,t+.08))
    m=maske(P,.02);r=np.tanh(bnd(x,420,3100)*4)/3.2;r=r+.012*bnd(np.random.default_rng(5).standard_normal(N),900,4200)*(np.abs(r)>.004);r=r*np.sqrt((x**2).sum()/((r**2).sum()+1e-9))*1.05;print('telsiz',k,'%.1f sn'%(m.mean()*D));return x*(1-m)+r*m
hB=tel(vB,'B',('cati','dukkan','meydan'));hH=tel(vH,'H',('dukkan','meydan'))
# tapınak, tünel ve ayna: hafif oda yankısı
vP,vT=kat_('P'),kat_('T');mY=maske([(a,b) for a,b in ((t5,t6c),(t5r,t6b),(t7b,t9r),(t9k,t12r),(t12k,t12u),(t12v,t12w),(t12x,g1),(g3,g5),(g7,t14))],.1)
def oy(x):y=esit(oda(x,.9,.16,300,5000),x);return x*(1-mY)+y*mY
v=oy(vP)+oy(vT)+hB+hH+hK+hE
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
BB=[0,t2,t3b,t4,t5,t6,t7,t7b,t8,t8b,t8c,t9,AL1,t11,HCL,t12u,ELE,PAR,t14,t13,HVF,t13c,tSON,D];B=list(zip(BB[:-1],BB[1:]))
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()

