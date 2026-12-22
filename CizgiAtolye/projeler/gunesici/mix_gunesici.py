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
tU=s(17)-.95;tT=s(30)-1.15;tS=e(31)+.35;tF=s(32)-.95;tK=s(90)-.15;tC=s(95)-1.05;tC2=e(97)+.95;tM=s(118)-.55;tD=s(133)-1.25;tO=s(141)-.75;tG=s(179)-4.15;tH=s(179)-1.15;FLT=s(98)-.5;kSn=e(54)+.72
# ---- müzik: (ruh, a, b, bpm, ton, güç)
M=[('sneaky',.4,s(5),112,57,.8),('happy',s(5),s(8)-.3,122,60,.8),('tense',s(9)-1,s(12)-.2,96,57,.75),('march',s(12)-.1,tU,128,60,.95),
('happy',tU+.1,s(24)-1,116,62,.8),('tense',s(24)-.8,tT,142,57,1),('sneaky',tT+.4,tS-.1,84,55,.7),('march',tS,tF,156,62,1.15),
('happy',tF+.4,s(41)-.3,120,60,.9),('sneaky',s(41)-.2,s(47)-1.1,100,57,.8),('tense',s(47)-.9,s(51)-.4,92,55,.7),('sneaky',s(51)-.3,kSn-.2,112,60,.85),
('tense',s(58)-.8,s(63)-.1,132,57,.85),('march',s(63),s(64)-1.5,126,60,.8),('happy',s(64)-1.4,s(71)-.75,150,60,1.35),('tense',s(71)-.3,s(74)-1,100,55,.75),
('sneaky',s(74)-.7,s(83),92,57,.75),('tense',s(83),s(90)-.3,88,55,.75),('tense',s(90),s(93)-.7,108,57,.8),('march',s(93)-.6,tC,124,60,.85),('sneaky',tC,e(97)-.1,126,60,.95),
('sneaky',s(98)+.4,s(101)-.4,96,57,.75),('march',s(101)-.3,s(106)-.4,122,62,.85),('march',s(106)-.3,s(107)-.6,146,62,1),('sneaky',s(107)-.3,s(113)-.2,110,57,.8),('sleepy',s(113)-.1,s(114)-1.6,84,60,.8),('happy',s(114)-.4,tM-.3,136,62,1),
('sneaky',tM+.2,s(120)-1.1,88,53,.8),('tense',s(121)-.1,s(127)-.7,96,55,.75),('sleepy',s(127),s(131)-.2,74,57,.8),('march',s(131)-.1,tD-.1,116,57,.9),('tense',tD+.1,s(137)-.4,92,53,.85),('march',s(137)-.3,tO-.2,120,57,.95),
('sneaky',tO+.3,s(146)-.2,88,60,.7),('sleepy',s(146)-.1,s(152)-.1,70,57,.9),('tense',s(152),s(156)-.2,120,57,.8),('sneaky',s(156)-.1,s(159)-1.2,104,60,.8),('tense',s(159)-.5,s(163)-1.6,126,55,.85),('sleepy',s(163)-1.4,s(164)-1,72,60,1),
('happy',s(167)-.1,s(173)-.2,128,60,1.1),('sneaky',s(173)-.1,s(177)-.1,118,60,.85),('march',s(177),tG,136,62,1),('march',tG+.05,tH,160,62,1.3),('happy',s(179)-.3,s(184)-.4,116,60,.95),('sneaky',s(184)-.2,s(187)-.3,96,57,.8),('tense',s(187)-.2,s(189)-1.5,120,57,.9),('march',s(190)-.4,D-.4,150,57,1.1)]
for mood,a,b,bpm,key,g in M:
    b=max(b,a+1.2);x=np.asarray(cue(mood,a,b,bpm,key),float)
    if x.ndim==1:x=np.repeat(x[:,None],2,1)
    n=int((b-a+.35)*SR);x=x[:n].copy();r=np.sqrt(np.mean(x[np.abs(x[:,0])>.003]**2)+1e-9);x*=.1/r*g;f=min(len(x),int(.35*SR));x[-f:]*=np.linspace(1,0,f)[:,None];i=int(a*SR);U[i:i+len(x)]+=x[:max(0,len(U)-i)]
def st(kind,t,g):
    x=np.asarray(stinger(kind),float);x=x.mean(1) if x.ndim>1 else x;fx(x/(np.abs(x).max()+1e-9)*g,t)
# ---- efektler
for a,b in [(.18,.42),(.62,.8),(s(1)+1.5,s(1)+1.9),(s(1)+2.4,s(1)+2.75),(e(3)+.02,e(3)+.4),(e(7)-.2,e(7)+.15),(s(11)+1.2,s(11)+1.5)]:fx(sonme(.38),a);fx(yanma(.22),b)
for a,g in [(.95,.8),(s(8)-.1,.7),(s(9)-.95,.95),(s(47)-.95,.8),(s(47)+1.4,.4),(s(120)-.95,.9),(s(120)+1.8,.4),(s(134)-.95,1.2)]:
    for i in range(3):fx(tik(g,.6 if a==s(134)-.95 else 1),a+i*.26)
