from sfx import *
from score import cue,stinger,add
import numpy as np,json
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def beep(v=.2,f=880,d=.12):t=_t(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*40)*v
def zap(v=.35,d=.5):t=_t(d);f=300+2500*np.abs(np.sin(t*90));return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(1-t/d)**2*v*.5+noise(d,2000,8000)[:len(t)]*(1-t/d)*v*.4
def ding(v=.3):t=_t(1.2);return (np.sin(2*np.pi*1568*t)+.5*np.sin(2*np.pi*2350*t))*np.exp(-t*4)*v
FL,TIMF,HANDS,BARK,ANT,DING,P2E=EV['FLASH'],EV['TIMF'],EV['HANDS'],EV['BARK'],EV['ANT'],EV['DING'],EV['POFI2']
OUT0=S('B2')+.6;CATS=E('P10')+.15;OUTRO=CATS+1.0
m=Mix(D);m.voice('voice.wav',1.0)
# kanca: zıplama, vınlama, kopyalama
m.fx(boing(.25,250,600,.35),0.0);m.fx(slide_up(.2,.4),.15);m.fx(zap(.45,.6),FL-.1);add(m,stinger('hit',48),FL,.45,False);m.fx(sparkle(.35),FL+.05)
for i,d in enumerate([.25,.38,.5]):m.fx(pop(.3),FL+d)
add(m,cue('sneaky',FL+.6,TIMF[0],112,62),FL+.6,.55)
# sayaç
d=TIMF[1]-TIMF[0]
for i in range(3):m.fx(tick(.35),TIMF[0]+i*d/3);m.fx(beep(.12,660 if i<2 else 990),TIMF[0]+i*d/3)
add(m,cue('tense',TIMF[0],TIMF[1],120,52),TIMF[0],.5);m.fx(beep(.2,1320,.25),TIMF[1])
add(m,cue('sneaky',TIMF[1],S('T6'),112,60),TIMF[1],.55)
m.fx(whoosh(.2,.35),HANDS)
add(m,stinger('fall',67),S('P4')+1.3,.35,False)        # "ayna kopyası!"
m.fx(bark(.3,1000),BARK);m.fx(bark(.25,1100),BARK+.42)
for i in range(3):m.fx(boing(.18,300+i*120,800,.25),ANT+i*.15)
add(m,stinger('fall',64),S('P6')+.9,.35,False)        # "sen de kopyasın!"
# cevap
add(m,stinger('fanfare',60),S('T6')+.2,.5,False);m.fx(sparkle(.3),S('T6')+.25)
add(m,cue('happy',S('T6')+1.2,DING,124,60),S('T6')+1.2,.55)
m.fx(step_patter(.14,10,.1),OUT0);m.fx(zip_(.2),OUT0+1.6)
# ikinci kopyalama
m.silence(DING-.35,DING);m.fx(zap(.4,.5),DING-.05);m.fx(ding(.3),DING+.05)
add(m,cue('tense',DING+.3,P2E,100,55),DING+.3,.45)
m.fx(step_patter(.12,5,.18),P2E)
add(m,stinger('hit',43),S('P9')+.1,.45,False)
add(m,stinger('sadtrombone',58),S('P10')+.1,.45,False)
# beş kedi
for i in range(5):m.fx(purr(.12,.8),CATS+.1+i*.06)
m.fx(pop(.3),CATS+.15);m.fx(meow(.25,.4),CATS+.55)
m.fx(whoosh(.3,.5),OUTRO);m.fx(tada(.3),OUTRO+.15)
add(m,cue('happy',CATS,D,124,60,end_hit=True),CATS,.5)
m.fx(noise(D,40,260)*.01,0)
m.save('mix.wav');print('ok',D)
