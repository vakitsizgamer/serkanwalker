from sfx import *
import numpy as np,json,re
SR=44100
Dd=json.load(open('data.json'));D=Dd['D'];LB={l['lbl']:l for l in Dd['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
def wt(k,p):
    for x in LB[k]['w']:
        if re.sub('[^a-zçğıöşü]','',x[2].lower()).startswith(p):return x[0]
    return S(k)
_t=lambda d:np.arange(int(SR*d))/SR
def alarm(v,d,rate):t=_t(d);g=(np.sin(2*np.pi*rate*t)>0).astype(float);x=(np.sin(2*np.pi*2400*t)+.5*np.sin(2*np.pi*3100*t))*g;return x*v
def ring(v=.5):t=_t(1.2);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*a) for f,a in [(1800,3),(2700,4),(4300,6)])/3*v
def vzz(v=.3,d=.9):t=_t(d);f=120+600*t/d;return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.1)*v
def clang(v=.4):t=_t(.6);return sum(np.sin(2*np.pi*f*t) for f in [620,1480,2350,3900])/4*np.exp(-t*9)*v
RECOIL=wt('P1','ay')-.08;FIRE=wt('B2','çek')+.15;PULLC=wt('P3','yakal')-.15;STOPC=E('P3')+.35;REV=E('P4')+.15
BIN0=S('B1')-1.2;FAST0=S('T2')+.3
m=Mix(D)
m.music(0,FIRE-.4,'sneaky',112,.42,True);m.silence(FIRE-.45,FIRE+1.2)
m.music(FIRE+1.2,PULLC-.6,'party',124,.42,True);m.silence(PULLC-.6,STOPC+.2)
m.music(STOPC+.4,REV,'happy',116,.45,True);m.silence(REV,REV+1.4);m.music(REV+1.5,D,'party',124,.45,True)
# alarm bed: periodic bursts while ringing
t=0.0
while t<STOPC:
    fast=FAST0<=t<PULLC;d=.55 if fast else .9
    m.fx(alarm(.07 if not(RECOIL-.1<t<RECOIL+1) else .14,d*.75,22 if fast else 14),t);t+=d+(.15 if fast else .6)
m.fx(thud(.4,.3),RECOIL);m.fx(ring(.35),RECOIL+.05);m.fx(boing(.3,500,180,.5),RECOIL+.05)
m.fx(whoosh(.3),BIN0);m.fx(sparkle(.2),BIN0+.2);m.fx(thud(.3,.2),BIN0+1.4)
m.fx(tick(.35),FIRE-.1);m.fx(vzz(.3,.9),FIRE)
for i in range(3):m.fx(clang(.45),FIRE+.85+i*.12)
m.fx(squelch_ := pop(.25),wt('P3','cımbız'))
m.fx(pop(.5),PULLC);m.fx(sparkle(.25),PULLC+.1);m.fx(tick(.3),STOPC-.05)
m.fx(vzz(.35,1.0),REV);m.fx(meow(.3),REV+.4);m.fx(whoosh(.3),REV+.4);m.fx(thud(.45,.3),REV+1.15);m.fx(thud(.4,.3),REV+1.3)
m.fx(bark(.18),S('T2')+1.0);m.fx(bark(.18),5.4);m.fx(bark(.2),D-1.6)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
