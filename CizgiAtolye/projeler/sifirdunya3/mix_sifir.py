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
M=[('tense',0,KIR-.05,132,53,1.05),('gizem',KIR+.5,YUM-.05,84,54,.9),('epik',SIM,s(13)-.2,146,57,1.25),('gizem',s(13)-.1,DUM-.05,76,55,1),('zafer',DUM+.3,s(18)-.2,116,62,.9),('happy',s(18)-.1,s(20)-.2,116,62,.75),('gizem',s(20)-.1,KUKC-.1,88,58,.8),('zafer',KUKC,s(23)-.2,108,60,.72),('happy',s(23)-.1,s(24)-.2,108,62,.75),('gizem',s(24)-.1,t2-.1,76,58,.8),
('kesif',t2,s(28)-.2,104,62,.9),('sneaky',s(28)-.1,t2c-.1,92,58,.75),('epik',t2c,t2e-.1,140,57,1.1),('happy',t2e,s(34)-.2,112,62,.7),('sneaky',s(34)-.1,KTB-.1,100,57,.85),('march',KTB,t2g-.1,160,57,1.1),('huzun',t2g,t3-.1,66,60,1),
('sneaky',t3,PERB-.1,96,60,.7),('kesif',PERB,t3b-.1,104,62,1.25),('zafer',t3b,s(43)-.2,112,62,.8),('sneaky',s(43)-.1,s(45)-.6,100,60,.75),('epik',s(45)-.5,s(46)-.2,118,57,.9),('happy',s(46)-.1,SAC-.2,112,62,.75),('sneaky',SAC-.1,s(52)-.2,96,60,.8),('huzun',s(52)-.1,s(56)-.3,66,58,.95),('gizem',s(56)-.2,s(57)-.2,72,60,.7),('huzun',s(57)-.1,s(59)-.2,72,62,1),('happy',s(59)-.1,t4-.1,116,64,.8),
('gizem',t4,s(65)-.2,80,55,1),('happy',s(65)-.1,s(66)-.1,112,62,.7),('tense',s(66),s(67)-.2,88,52,.95),('gizem',s(67)-.1,s(70)-.2,72,53,1.05),('march',s(70)-.1,s(73)-.2,126,60,.95),('sneaky',s(73)-.1,s(75)-.2,110,58,.8),('tense',s(75)-.1,KAFA-.05,104,55,.9),('zafer',KAFA+.35,s(78)-.2,124,62,1),('kesif',s(78)-.1,ORS[0]-.35,88,60,.8),('march',ORS[0]-.25,KSY-.05,132,57,1.1),('zafer',KSY,t4d-.1,116,62,1),('happy',t4d,HIC-.15,118,62,.8),('sneaky',HIC+.4,s(88)-.2,120,60,.8),('zafer',s(88)-.1,t4e-.1,108,60,.8),
('kesif',t4e,s(92)-.3,96,64,.95),('sneaky',s(92)-.2,s(94)-.2,88,57,.8),('gizem',s(94)-.1,GOZ-.1,72,54,1),('tense',GOZ,s(99)-.2,112,52,1.15),('gizem',s(99)-.1,t5f-.1,66,53,1),('sneaky',t5f,KAPC-.1,76,55,.95),('kesif',KAPC,t5g-.1,84,62,.8),('gizem',t5g,s(108)-.2,60,50,1.1),('tense',s(108)-.1,s(110)-.2,84,51,1),('huzun',s(110)-.1,s(112)-.2,64,57,1),('epik',s(112)-.1,s(114)-.2,108,55,.95),('tense',s(114)-.1,s(118)-.2,80,53,.85),('gizem',s(118)-.1,t5m-.1,70,57,.9),('kesif',t5m,s(123)-.2,84,64,.85),('huzun',s(123)-.1,SARL-.1,64,60,1.1),('zafer',SARL,t6-.1,92,62,.95),
('kesif',t6,s(130)-.2,80,60,.95),('huzun',s(130)-.1,s(132)-.2,66,58,1),('sneaky',s(132)-.1,s(133)-.2,96,62,.6),('gizem',s(133)-.1,s(139)-.2,74,53,1.05),('zafer',s(139)-.1,s(141)-.1,96,62,.9),('gizem',s(141),s(142)-.2,60,50,1.05),('happy',s(142)-.1,s(144)-.2,100,62,.7),('sleepy',s(144)-.1,s(149)-.2,62,60,1.05),('sneaky',s(149)-.1,BAT1-.1,104,58,.8),
('tense',BAT1,s(154)-.2,116,52,1.2),('epik',s(154)-.1,s(156)-.1,138,53,1.1),('march',s(156),DKB-.05,140,57,1.1),('epik',DKB,s(159)-.2,150,57,1.25),('zafer',s(159)-.1,s(160)-.1,128,62,1.05),('march',s(160),BOO-.15,150,60,1),('epik',HIK,s(163)-.2,156,58,1.25),('zafer',s(163)-.1,ITM-.1,126,62,1),('epik',ITM,s(166)-.1,152,55,1.2),('sneaky',s(166),BAS-.05,132,58,.9),('march',DON0,DON1,176,57,1.25),('happy',DON1+.1,HAL-.1,120,64,.85),('kesif',HAL,KAPT-.7,112,62,1.15),('epik',KAPT-.6,s(177)-.2,150,53,1.25),('tense',s(177)-.1,SES-.1,100,50,1.2),('gizem',SES+.2,t8-.1,70,57,1),
('tense',t8,s(184)-.2,92,52,1.1),('huzun',s(184)-.1,s(185)-.1,64,60,1.1),('epik',s(185),KES-.05,160,57,1.35),('huzun',YAKA+.5,s(189)-.2,60,57,1.1),('tense',s(189)-.1,s(191)-.2,96,52,.95),('kesif',s(191)-.1,t8h-.1,88,62,1),('zafer',t8h,t8c-.1,92,62,1.1),('kesif',t8c,s(197)-.2,76,62,.95),('huzun',s(197)-.1,s(198)-.2,70,62,.95),
('gizem',s(198)-.1,s(202)-.2,64,52,1.15),('tense',s(202)-.1,LSN[0]-.1,84,50,1.1),('gizem',LSN[0],tSON-.05,56,48,1.25),('gizem',tSON+.2,D-.2,64,52,1.25)]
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
for b in (t2,t2c,t2f,t3,t3c,t3e,t4,t5f,t5m,t6,t8,t8c,t8e):fx(whoosh(.36,.4),b-.24)
for q in (t2d,t2e,t2g,t5g,t5h,t5i,t5j,t5k,t5n):fx(whoosh(.2,.3),q-.15)
for w in WN:
    if w['id'] in ('UK','NM','KV','P3','EJ'):pencere(w['a'],0,0,.26);fx(sparkle(.22),w['a']+.12)
    else:pencere(w['a'],w['kr'],w['mor'])
