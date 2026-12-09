from sfx import *
import numpy as np,json
SR=44100
Dd=json.load(open('data.json'));D=Dd['D'];LB={l['lbl']:l for l in Dd['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
import re
def wt(k,p):
    for x in LB[k]['w']:
        if re.sub('[^a-zçğıöşü]','',x[2].lower()).startswith(p):return x[0]
    return S(k)
_t=lambda d:np.arange(int(SR*d))/SR
def squelch(v=.35,d=.4,f0=200,f1=70):t=_t(d);f=np.geomspace(f0,f1,len(t));return np.sin(2*np.pi*np.cumsum(f)/SR)*(1+.6*np.sin(2*np.pi*25*t))*np.exp(-t*5)*v
def stretch(v=.25,d=1.5):t=_t(d);f=300+250*t/d+30*np.sin(2*np.pi*9*t);return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4*np.sin(np.pi*t/d)*v
def spray(v=.3,d=1.1):x=np.random.default_rng(3).uniform(-1,1,int(SR*d));X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X[(f<2000)|(f>9000)]=0;x=np.fft.irfft(X,len(x));x/=np.abs(x).max();t=_t(d);return x*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.15)*v
def rollrum(v=.3,d=3.2):t=_t(d);return (np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82*t))*(.6+.4*np.sin(2*np.pi*3*t))*np.minimum(1,t/.4)*v
SPLAT=wt('P1','ay')-.12;STUCKT=wt('T2','eyma')-.1;TRIP=E('B1')+.2;LANDB=S('B2')+.75;LICK=wt('P2','yalama')+.25
CATJ0=wt('T3','mırmır')-.45;CHAIR=wt('T3','sandalye');LAMP=wt('T3','lamba');ROLL0=S('P3')-.1;CRASH=E('P3')+.05
SPRAY0=E('B3')+.1;POP=E('B3')+1.25;CATSTUCK=S('T4')+.9;DRIP2=E('T5')+.15
m=Mix(D)
m.music(0,ROLL0,'sneaky',108,.45,True)
m.music(ROLL0,CRASH,'party',140,.5,True);m.silence(CRASH-.05,CRASH+1.3)
m.music(CRASH+1.3,POP-.3,'sneaky',108,.45,False);m.silence(POP-.35,POP)
m.music(POP+.2,D,'happy',118,.5,True)
m.fx(pop(.3),.15);m.fx(sparkle(.25),.4)
m.fx(squelch(.45,.5),SPLAT-.3);m.fx(splash(.25),SPLAT)
m.fx(stretch(.18,STUCKT-wt('T2','bir')),wt('T2','bir'));m.fx(squelch(.45),STUCKT);m.fx(boing(.25,300,120,.4),STUCKT+.05)
m.fx(step_patter(.15,6,.1),S('B1')-1.1);m.fx(squelch(.3,.3),TRIP-.05);m.fx(slide_up(.3,.5),TRIP);m.fx(whoosh(.3),TRIP+.2);m.fx(squelch(.5,.5),LANDB)
m.fx(step_patter(.12,5,.1),S('P2')-.2);m.fx(squelch(.4,.35,400,150),LICK);m.fx(bark(.2),LICK+.5)
m.fx(meow(.25),CATJ0);m.fx(whoosh(.25),CATJ0+.1);m.fx(squelch(.35),CATJ0+.65)
m.fx(whoosh(.3),CHAIR);m.fx(squelch(.35),CHAIR+.5);m.fx(whoosh(.3),LAMP);m.fx(squelch(.35),LAMP+.5)
m.fx(rollrum(.3,CRASH-ROLL0),ROLL0);m.fx(thud(.6,.5),CRASH);m.fx(bonk(.4),CRASH+.05)
m.fx(step_patter(.1,6,.14),CRASH+.55);m.fx(DZ_ := pop(.25),wt('B3','bu')-.2)
m.fx(spray(.3,1.15),SPRAY0);m.fx(splash(.3),SPRAY0+.3)
m.fx(pop(.6),POP);m.fx(boing(.35,150,600,.5),POP+.05);m.fx(splash(.35),POP+.1);m.fx(thud(.3,.2),POP+.65)
m.fx(meow(.3),S('T4')-.1);m.fx(step_patter(.12,6,.1),S('T4')-.2);m.fx(squelch(.45),CATSTUCK);m.fx(meow(.25,700),CATSTUCK+.4)
m.fx(squelch(.3,.3,300,120),DRIP2-.8);m.fx(whoosh(.2),DRIP2-.6);m.fx(squelch(.5,.5),DRIP2);m.fx(boing(.25,400,150,.4),DRIP2+.1)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
