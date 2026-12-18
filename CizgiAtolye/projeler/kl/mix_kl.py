from sfx import *
from sfx import _env,_sweep
from score import cue, stinger, add
import numpy as np
SR=44100;D=35.41;ST=22.5
_t=lambda d:np.arange(int(SR*d))/SR
def beep(v=.25):t=_t(.12);return np.sin(2*np.pi*1800*t)*_env(len(t),.002,.03)*v
def hum(v=.04,d=1.0):t=_t(d);return (noise(d,100,600))*v
def fan(v=.1,d=1.0):t=_t(d);return noise(d,200,2500)*(1+.3*np.sin(2*np.pi*14*t))*v*np.minimum(1,t*3)
def wind(v=.25,d=4.0):t=_t(d);return noise(d,300,4000)*(0.6+0.4*np.sin(t*3))*np.sin(np.pi*t/d)**.5*v
def crack(v=.4):t=_t(.4);return noise(.4,1500,9000)*np.exp(-t*10)*(np.sin(t*900)>0)*v
def drip(v=.2):t=_t(.2);return np.sin(2*np.pi*np.cumsum(900+1500*t)/SR)*np.exp(-t*20)*v
def chatter(v=.15,d=1.2):t=_t(d);return noise(d,1500,5000)*(np.sin(2*np.pi*18*t)>0.3)*v
m=Mix(D);m.fx(hum(.025,ST),0)
add(m,cue('sneaky',0,10.2,104,57),0,.4)
m.fx(beep(.28),3.4);m.fx(whoosh(.3,.25),3.1);m.fx(chatter(.12),3.5);m.fx(whoosh(.3,.25),7.4);m.fx(beep(.28),8.2)
add(m,cue('march',10.2,ST,122,60),10.2,.4)
m.fx(pop(.3),10.3);m.fx(fan(.09,ST-10.4),10.4);m.fx(pop(.3),11.55);m.fx(boing(.25,300,500,.3),11.6)
m.fx(step_patter(.15,7),12.2);m.fx(beep(.25),16.2);m.fx(sparkle(.2),16.25);m.fx(gasp(.3),19.0);m.fx(whoosh(.3,.3),19.9)
for i in range(4):m.fx(tick(.3),20.6+i*.2)
m.fx(beep(.3),22.35);add(m,stinger('hit'),ST,.5);m.fx(wind(.3,5.5),ST);m.fx(slide_down(.2,.6),ST+.1)
m.fx(crack(.45),23.3);m.fx(meow(.3,.5),ST+.35);m.fx(bark(.25),ST+.4);m.fx(chatter(.18,1.5),23.6)
add(m,cue('sleepy',27.6,32.6,90,57),27.6,.35)
m.fx(beep(.28),27.9);for_=[m.fx(drip(.2),28.3+i*.35) for i in range(4)]
m.fx(whoosh(.3,.35),30.9);m.fx(thud(.2,.15),31.85)
m.fx(boing(.3,200,600,.4),32.85);m.fx(beep(.3),33.2);add(m,stinger('sadtrombone'),33.4,.4);m.fx(pop(.3),33.6);m.fx(pop(.3),34.2)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok')