# 1 KIYI
fx(ruzgar(2.2,.5),0);fx(whoosh(1,.8),.15);fx(boom(1.8),VURS);fx(clank(.8),VURS);fx(zap(.4,.4),VURS+.05);st('hit',VURS,.35);dalga(0,t2,.2);solun(2.5,DUM,.35)
[fx(kirik(.3),VURS+d) for d in (.35,1.1,2.2,3.6)];fx(kirik(1.6),KIR);fx(boom(1.2),KIR);fx(slide_down(.35,.8),KIR+.1);fx(gicir(1,.6),YUM);fx(whoosh(.9,.6),YUM+.2);simsek(SIM,1.1);fx(splash(.7),SIM+.1);st('hit',SIM+.02,.4)
fx(tin(131,.5,2.2),s(12)-.4);fx(gicir(.9,.5),TIT);fx(whoosh(.8,.7),DUM);fx(sonme(1),DUM+.05);fx(pof(.9),DUM+.1);kos(FKO,FKO+1.3,.28);[fx(bark(.28),FKO+d) for d in (.1,.55)];[fx(squeak(.18),s(19)-.5+i*.42) for i in range(5)]
pervane(s(20)-.5,KUKC,.10,11);fx(whoosh(.7,.4),KUKC);fx(tada(.32),KUKC+.12);pervane(KUKC+.2,KUKC+2.2,.10,15);fx(tin(262,.4,1.6),s(24)+2.4)
# 2 BEŞ DAKİKA
kus(t2,t2b-.2,.07);kos(BKOS,BKOS+.3,.3);fx(boing(.3),BKOS+.32);fx(thud(.7),BKOS+.86);kos(BKOS+.9,BKOS+1.4,.3);fx(whoosh(.35,.35),wd(25,5)+.28);[fx(pop(.34),wd(25,7)+.16+i*.26) for i in range(4)];[fx(tin(1319+i*165,.26,.5),wd(25,10)+.02+i*.17) for i in range(3)];[fx(tik(.55,1.7-.4*(i%2)),wd(25,10)+.64+i*.13) for i in range(4)];fx(whoosh(.3,.35),e(25)+.12);fx(slide_down(.35,.6),SDUS-.35);fx(pof(.6),SDUS+.2);fx(tik(1.2,1.4),SISR);fx(pop(.35),SISR+.08);fx(tin(147,.6,2),H2A);fx(ruzgar(max(1,t2e-H2A),.45),H2A);fx(slide_up(.4,.8),H2A+.4);fx(whoosh(.9,.7),H2C-.4);fx(slide_down(.35,1.1),t2d+.1)
fx(gasp(.25),s(33)-.2);ates(t2f,t2g,.05);fx(tik(1.2,.7),KTG);fx(boing(.35),KTG+.05);kos(KTG+.3,KTB-.2,.3);[fx(thud(.7),KTG+.4+i*.24) for i in range(6)];[fx(thud(.8),KTB+i*.22) for i in range(9)];kos(KTB,KTB+1.4,.36);fx(whoosh(.35,.3),KTB+1.1);fx(sparkle(.45),wd(36,5)+.3);fx(tin(784,.4,1.2),wd(36,5)+.3);fx(tin(1175,.35,1.2),wd(36,5)+.42)
# 3 KALE
dalga(t3,t3b,.2);fx(tin(98,.5,2.4),PERB);pervane(PERB,t3b,.30,9);fx(ruzgar(KIN1-KIN+.6,.35),KIN);fx(roket(max(1,KIN1-KIN),.3),KIN);fx(boom(.8),KIN1);fx(sparkle(.45),ISN);fx(slide_up(.35,1.4),ISN+.1);[fx(gasp(.2),ISN+.3+i*.2) for i in range(3)]
fx(thud(.7),t3b+.05);kus(t3b,t3c,.05);fx(tin(1760,.3,.9),s(42)-.1);fx(gicir(.6,.6),SAC);fx(clank(.4),SAC+.35);fx(boing(.25),s(50)-.4);[tebesir(s(53)+.3+i*.33,.22) for i in range(4)];fx(tin(196,.4,1.6),s(55)-.1);ates(t4,t5,.05)
fx(squeak(.2),OTU);[fx(tik(.6,1.5),MNT+i*.12) for i in range(3)];kos(s(60)+2.2,e(60)+.6,.2);[fx(squeak(.22),s(60)+2.3+i*.4) for i in range(3)];fx(tin(1319,.2,.6),s(61)+1.2);fx(yagmur(max(1.5,t4-s(62)-1.2),.16),s(62)+1.2);fx(sonme(.4),s(62)+1.1)
# 4 TALİM
fx(sparkle(.25),HAR);fx(tin(98,.5,2.4),s(66)+3);fx(tin(98,.5,2.6),s(68)-.2);teker(KD0,KD0+.7,.22);[(fx(whoosh(.7,.3),q-.12),fx(boing(.4),q+.05)) for q in (IS1,IS2)];teker(IS2+.1,IS3-.1,.2);fx(whoosh(.7,.25),IS3-.15);fx(bonk(.9),IS3);fx(squeak(.3),IS3+.15);teker(GLG,GLG+.9,.2)
fx(whoosh(.8,.3),KAFA-.22);fx(boom(1.2),KAFA);fx(tik(2.2,.8),KAFA);fx(boing(.6),KAFA+.05);fx(slide_up(.35,.8),KAFA+.1);st('hit',KAFA,.3);fx(tik(1.3,1.2),KAFA+.12);fx(tik(.8,1),s(78)-.2)
[(fx(clank(1),o),fx(tin(523,.5,.8),o),fx(boom(.35),o)) for o in ORS];fx(noise(.9,2500,9000)*np.exp(-_t(.9)*4)*.4,KSY-.05);fx(sparkle(.6),KSY);st('fanfare',KSY+.05,.38);fx(whoosh(.4,.3),KSV);fx(whoosh(.32,.45),wd(79,2)-.24);fx(tik(.9,1.5),wd(79,2)+.5);fx(tik(.6,1.9),wd(79,2)+.72)
fx(pof(.7),MEG-.42);fx(sparkle(.35),MEG-.3);fx(whoosh(.5,.4),MEG);fx(clank(.4),MEG1);fx(bip(880,.2,.25),s(85)-.25);hickirik(HIC,.8);alev(HIC+.12,1.1,.75);fx(pof(.8),HIC+.5);st('hit',HIC+.12,.25);fx(sonme(.4),s(87)-.2);fx(sparkle(.3),s(88)+3.4)
fx(sparkle(.45),s(91)+1.2);fx(whoosh(.35,.5),CIZ-.4);fx(zap(.3,.3),CIZ);fx(thud(.7),CIZ+.45);fx(tin(147,.5,2),s(94)-.2);fx(ruzgar(.8,.3),GERI)
# 5 HANGİ PITIR
fx(don(.8),GOZ);fx(boom(1),GOZ);fx(tin(110,.6,2.4),GOZ+.1);fx(alarm(1.1,.18),GOZ+.3);fx(zip_(.4),KIL-.1);fx(clank(1),KIL);fx(tin(1568,.4,1.4),KIL+.03);st('hit',KIL,.3)
fx(ruzgar(max(1,t5g-t5f),.2),t5f);[fx(tik(1.5,.7),wd(103,3)+i*.24) for i in range(3)];fx(gicir(.8,.7),KAPC);fx(sparkle(.3),KAPC+.3);fx(ruzgar(max(1,t5i-t5h),.35),t5h);[fx(kirik(.3),t5h+.3+i*.9) for i in range(4)];fx(tin(98,.6,2.6),s(108)+3.4);fx(boom(.8),s(108)+3.4)
fx(clank(.5),s(113)-.4);[adim(q,.5) for q in (s(116)+.5,s(116)+1.5)];fx(ruzgar(max(1,t5k-t5j),.2),t5j);[fx(tik(.8,1.4),SILG+i*.1) for i in range(2)];kus(t5m,t5n-.2,.03);fx(splash(.55),YOG+.35);fx(pop(.4),YOG);[fx(squeak(.2),MSL+.6+i*.3) for i in range(4)]
fx(whoosh(.3,.25),DUS);fx(clank(.9),DUS+.36);fx(clank(.4),DUS+.62);fx(tin(1047,.3,1.6),s(126)-.2);fx(sparkle(.4),SARL+.5);kos(SARL-.3,SARL+.4,.2);fx(bark(.2),SARL+1.4)
# 6 KURAL YÜZ
dalga(t6,t7,.05);kus(t6,s(134),.03);fx(tin(131,.6,2.4),s(134)-.3);fx(zap(.3,.18),s(135)-.2);fx(tin(98,.5,2.4),s(136)-.2);fx(tin(784,.4,1.2),SOZ+.35);fx(tin(1175,.35,1.4),SOZ+.5);fx(tin(82,.5,2.6),s(141)-.1);fx(squeak(.2),s(145)+1.2)
[horla(q,.16) for q in np.arange(UY1+.4,s(151)-2.2,2.6)];fx(bip(880,.2,.2),s(149)+2.2);fx(boom(1),BAT1);fx(alarm(1.6,.2),s(151)-.3)
# 7 EN GÜÇLÜMÜZ UYUYOR
[adim(t7+.4+d,1) for d in (0,1.2)];fx(kukre(1.8,.7),t7+.7);solun(t7+3,DON0,.35);[horla(q,.10) for q in (s(153)-1.6,s(156)-1.5)];fx(slide_up(.5,.5),DKB);fx(tin(784,.6,1.4),DKB+.1);fx(sparkle(.5),DKB+.1)
[(fx(whoosh(.8,.35),v-.28),fx(boom(1.5),v),fx(clank(.9),v),fx(tin(262+60*i,.5,1),v)) for i,v in enumerate(VRS)];st('fanfare',s(159)-.3,.3)
fx(boom(.7),BOO);fx(boing(.5),BOO+.03);hickirik(HIK,1);alev(ALV,1.2,1.1);fx(boom(1.5),ERI);fx(sonme(1),ERI);fx(kukre(1,.7),ERI+.05);st('hit',ERI,.35);fx(tada(.4),s(163)-.1);fx(boom(1.3),ITM);fx(gicir(max(1,s(166)-ITM),.55),ITM+.1)
kos(KED,KED+.6,.12);fx(meow(.2),KED+.1);fx(tik(1.8,1),BAS);fx(squeak(.4),BAS+.05);fx(clank(.5),BAS);fx(alarm(.9,.2),BAS+.1);pervane(BAS+.3,DON1+.8,.5,21);fx(ruzgar(DON1-DON0+.8,.8),DON0);fx(gicir(1.4,.5),DON0+.1);fx(whoosh(1,.9),FIR);fx(slide_up(.35,1.2),FIR+.1);fx(kukre(.9,.6),FIR);fx(boing(.3),DON1);fx(purr(.35,1.6),s(170)+1.2)
fx(tin(392,.5,2.2),HAL);fx(tin(784,.4,2.4),HAL+.1);fx(sparkle(.6),HAL+.05);fx(slide_up(.35,.9),HAL);fx(roket(2.4,.3),KLKI);fx(gicir(1,.3),KLKI)
[fx(tick(.35),s(172)+1.5+i) for i in range(int(t8-s(172)-1.5))]
fx(whoosh(1,.6),KAPT-.45);fx(boom(1.4),KAPT);fx(squeak(.4),KAPT+.05);st('hit',KAPT,.4);fx(kukre(1,.6),KAPT+.3);fx(slide_up(.4,.4),PZIP);fx(clank(1),PVUR);fx(tik(2,1),PVUR);fx(thud(.8),PVUR+.72);fx(tin(98,.6,2.4),s(178)-.2);pervane(SES,t8,.3,19);fx(tin(523,.5,2.2),SES);fx(slide_up(.25,1),SES+.1)
# 8 YÜZ
fx(tin(131,.5,2),KALKS);fx(zip_(.4),KLU-.1);fx(clank(1),KLU);fx(tin(1568,.5,1.6),KLU+.03);st('hit',KLU,.3);solun(t8,SIC,.3);[fx(tick(.3),t8+.3+i) for i in range(int(SIC-t8-.4))];fx(whoosh(1,.7),SIC);fx(slide_up(.4,.7),SIC+.05)
fx(boom(2.4),KES);fx(tin(1568,.8,2.2),KES);fx(kirik(1.4),KES+.02);fx(noise(1.4,2500,11000)*np.exp(-_t(1.4)*3)*.5,KES);st('hit',KES,.55);fx(kukre(1.8,.8),KES+.15);fx(sonme(.9),KES+.3);fx(slide_down(.3,.8),DUSU);fx(thud(1),YAKA);fx(squeak(.4),YAKA+.03);fx(tin(98,.7,3),s(187)-.3)
fx(tik(1.6,.6),CAMR);fx(tin(1245,.5,1.4),CAMR+.02);[fx(tick(.45),s(189)+1.4+i) for i in range(int(KPH-s(189)-1.4))];kos(HOT,HOT+.9,.12);fx(tik(.5,2),HOTB);fx(gicir(1,.35),KPH);fx(slide_down(.35,.9),KPH);fx(boom(1),KPH+.55);fx(sonme(.7),KPH+.55);fx(sparkle(.35),t8h+.1)
tebesir(C1000,.6,.4);fx(tin(1047,.4,1.6),C1000+.45);fx(sparkle(.35),C1000+.5);fx(tin(98,.6,2.6),s(198)+4.4);fx(zap(.3,.25),s(199)-.2);fx(tin(82,.7,2.6),s(202)-.2);fx(zap(.35,.3),s(202)+.6)
[(fx(tik(1.6,.5),q),fx(sonme(.55),q)) for q in LSN];fx(boom(1),LSN[3]);fx(don(.6),TGOZ);fx(ruzgar(2.5,.25),LSN[0]);horla(s(205)-.7,.1);st('hit',tSON,.5);fx(boom(2),tSON);fx(tin(73,.9,3.5),tSON+.1);fx(balina(2.4,.35,90),tSON+.5)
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
for a,b in [(s(9),e(9)),(s(92),e(92)),(s(158),e(158))]:gl[int(a*SR):int(b*SR)]=1
hS=hS*(1-.30*(1-np.cos(2*np.pi*62*tt))/2)+.34*np.roll(hS,d1)-.22*np.roll(hS,d2);hS=hS*(1-gl*.5*((tt*13)%1<.18));hS=oda(hS,.35,.10);hS*=np.sqrt((vS**2).sum()/((hS**2).sum()+1e-9))
vA=kat_('A');hA=oda(vA,1.5,.30);hA*=1.5*np.sqrt((vA**2).sum()/((hA**2).sum()+1e-9))
# son cümle: karanlıktan gelen derin sistem sesi
i7=int((s(205)-.1)*SR);dv=hS[i7:].copy();k=len(dv);alt=sosfilt(butter(2,900,'low',fs=SR,output='sos'),dv);hS[i7:]=oda(dv*.95+.3*np.roll(dv,int(.03*SR))+.4*alt*(.8+.2*np.sin(2*np.pi*31*tt[:k])),1.8,.38,120,5000)
# Hoppo Dayı megafondan konuşur (nasihat sahnesinde hafif: açık olduğu sonra anlaşılır)
vH=kat_('H');mg=np.zeros(N)
for n,g_ in ((85,.8),(145,.5),(146,.55),(147,.55),(150,.8),(153,.35),(161,.55),(168,.35)):mg[int((s(n)-.15)*SR):int((e(n)+.3)*SR)]=g_
k=int(.05*SR);mg=np.convolve(mg,np.ones(k)/k,'same');mf=np.tanh(bnd(vH,480,3900)*3.2)*.45;mf=oda(mf,.9,.22,500,4000);mf*=np.sqrt((vH**2).sum()/((mf**2).sum()+1e-9));hH=vH*(1-mg)+mf*mg
v=kat_('P')+hH+kat_('T')+kat_('B')+hS+hA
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
BB=[0,t2,t3,t3b,t4,t4b,t5,t5f,t5l,t6,t7,DKB,HAL,t8,t8b,t8c,t8e,D];B=list(zip(BB[:-1],BB[1:]))
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
