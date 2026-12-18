from sfx import *
from sfx import _env,_sweep
from score import cue, stinger, add
import numpy as np,json
SR=44100;E=json.load(open('events.json'));D=E['END']
_t=lambda d:np.arange(int(SR*d))/SR
def lick(v=.25,d=.35):t=_t(d);return noise(d,300,2500)*np.sin(np.pi*t/d)*(.6+.4*np.sin(t*40))*v
def hum(v=.05,d=1.0):t=_t(d);return (np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*220*t))*v
def scan(v=.08,d=.9):t=_t(d);return noise(d,800,3000)*np.sin(np.pi*t/d)*v
def spark(v=.5):t=_t(.4);return noise(.4,2000,10000)*np.exp(-t*12)*(1+np.sign(np.sin(t*400)))*.5*v
def powerdown(v=.3,d=.8):t=_t(d);return np.sin(2*np.pi*np.cumsum(300-260*t/d)/SR)*np.exp(-t*2)*v
def hiss(v=.3,d=.6):t=_t(d);return noise(d,3000,9000)*np.sin(np.pi*t/d)*v
m=Mix(D);m.fx(noise(D,40,260)*.004,0)
on=E['UNPLUG'];m.fx(hum(.04,on),0)
for k in np.arange(0,on,1/0.6):m.fx(scan(.06),k)
m.fx(sparkle(.3),0.0)
add(m,cue('sneaky',0,E['TURN'][0],100,57),0,.45)
m.fx(whoosh(.35,.3),E['TURN'][0]);add(m,stinger('hit'),E['TURN'][1],.5)
add(m,cue('tense',E['TURN'][1]+.3,E['DG'],110,57),E['TURN'][1]+.3,.4)
add(m,cue('happy',E['DG'],E['HOP'][0],128,60),E['DG'],.5)
m.fx(boing(.3,200,600,.4),E['JUMP0'][0]);m.fx(thud(.2,.1),E['JUMP0'][1])
m.fx(lick(.35),E['LICKA']);m.fx(bark(.25),E['LICKA']+.4)
m.fx(boing(.3,250,700,.4),E['JUMP'][0]);m.fx(thud(.2,.1),E['JUMP'][1]);m.fx(lick(.35),E['LICKB'])
m.fx(slide_up(.2),E['SPIN'][0]);m.fx(tick(.15) if True else 0,E['SPIN'][1])
add(m,cue('sneaky',E['HOP'][0]-1.5,E['REACH'],100,57),E['HOP'][0]-1.5,.4)
m.fx(boing(.3,300,800,.3),E['HOP'][0]);m.fx(bonk(.5),E['BONK']);m.fx(sparkle(.35),E['BONK']+.05)
for i in range(8):m.fx(scan(.12,.25),E['BONK']+.1+i*.12)
m.fx(pop(.35),E['MINI'][1]);m.fx(squeak(.25),E['MINI'][1]+.3)
m.fx(hiss(.35),E['HISS']);m.fx(meow(.3,.5),E['HISS']+.3);m.fx(whoosh(.3,.4),E['CATJ'][0])
m.fx(spark(.6),E['UNPLUG']);m.fx(powerdown(.35),E['UNPLUG']+.05)
add(m,cue('happy',E['UNPLUG']+.3,E['CRISE'][0],118,60),E['UNPLUG']+.3,.35)
m.fx(slide_up(.3),E['CRISE'][0]);m.fx(sparkle(.35),E['CRISE'][1]);add(m,stinger('hit'),E['T5E']-.9,.5)
add(m,stinger('fanfare'),E['T5E']+.15,.45)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
