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
O=json.load(open('olay.json'));globals().update(O)
P=lambda r:r  # (ruh,a,b,bpm,ton,güç)
M=[('march',.2,s(4)-.4,150,53,1.1),('sneaky',s(4)-.3,RAD-.1,96,57,.8),('tense',RAD,s(8)-.2,92,55,.85),('sneaky',s(8)-.1,BAS1-.1,104,57,.85),('march',KAC,t2-.2,158,55,1.25),
('sneaky',t2+.1,HAP-.4,84,59,.8),('march',UYN,CEV-.3,160,53,1.15),('sneaky',CEV-.2,TEL-.05,100,57,.8),('happy',ALO-.2,t3-.2,124,60,.85),
('happy',t3+.1,KIP-.1,132,62,.9),('tense',KIP,SON-.1,92,55,.85),('tense',SON+.1,BSL-.7,120,53,1),('march',BSL-.6,BIT+.1,168,62,1.3),('happy',BIT+.3,DNG-.1,112,60,.85),('happy',DNG+.5,t4-.2,128,62,.9),
('sneaky',t4+.1,DON-.2,84,55,.8),('tense',DON+.4,s(52)-.2,96,53,.9),('march',s(52)-.1,DYK-.1,132,57,1),('happy',DYK+.2,KOL-.3,112,62,.85),('sneaky',KOL+.5,BOZ-.1,92,57,.75),('march',BOZ,t5-.2,146,55,1.05),
('happy',t5+.1,s(64)-.2,108,65,.9),('happy',s(64)-.1,s(67)-.2,96,65,.8),('sneaky',s(67)-.1,IT6-.1,96,57,.85),('tense',IT6+.1,KIL-.1,88,53,.9),('march',KIL+.1,t6-.2,156,57,1.2),
('happy',t6+.1,s(79)-.5,96,64,.85),('sneaky',s(79)-.4,s(84)-.2,84,57,.75),('tense',s(84)-.1,tW-.1,96,55,.9),('sneaky',tW,tY-.2,88,59,.85),('march',tY,t7-.2,138,60,1.05),
('sneaky',t7+.1,KIR-.6,84,57,.8),('tense',YER+.4,s(97)-.2,110,55,.9),('tense',s(97)-.1,s(101)-.3,80,53,.9),('march',s(101)-.2,t8-.2,150,57,1.2),
('happy',t8+.1,s(107)-.6,124,62,.9),('sneaky',s(107)-.5,DEV-.1,88,55,.8),('tense',DEV,s(110)-.3,112,50,1.1),('march',s(110)-.2,KAY-.05,162,60,1.35),('march',KLK,tK-.1,150,57,1.15),('tense',tK,s(116)-.2,120,55,.9),('sleepy',s(116)-.1,KPT-.3,72,60,1),('sleepy',KPT+.5,t9-.3,66,57,.95),
('sleepy',t9+.1,s(123)-.2,70,57,.9),('tense',s(123)-.1,PRJ-.2,84,53,.85),('tense',PRJ+.1,s(128)-.2,96,55,.95),('sleepy',s(128)-.1,s(132)-.1,74,60,.95),('sneaky',s(132),t10-.2,100,59,.85),
('happy',t10+.1,s(136)-.3,104,62,.8),('sleepy',s(136)-.2,s(140)-.2,76,57,.85),('sneaky',s(140)-.1,s(142)-.3,108,60,.85),('happy',s(142)-.2,CVR-.1,128,62,.9),('sneaky',CVR,s(146)-.4,100,59,.85),('sleepy',s(146)-.3,DNS-.1,66,55,1),('tense',DNS+.1,t11-.2,128,53,1.1),
('tense',t11+.1,DNK-.1,80,53,.85),('tense',DNK+.6,s(160)-.2,92,50,.95),('sleepy',s(160)-.1,GIR-.2,72,55,.8),('tense',GIR,s(165)-.2,100,53,1),('sneaky',DRD-.6,s(167)-.2,84,60,.8),('march',s(167)-.1,t12-.2,150,60,1.15),
('march',t12+.1,s(169)-.3,156,57,1.2),('tense',s(169)-.2,s(171)-.2,140,53,1.1),('sleepy',s(171)-.1,s(172)-.2,64,60,.9),('tense',s(172)-.1,s(173)-.2,100,53,.9),('sneaky',s(173)-.1,VAR-.1,76,57,.8),('march',VAR,s(175)-.3,160,62,1.3),('tense',s(175)-.2,s(181)-.3,132,53,1.1),
('march',YGM,tR-.1,150,65,1.35),('happy',tR,tRs-.1,144,65,1.3),('happy',tRs+.1,s(187)-.4,124,65,1.1),('sleepy',s(187)-.3,s(188)-.2,72,60,.9),('happy',s(188)-.1,tF-.2,112,65,1),
('happy',tF+.1,s(190)-.3,116,62,.85),('sneaky',s(190)-.2,SON13-.1,88,57,.8),('tense',SON13+.5,D-.5,104,50,1.05)]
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
# geçişler
for b in (t2,t3,t4,t5,t6,t7,t8,t9,t10,t11,t12,tF):fx(whoosh(.45,.5),b-.26);fx(tik(.5),b)
for a in (tV,tW,tY,tK,tM,tR,tR2,tR3,tRs):fx(whoosh(.3,.35),a-.16)
for a in (t2,t3,t4,t5,t6,t8,t9,t10,t11,t12):kos(a,a+1.4,.22)
for a in (t5,t6,t8,t9,t10,t11,t12):teker(a,a+1.45)
# 1 LOBİ
fx(boom(.55),.02);suru(.05,2.2,.55,.35);fx(gasp(.3),.15);fx(gicir(.7,.4),SLAM-.6);fx(clank(1),SLAM);fx(boom(.8),SLAM);st('hit',SLAM,.4)
for d in (.7,1.4,2.1,2.8):fx(thud(1),SLAM+d);fx(squeak(.2),SLAM+d)
suru(SLAM+.4,s(5),.22);fx(kirik(.6),SLAM+.9);fx(gicir(DIS-DIT,.6),DIT);fx(thud(.9),DIS);telsiz(RAD);telsiz(RAD+.6);fx(pop(.4),RAL);suru(s(6),BAS1,.13,1.3);fx(tin(1200,.3),s(10)+.8);fx(tik(1.2),BAS1);fx(bip(660,.5,.2),BAS1+.05);fx(ruzgar(.7,.4),KAC);fx(gasp(.4),KAC+.2);suru(KAC+.4,t2-.2,.5,.4);fx(slide_down(.3,.5),TOP);fx(boom(1.1),TOP+.58);fx(clank(1),TOP+.58);kos(KOS1+.4,t2-.1,.4)
# 2 OFİS
[fx(inle(1.4,.16,70+8*(i%3),i),t2+1.4+i*2.1) for i in range(int((HAP-t2-2)/2.1))];fx(gasp(.4),HAP-.6);fx(gasp(.5),HAP-.3);fx(pof(1.4),HAP);fx(noise(.4,700,8000)*np.exp(-_t(.4)*10)*1.2,HAP);st('hit',HAP+.1,.35);[fx(boing(.18,300,620,.2),UYN+i*.1) for i in range(4)];suru(UYN+.2,CEV,.5,.4);kos(HUC,HUC+.8,.35);[fx(tik(.4),CEV+i*.1) for i in range(5)]
q=TEL
while q<ALO:zil(q);q+=1.0
kos(TEL+.25,TEL+1.2,.35);fx(clank(.4),ALO);fx(inle(.7,.6,120,1),ALO+.5);fx(squeak(.2),s(27)-.1);kos(e(29)+.3,t3-.1,.25)
# 3 OYUN SALONU
[fx(bip(500+(i*137)%700,.12),t3+.3+i*.24) for i in range(10)];fx(tada(.2),t3+.9);fx(gasp(.3),KIP);st('hit',KIP,.25)
for a,b in ((SON,YAN),(SO2,YA2),(s(33)-.25,s(33)-.05),(s(34)-.7,s(34)-.05)):
    fx(sonme(.6),a);kos(a+.15,b,.35);fx(inle(max(.5,b-a),.45,85),a);fx(tik(.8),b);fx(yanma(.3),b)
