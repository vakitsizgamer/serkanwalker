from sfx import *
from sfx import _env,_sweep
from score import cue, stinger, add
import numpy as np,json
SR=44100;E=json.load(open('events.json'));D=E['END']
_t=lambda d:np.arange(int(SR*d))/SR
def crunch(v=.3):return noise(.12,900,6000)*_env(int(SR*.12),.002,.07)*v
def popc(v=.2):t=_t(.05);return np.sin(2*np.pi*900*t)*np.exp(-t*90)*v+noise(.05,2000,8000)*np.exp(-t*80)*v*.5
def boom(v=.6,d=1.2):t=_t(d);return (noise(d,30,900)*1.2+np.sin(2*np.pi*(55-20*t/d)*t))*np.exp(-t*2.5)*np.minimum(1,t*200)*v
def roar(v=.4,d=1.1):t=_t(d);return (np.sign(np.sin(2*np.pi*(90+40*np.sin(t*20))*t))*.4+noise(d,100,1500)*.8)*np.minimum(1,t*12)*np.exp(-t*1.4)*v
def rewind(v=.25,d=.6):t=_t(d);return np.sign(np.sin(2*np.pi*np.cumsum(900+2500*t/d)/SR))*.25*v+noise(d,2000,8000)*.4*v
def click(v=.3):return noise(.04,1500,6000)*_env(int(SR*.04),.001,.03)*v
m=Mix(D);m.fx(noise(D,40,260)*.006,0)
hk=.1/.95
m.fx(boom(.5),hk);[m.fx(popc(.2),hk+i*.07) for i in range(12)];m.fx(rewind(.3,.6),E['HOOKE'])
add(m,cue('happy',E['REWE'],E['DIM'][1],118,60),E['REWE'],.6)
m.fx(click(.4),E['DIM'][0]);add(m,cue('sneaky',E['DIM'][1],E['SCR'][0],100,57),E['DIM'][1],.5)
m.fx(boing(.3,200,600,.4),E['KOVA'])
for e in E['EATS']:[m.fx(crunch(.45),e+.4+k*.08) for k in range(4)]
m.fx(pop(.4),E['FPOP']);m.fx(bark(.3),E['FPOP']+.3)
m.fx(sparkle(.3),E['GLS'][0]);m.fx(whoosh(.25,.5),E['GLS'][0])
m.fx(boing(.25,250,600,.4),E['CATJ'][0]);m.fx(thud(.3,.12),E['CATJ'][1]);m.fx(purr(.15,1.5),E['CATJ'][1]+.2)
add(m,cue('tense',E['SCR'][0],E['ROAR'],120,57),E['SCR'][0],.6);m.fx(roar(.25,.9),E['MONST']+.3)
m.fx(roar(.5,1.1),E['ROAR']);m.fx(boom(.6),E['BURST']);add(m,stinger('hit'),E['BURST'],.7)
for i in range(30):m.fx(popc(.15),E['BURST']+i*.08)
m.fx(meow(.3,.5),E['CATOFF'][0])
m.fx(click(.4),E['LIGHTS']);add(m,stinger('sadtrombone'),E['LIGHTS']+.2,.5)
add(m,cue('happy',E['STUFF']-.5,D,118,60),E['STUFF']-.5,.6);m.fx(sparkle(.3),E['T5']+.1)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
