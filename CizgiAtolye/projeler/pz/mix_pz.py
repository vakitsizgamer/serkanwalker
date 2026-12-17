from sfx import *
from sfx import _env,_sweep
from score import cue, stinger, add
import numpy as np,json
SR=44100;E=json.load(open('events.json'));D=E['END']
_t=lambda d:np.arange(int(SR*d))/SR
def splat(v=.4):return noise(.25,200,3000)*_env(int(SR*.25),.002,.15)*v
def beep(v=.25,f=1760):t=_t(.25);return np.sign(np.sin(2*np.pi*f*t))*.4*np.minimum(1,(.25-t)*20)*v
def boom(v=.7,d=1.6):t=_t(d);return (noise(d,30,900)*1.2+np.sin(2*np.pi*(55-20*t/d)*t))*np.exp(-t*2.5)*np.minimum(1,t*200)*v
def rumble(v=.2,d=3.0):t=_t(d);return noise(d,30,200)*np.minimum(1,t/d*1.3)*v*(1+.5*np.sin(2*np.pi*9*t))
def rewind(v=.25,d=.6):t=_t(d);return np.sign(np.sin(2*np.pi*np.cumsum(900+2500*t/d)/SR))*.25*v+noise(d,2000,8000)*.4*v
def crunch(v=.2):return noise(.09,800,5000)*_env(int(SR*.09),.002,.05)*v
def stretch(v=.25,d=.6):return _sweep(250,700,d)*_env(int(SR*d),.02,.1)*v
m=Mix(D)
m.fx(noise(D,40,260)*.006,0)
hb=E['BURST']; hk=(.2/.95)  # kanca: patlama
m.fx(boom(.6,1.4),hk);m.fx(meow(.3,.5),hk+.2);m.fx(rewind(.3,E['REWE']-E['HOOKE']),E['HOOKE'])
add(m,cue('happy',E['REWE'],E['P6']-.2,124,60),E['REWE'],.75)
m.fx(pop(.35),E['BREAD1']);m.fx(pop(.35),E['BREAD2'])
m.fx(squeak(.25),E['KETCH']);m.fx(splat(.45),E['SPLAT']);m.fx(bark(.3),E['SPLAT']+.15);m.fx(squeak(.15),E['LICK'])
m.fx(sparkle(.2),E['CH1'])
m.fx(whoosh(.2,.3),E['BOWLG']-.1)
for i,h in enumerate(E['HANDS']):m.fx(sparkle(.18+.04*i),h)
m.fx(whoosh(.3,.4),E['DUMP']-.15);m.fx(thud(.55,.3),E['DUMP']+.3);m.fx(boing(.3,160,420,.5),E['DUMP']+.45)
add(m,cue('sneaky',E['P6']-.2,E['P7']-.3,108,57),E['P6']-.2,.7)
m.fx(pop(.25),E['TCORN']);m.fx(pop(.25),E['TOLIV']);m.fx(step_patter(.12,6,.1),E['STEAL0']);m.fx(boing(.25,300,700,.3),E['GRAB']-.35);m.fx(crunch(.3),E['GRAB']);m.fx(step_patter(.12,8,.1),E['GRAB']+.3)
for i in range(6):m.fx(crunch(.18),E['STEAL1']+.2+i*.45)
add(m,cue('march',E['P7']-.3,E['SHK'],116,60),E['P7']-.3,.65)
m.fx(beep(.25),E['PRESS']);m.fx(whoosh(.3,.9),E['TRAYF'][0]);m.fx(thud(.35,.15),E['DOOR2'][1]);m.fx(tick(.3),E['DOOR2'][1]+.3)
add(m,cue('tense',E['SHK'],hb-.25,132,57),E['SHK'],.75);m.fx(rumble(.25,hb-E['SHK']),E['SHK'])
m.fx(boom(.75,1.6),hb);add(m,stinger('hit'),hb,.8);m.fx(meow(.35,.6),hb+.15);m.fx(splash(.4,1.0),hb+.2);m.fx(slide_down(.25,.5),hb)
m.fx(thud(.3,.15),E['FLY1'][1]);m.fx(thud(.3,.15),E['CATJ'][1])
for i in range(7):m.fx(crunch(.22),E['EAT'][0]+i*.32)
m.fx(purr(.18,1.4),E['EAT'][1]-.4)
add(m,cue('happy',E['FLY2'][0]-.5,D,124,60),E['FLY2'][0]-.5,.7)
m.fx(pop(.3),E['PICK']);m.fx(stretch(.25,.7),E['BITE']);m.fx(bark(.3),E['YANK']-.3);m.fx(whoosh(.3,.4),E['YANK']);m.fx(bonk(.5),E['SNAP']+.2)
m.fx(sparkle(.3),E['T5']+.1)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