[fx(zap(.12,.25),s(35)-.3+i*.45) for i in range(6)]
[(fx(bip(523*2**(i*2/12),.45,.16),BSL+(BIT-BSL)*i/8+.1),fx(tik(.6),BSL+(BIT-BSL)*i/8+.1)) for i in range(8)];kos(BSL,BIT,.25);fx(tada(.4),BIT+.05);fx(squeak(.35),SAP);fx(boing(.2),SAP+.2);ding(DNG);kos(e(45)-.4,t4-.1,.3)
# 4 KORİDOR
fx(gicir(.6,.3),AC4);fx(tin(330,.3,1.5),AC4+.6);fx(squeak(.2),DON+.1);st('hit',DON+.5,.3);fx(slide_up(.35,.6),HOP4);fx(inle(.7,.6,170),HOP4);fx(clank(.9),DYK);fx(boing(.4),DYK+.03);fx(thud(.8),DYK);fx(tik(.9),KEM);fx(noise(.25,2000,9000)*np.exp(-_t(.25)*16)*.9,KOL-.04);fx(squeak(.4),KOL+.02);[fx(zap(.35,.6),BOZ+d) for d in (0,.3,.7,1.1)];fx(slide_down(.25,.7),BOZ+.3);fx(clank(.8),BOZ+.8);teker(e(59)-.6,t5-.1,.25);kos(e(59)-.5,t5-.1,.3)
# 5 GÜVENLİ ODA
[fx(tin(523*2**(([0,4,7,12,7,4][i%6])/12),.12,.5),t5+1+i*.4) for i in range(int((s(67)-t5-1.4)/.4))];fx(sparkle(.3),t5+1.5);fx(pop(.6),YE);[fx(tik(.5,1.6),YE+1.0+i*.28) for i in range(5)];fx(gicir(IT6-IT5,.8),IT5);fx(thud(.9),IT6);st('hit',IT6+.45,.35);fx(clank(1.1),KIL);fx(tik(1),KIL+.2)
[fx(thud(.9),s(74)-.2+d) for d in (0,.62,1.25,1.9,2.6,3.3,4,4.7)];suru(s(74)-.2,t6-.3,.35,.6);[fx(tin(659*2**(([0,3,7,3][i%4])/12),.22,.25),KIL+.4+i*.2) for i in range(int((t6-KIL-.8)/.2))];fx(clank(.7),KPK);[fx(bark(.35),s(75)-.9+i*.45) for i in range(3)];fx(slide_up(.35,.5),TCK+.05);fx(slide_up(.25,.4),TCK+.56);teker(TCK+.1,IP5,.25);fx(gicir(t6-IP5,.4),IP5)
# 6 SERA
[fx(sparkle(.1),t6+1+i*2.2) for i in range(6)];[fx(tin(2400+300*(i%3),.06,.12),t6+.6+i*.7) for i in range(24)];fx(gasp(.4),s(84)-.6);suru(tV,tW,.2,1);suru(e(88)+.2,tY,.3,.7);[fx(tik(.12),e(88)+.3+i*.25) for i in range(7)];fx(meow(.25),KED+.1);fx(pop(.4),KED);[fx(zip_(.12),tY+.4+i*.8) for i in range(int((t7-tY-.6)/.8))]
# 7 ÇÖKEN KAT
[fx(kirik(.35+.1*i),s(92)+1+i*.9) for i in range(max(1,int((KIR-s(92)-1)/.9)))];fx(boom(1.5),KIR);fx(kirik(1.1),KIR);fx(slide_down(.4,.7),KIR+.05);fx(boom(1.1),YER);fx(thud(1),YER+.06);suru(s(101)-.4,t8-.3,.35,.6);kos(e(101)+.2,CEK,.3);fx(noise(.5,400,4000)*np.exp(-_t(.5)*6)*.9,CEK);fx(whoosh(.6,.6),CEK+.05);fx(zip_(.4),IPA);fx(boing(.3),TUT_-.6);[fx(gicir(.5,.45),a) for a in (s(103)-.6,s(103)+1.1,s(104)+.3,e(104)+.3,e(104)+1.2,t8-.9)];fx(tada(.25),e(105)+.3)
# 8 MUTFAK
[fx(clank(.22),s(107)-1+i*.17) for i in range(int((DEV-s(107)+1)/.17))];[fx(boom(.9),DEV+d) for d in (.6,1.2,1.8)];fx(kukre(1.3,.9),DEV+1.9);teker(s(110)-1.4,s(110)-.3);fx(pop(.6),KEP);[(fx(tin(520+90*i,1.2,.9),v_),fx(clank(1),v_)) for i,v_ in enumerate(VRU)];fx(whoosh(.4,.3),VRU[0]-.25);fx(whoosh(.4,.3),VRU[1]-.25);fx(whoosh(.4,.3),VRU[2]-.25);fx(splash(.5),YAG+.1);fx(slide_up(.4,.5),KAY);fx(boom(2),DUS);fx(clank(1),DUS+.1);st('hit',DUS,.4);fx(kukre(1,.6),KLK);kos(s(114)-1.4,s(114)-.2,.35);teker(s(114)-1.4,s(114)-.3);[fx(clank(.5),tK+.3+i*.6) for i in range(int((s(115)-tK)/.6))];kos(e(119),KPT-.4,.35);teker(e(119)+.45,KPT-.5,.25);fx(gicir(.35,.5),KPT-.1);fx(boom(1.3),KPT+.33);fx(clank(1.2),KPT+.33);[fx(thud(.7),tM+.3+i*.7) for i in range(3)]
# 9 SİNEMA
fx(gasp(.25),s(125)-.4);fx(tik(1),PRJ);[fx(tik(.13,1.8),PRJ+.2+i*.11) for i in range(int((s(128)-PRJ)/.11))];st('hit',s(127)+1,.25);fx(boing(.15),s(132)-.2);kos(e(134)+.3,t10-.1,.3);teker(e(134)+.4,t10-.1)
# 10 LABORATUVAR
[fx(tin(700+(i*173)%500,.07,.2),t10+.5+i*.45) for i in range(44)];fx(sparkle(.45),SIS);fx(pop(.4),SIS);fx(zip_(.4),CVR);fx(sparkle(.3),s(142)-.2);fx(tin(247,.35,1.5),s(146)-.3);fx(zap(.8,.35),DNS);fx(inle(1,.8,130),DNS+.5);st('hit',DNS+.7,.4);kos(e(150)+.1,BIN-.6,.35);fx(slide_up(.3,.5),BIN);fx(clank(.9),BIN+.62);teker(BIN+.7,t11-.1,.25)
# 11 YAYIN ODASI
[fx(bip(320+(i*91)%300,.05),t11+.5+i*.6) for i in range(int((DNK-t11)/.6))];fx(gicir(.9,.55),DNK-.05);st('hit',DNK+.7,.45);fx(tin(180,.4,1.5),s(160)-.4);[fx(thud(.6),GIR+i*.35) for i in range(4)];fx(inle(1.2,.6,75),GIR+.3);fx(gasp(.3),GIR+.6);fx(tin(1760,.3,1),DRD-.5);fx(sparkle(.4),DRD);fx(sonme(.4),DRD+.2);fx(sparkle(.3),s(167)-.1);teker(e(167)-.9,t12-.1,.25);kos(e(167)-1,t12-.1,.35)
# 12 ÇATI
fx(ruzgar(tR-t12-.2,.12),t12);[fx(tik(.4),s(168)-.2+i*1.0) for i in range(int(BAS2-s(168))) if not s(171)<s(168)-.2+i<s(172)];suru(t12+.6,s(171)-.2,.35,.7);suru(s(172),VAR,.2,1.1);[fx(thud(.35),s(173)-.1+i*.75) for i in range(int((VAR-s(173))/.75))];[fx(boot(.6),s(171)+.3+i*.9) for i in range(4)];fx(gasp(.2),VAR-1.6);[fx(clank(.25),TIR+i*.24) for i in range(int((DOK-.4-TIR)/.24))];fx(gicir(.4,.4),DOK-.7);fx(splash(.7),DOK+.12);fx(sparkle(.5),DOK+.3);suru(s(175),BAS2,.35,.6)
[fx(tin(900,.5,.25),s(176)+i*1.0) for i in range(int(BAS2-s(176)))];fx(tik(1.6),BAS2);fx(bip(780,.6,.25),BAS2+.04);st('fanfare',YGM+.1,.4);fx(splash(.8),YGM);fx(yagmur(s(186)-YGM+.4,.3),YGM);[fx(sparkle(.35),a+.15) for a in (YGM,tR,tR2,tR3,tRs)];[fx(tada(.25),a+.5) for a in (tR,tR2,tR3)];fx(boing(.3),s(185)-.2);fx(tada(.35),e(185)+.05);fx(tin(660,.25,1.2),s(188)-.2)
# FİNAL
fx(roket(ACL-tF-.3,.12),tF);[fx(tin(1568,.22,.4),tF+(SON13-tF)/9.4*i) for i in range(1,9)];fx(clank(1),SON13);fx(boom(.8),SON13);fx(bip(233,.6,.5),SON13+.1);ding(ACL-.35,.6);fx(gicir(.9,.5),ACL);st('hit',ACL+.55,.5);fx(boom(1.1),ACL+.55);fx(inle(1.6,.6,60),ACL+.9)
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
B=[(a,b) for a,b in zip([0,t2,t3,t4,t5,t6,t7,t8,t9,t10,t11,t12,tR,tF],[t2,t3,t4,t5,t6,t7,t8,t9,t10,t11,t12,tR,tF,D])]
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
