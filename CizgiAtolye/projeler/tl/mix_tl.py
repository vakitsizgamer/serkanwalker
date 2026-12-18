from sfx import *
from sfx import _env,_sweep
from score import cue, stinger, add
import numpy as np,json
SR=44100;E=json.load(open('events.json'));D=E['END']
_t=lambda d:np.arange(int(SR*d))/SR
def knock(v=.5):t=_t(.12);return (np.sin(2*np.pi*420*t)+noise(.12,800,4000)*.6)*np.exp(-t*45)*v
def lick(v=.25,d=.45):t=_t(d);return noise(d,300,2500)*np.sin(np.pi*t/d)*(.6+.4*np.sin(t*40))*v
def fog(v=.2,d=.5):t=_t(d);return noise(d,200,1500)*np.sin(np.pi*t/d)*v
def scratch(v=.3,d=.3):t=_t(d);return noise(d,2500,9000)*np.sin(np.pi*t/d)*(.5+.5*np.sign(np.sin(t*60)))*v
def whir(v=.2,d=1.5):t=_t(d);f=600+300*np.sin(t*8);return np.sin(2*np.pi*np.cumsum(f)/SR)*.3*v+noise(d,1500,6000)*.3*v
def crack(v=.6):t=_t(.6);return noise(.6,1500,9000)*np.exp(-t*7)*(1+np.sign(np.sin(t*300)))*.5*v
def rewind(v=.25,d=1.0):t=_t(d);return np.sign(np.sin(2*np.pi*np.cumsum(900+2500*t/d)/SR))*.25*v+noise(d,2000,8000)*.4*v
m=Mix(D);m.fx(noise(D,40,260)*.005,0)
for k in E['KN']:m.fx(knock(.55),k)
add(m,cue('happy',1.2,E['PULL'][0],118,60),1.2,.5)
m.fx(sparkle(.35),E['UIR']);m.fx(pop(.3),E['UIR']+.1)
m.fx(lick(.3),E['LICK']);m.fx(bark(.2),E['LICK']+.5);m.fx(fog(.25),E['FOG']-.1);m.fx(sparkle(.2),E['FOG']+.3)
m.fx(scratch(.35),E['CLAW']);m.fx(meow(.25,.5),E['CLAW']+.1)
m.fx(slide_up(.3) if True else 0,E['PULL'][0]);m.fx(zip_(.35),E['PULL'][1]-.1)
m.fx(whir(.25,E['FF'][1]-E['FF'][0]),E['FF'][0]);add(m,cue('march',E['FF'][0],E['FF'][1],240,60),E['FF'][0],.45)
add(m,cue('sneaky',E['FF'][1]+.2,E['ZIN'][0],100,57),E['FF'][1]+.2,.45)
m.fx(whoosh(.35,.4),E['ZIN'][0]);m.fx(boing(.25,200,500,.4),E['ZIN'][1])
m.fx(whoosh(.35,.4),E['ZOUT'][0]);m.fx(squeak(.25),E['ZOUT'][1]);m.fx(whoosh(.3,.35),E['ZBACK'][0])
add(m,cue('tense',E['ZBACK'][1],E['PRESS'],120,57),E['ZBACK'][1],.45)
m.fx(pop(.5),E['PRESS']);m.fx(tada(.3),E['PRESS']+.05)
for i in range(14):m.fx(pop(.12),E['PRESS']+.1+i*.1)
m.fx(crack(.7),E['CRACK']);m.fx(thud(.35,.15),E['CRACK']);add(m,stinger('hit'),E['CRACK'],.6)
add(m,stinger('sadtrombone'),E['CRACK']+1.2,.45)
m.fx(rewind(.3,E['REW'][1]-E['REW'][0]),E['REW'][0])
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