fx(gasp(.3),.5);fx(boing(.25,240,480,.3),s(1)-.5);fx(tin(1500,.25),wd(3,5));fx(squeak(.16),s(6)+.2)
for i in range(3):fx(tin(1300+300*i,.12,.2),s(5)+.3+i*.18)
fx(pof(.6),s(12)+.45);fx(sparkle(.3),s(12)+.6);fx(slide_down(.12,.5),s(14)+2.2)
fx(step_patter(.35,9,.1),e(16)+.15);fx(roket(2.3,.9),e(16)+1.1);fx(slide_up(.25,.9),e(16)+1.3);fx(whoosh(.35,.6),tU-.2);fx(sparkle(.25),tU+.2)
for a,b in [(tU,s(24)-1)]:fx(roket(b-a,.09),a)
fx(gasp(.25),s(21)-.2);fx(tin(700,.15),s(22)+1);fx(esne(3.2,.42),s(24)-.85);fx(esne(2.4,.6),s(26)-.6);fx(ruzgar(tT-s(26)+.5,.5),s(26)-.5);fx(bark(.2),s(27)-.35);fx(slide_down(.3,1.0),e(29)+.2);fx(whoosh(.7,1.0),e(29)+.5);fx(pof(1.3),tT-.3);fx(boot(1),tT-.28)
fx(slide_down(.3,1.3),tS);fx(ruzgar(tF-tS,.55),tS);fx(slide_up(.25,.8),tS+1.4);fx(whoosh(.5,.6),tF-.5)
for i in range(3):fx(thud(.6),tF+.33+i*.07)
fx(sparkle(.35),tF+.5);fx(fabrika(s(64)-1.5-tF-.6,.22),tF+.6);fx(noise(1.5,2500,8000)*np.exp(-_t(1.5)*2)*.16,tF+1.2)
fx(pop(.35),s(38)-.05);fx(bark(.22,900),s(39)-.3);fx(purr(.3,2.2),s(40)+1.1)
fx(tin(420,.3),s(41)+1);st('hit',e(44)+.05,.28);fx(squeak(.2),kSn-.55);fx(squeak(.2),kSn-.3);fx(kirik(.8),kSn);fx(boing(.3,520,160,.4),kSn+.08);st('sadtrombone',e(55)+.0,.12)
fx(slide_up(.22,.6),s(58)-.8);fx(gasp(.3),s(58)-.4);fx(slide_up(.25,.5),s(59)-.35);fx(whoosh(.35,.4),e(62)+.1);fx(tin(500,.35),e(62)+.55)
for i in range(4):fx(squeak(.14),s(63)+1.3+i*.4)
fx(kirik(.35),s(64)-1.5);fx(sparkle(.35),s(64)-1.2)
for a,v in [(s(69)+.3,.4),(s(70)+.2,.55)]:fx(roket(2.0,v),a)
for a in (s(71)-.7,s(71)-.45,s(127)-.6):fx(sonme(.6),a);fx(kirik(.4),a)
for i in range(6):fx(tin(330+40*i,.16,.25)+tik(.5)[:len(_t(.25))].sum()*0,s(74)-.8+i*.1)
for i in range(6):fx(tin(1700+130*(i%3),.1,.15),s(77)+1.6+i*.19)
fx(ruzgar(3.6,.14),s(88));st('hit',s(91)-.1,.35);fx(boot(.9),s(91)-.1)
for i in range(6):fx(squeak(.13),s(95)-1+i*.33)
fx(squeak(.2),s(96)+1.5);fx(slide_down(.4,1.3),e(97)-.1);fx(whoosh(.4,.6),e(97)+.2);fx(thud(1.1),FLT);fx(bonk(.8),FLT+.02);fx(boing(.35),FLT+.14);fx(thud(.8),FLT+.12);fx(boing(.2,300,500,.3),e(99)+.05);fx(boing(.2,340,560,.3),e(99)+.2)
fx(pop(.5),s(101)-.45);fx(tada(.18),s(101)-.4)
for i,q in enumerate((1,3,5)):
    a=wd(106,q)+.12;fx(boing(.4,260,620,.25),a);fx(whoosh(.3,.45),a+.05);fx(tin(240,.5),a+.55);fx(whoosh(.25,.6),e(106)+.25+i*.32);fx(thud(.4),e(106)+1.05+i*.32)
