"""Gıcırdayan Fıstık — konuşmasız: yumuşak fon + kareye senkron efektler."""
from sfx import *
from bed import bed
import numpy as np
D=34.5
_t=lambda d:np.arange(int(SR*d))/SR
SQF=[.15,1.5,4.0];BIG,BIGL=7.6,8.55;PATS=[5.85,6.35,6.85,7.35];FTH0,LOOP0,LOOP1=9.3,10.2,12.45
LOOPQ=[];x=LOOP0
while x<LOOP1:LOOPQ.append(round(x,2));x+=.25
PIT0,PIT1,VAC,POP,SWELL,BOOM=12.8,13.75,14.4,16.4,16.7,18.0
BONKC,GULP=19.55,20.65;SQN=[22.0,22.8];HAV1=23.4;FACE,AGAIN,NOPE,PUF=23.0,24.0,24.7,25.3
DUET=[26.0,26.4,26.8];DUETB=[26.2,26.6,27.0];CATJ,CATL,MEOW=28.0,28.6,29.0;OUTRO=31.2
def sq(v=.32,p=1.0):t=_t(.16);f=(1500+700*np.sin(t*44))*p;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.16)*v
def vac(d,v=.16):t=_t(d);x=noise(d,300,4000)*.6+np.sin(2*np.pi*(180+40*np.sin(t*3))*t)*.4;return x*np.minimum(1,t*6)*np.minimum(1,(d-t)*20)*v
def boom(v=.6,d=1.4):t=_t(d);return (noise(d,30,900)*1.0+np.sin(2*np.pi*55*t)*.6)*np.exp(-t*3)*np.minimum(1,t*400)*v
def gulp(v=.35):t=_t(.22);f=300-180*t/.22;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.22)*v
def pat(v=.25):return noise(.07,150,1200)*np.exp(-_t(.07)*50)*v
def swell(d,v=.2):t=_t(d);f=200+600*(t/d)**2;return np.sin(2*np.pi*np.cumsum(f)/SR)*(t/d)*v
m=Mix(D)
mus=np.zeros(m.n)
def B(mood,a,b,v=1.0):
    x=bed(mood,0,b-a,v);i=int(a*SR);n=min(len(x),m.n-i);fade=np.ones(n);k=int(SR*.6);fade[-k:]*=np.linspace(1,0,k) if n>k else 1;mus[i:i+n]+=x[:n]*fade
B('play',0,VAC);B('chase',VAC,BOOM,.9);B('play',BOOM+1.5,OUTRO);B('calm',OUTRO,D)
m.mus+=mus*1.6
for i,a in enumerate(SQF):m.fx(sq(.32,1+.1*i),a)
m.fx(whoosh(.18,.4),2.55);m.fx(step_patter(.1,4,.13),2.5)
m.fx(sq(.55,1.15),4.0);m.fx(boing(.25,300,900,.35),4.05)
for a in PATS:m.fx(pat(.3),a)
m.fx(sq(.45,.9),BIG);m.fx(slide_up(.25,.45),BIG+.02);m.fx(slide_down(.2,.45),BIG+.5);m.fx(thud(.35),BIGL)
m.fx(pop(.25),FTH0)
for i,a in enumerate(LOOPQ):m.fx(sq(.28,1+.06*(i%3)),a)
m.fx(step_patter(.16,8,.11),PIT0);m.fx(whoosh(.2,.5),PIT0)
m.fx(vac(BOOM-VAC),VAC);m.fx(pop(.45),POP);m.fx(sq(.3,1.3),POP+.03);m.fx(swell(BOOM-SWELL),SWELL)
m.fx(boom(.7),BOOM)
m.fx(whoosh(.2,.6),BOOM+.2);m.fx(bonk(.4),BONKC);m.fx(meow(.2,.4),BONKC+.1);m.fx(gulp(.45),GULP)
m.fx(sq(.36,.85),SQN[0]);m.fx(sq(.38,.85),SQN[1])
m.fx(bark(.28,900),HAV1);m.fx(gasp(.2),AGAIN-.1);m.fx(slide_up(.15,.3),AGAIN)
m.fx(whoosh(.12,.3),NOPE);m.fx(whoosh(.12,.3),NOPE+.3)
m.fx(noise(.4,100,1500)*np.exp(-_t(.4)*8)*.25,PUF);m.fx(slide_down(.18,.5),PUF+.1)
for a in DUET:m.fx(sq(.33,.85),a)
for a in DUETB:m.fx(bark(.25,950),a)
m.fx(sq(.45,.8),CATJ-.05);m.fx(whoosh(.2,.5),CATJ);m.fx(thud(.3),CATL);m.fx(meow(.3,.6),MEOW)
m.fx(whoosh(.25,.5),OUTRO);m.fx(tada(.28),OUTRO+.15)
m.save('mix.wav');print('ok',D)