for i in range(4):fx(noise(.09,1500,6000)*np.exp(-_t(.09)*40)*.5,e(108)+.02+i*.13)
fx(tin(880,.25),s(114)-1.5);fx(tin(1175,.25),s(114)-1.2);fx(kirik(.3),s(114)-.55);fx(tin(1568,.4,1.2),s(114)-.5);st('rise',s(114)-1.3,.2)
fx(gicir(1.4,.4),e(115));fx(sparkle(.35),e(115)+.8);fx(step_patter(.4,10,.1),e(117)+.1);fx(whoosh(.35,.5),tM-.5);fx(boot(1.1),s(119)-.2);fx(thud(.8),s(119)-.2)
# basamak sesleri
def basamak(a,b):
    n=max(1,round((b-a)/.62))
    for i in range(n):
        for j in range(3):fx(thud(.16),a+(i+.5+j*.21)*(b-a)/n)
for a,b in [(tM+.3,s(118)+.2),(e(119)+.1,s(120)-.95),(e(121)-.4,s(124)-.2),(e(126)-.2,s(127)-.75),(e(129),s(131)-.2),(e(131)-.4,tD+.1)]:basamak(a,b)
st('hit',tD+.15,.4);fx(gasp(.3),tD+.3)
for i in range(16):fx(tin(900+(i*317)%700,.1,.15),s(136)+i*.24)
fx(gicir(1.9,.5),s(140)-.3);fx(gicir(1.2,.7),e(140));fx(sparkle(.4),e(140)+.6);st('rise',e(140)-.2,.25)
fx(tin(1320,.12,1),s(142)-.3);fx(sparkle(.15),s(143)-.4)
fx(sonme(.2),s(152)+.6);fx(tin(990,.2),e(157)+.2);st('sadtrombone',e(158)+.05,.22);fx(sonme(.3),s(159)-.9)
fx(sparkle(.15),s(163)-.6);fx(sonme(.7),s(164)-.8);fx(boot(.7),s(164)-.75);fx(kikir(.35),e(165)+.5);fx(kikir(.3),e(166)+.1)
for i,q in enumerate([2,4,6]):fx(tin(660*2**(i*2/12),.45,.9),wd(167,q))
for i,q in enumerate([0,1]):fx(tin(660*2**((7+i*5)/12),.5,1.1),wd(168,q))
st('fanfare',wd(168,1)+.35,.3);fx(slide_up(.25,1.1),s(169)-.9);fx(sparkle(.5),s(169)-.2);fx(kikir(.4),e(175)+.02);fx(sparkle(.35),s(177)+1);fx(slide_up(.2,1.1),s(177)+1)
fx(ruzgar(tH-tG,.5),tG);fx(slide_down(.3,1.3),tG+.1);fx(slide_up(.25,.8),tG+1.3)
for i in range(3):fx(thud(.7),tH+.42+i*.05)
fx(boing(.3),tH+.5);fx(tin(1500,.35),s(183)-.85);fx(sparkle(.25),s(183)-.8)
for i in range(8):fx(tik(.14,2),s(186)-.2+i*.45)
fx(pop(.45),s(186)+1.2);fx(kikir(.25),s(186)+1.5);st('hit',e(187)+.05,.35)
for i in range(4):fx(sonme(.35),s(189)-1.35-(i+1)*.28)
fx(sonme(.8),s(189)-1.35);fx(gasp(.35),s(189)-1.0);fx(step_patter(.4,14,.09),e(190)+.35);fx(bark(.2),e(190)+.5)
def rd(p):
    w=wave.open(p);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return x
v=rd('voice.wav')[:N];v=np.pad(v,(0,N-len(v)));F=F[:N];U=U[:N]
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);ref=db(v[np.abs(v)>.01])
F*=10**((ref-4-db(F[np.abs(F)>.01]))/20);U*=10**((ref-2-db(U[np.abs(U[:,0])>.004]))/20)
g=np.ones(N)
for l in L:
    a=max(0,int((l['s']-.18)*SR));b=min(N,int((l['e']+.3)*SR));w=np.ones(b-a);k=int(.18*SR);w[:k]=np.linspace(0,1,k);k=int(.3*SR);w[-k:]=np.linspace(1,0,k);g[a:b]=np.minimum(g[a:b],1-.58*w)
F=np.tanh(F*1.1)*(.55+.45*g);o=np.tanh((v[:,None]+F[:,None]+U*g[:,None])*.95)
B=[(0,tU),(tU,tT),(tT,tF),(tF,s(51)),(s(51),s(64)-1.4),(s(64)-1.4,s(71)-.7),(s(71)-.7,tK),(tK,tC),(tC,tC2),(tC2,tM),(tM,tD),(tD,tO),(tO,s(164)),(s(164),s(167)),(s(167),tG),(tG,tH),(tH,D)]
for a,b in B:i,j=int(a*SR),int(b*SR);print('%6.1f-%6.1f ses %.1f fx %.1f müzik %.1f toplam %.1f'%(a,b,db(v[i:j]),db(F[i:j]),db((U*g[:,None])[i:j]),db(o[i:j])))
w=wave.open('mix.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes());w.close()
