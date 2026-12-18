from sfx import *
from sfx import _env,_sweep
from score import cue, stinger, add
import numpy as np
SR=44100;D=32.67;POP=24.7
_t=lambda d:np.arange(int(SR*d))/SR
def whistle(v=.3,d=.55):t=_t(d);f=2300+180*np.sign(np.sin(2*np.pi*28*t));return np.sin(2*np.pi*np.cumsum(f)/SR)*_env(len(t),.01,.08)*v
def blow(v=.12,d=.5):t=_t(d);return noise(d,400,3000)*np.sin(np.pi*t/d)*v
def deflate(v=.3,d=1.8):t=_t(d);f=700+300*np.sin(t*45)-200*t;return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4*np.exp(-t*.6)*v+noise(d,1000,5000)*.3*v*np.exp(-t)
def pumpk(v=.18):return noise(.18,600,4000)*np.exp(-_t(.18)*14)*v
def bang(v=.8):t=_t(.9);return (noise(.9,30,3000)*np.exp(-t*7)+np.sin(2*np.pi*55*t)*np.exp(-t*5))*v
def machine(v=.12,d=2.2):t=_t(d);return (np.sign(np.sin(2*np.pi*90*t))*.3+noise(d,200,1200))*v*np.minimum(1,t*4)
def dino(v=.3):t=_t(.35);return np.sin(2*np.pi*np.cumsum(900+500*np.sin(t*30))/SR)*np.sin(np.pi*t/.35)*v
m=Mix(D);m.fx(noise(D,40,260)*.003,0)
m.fx(whistle(.32),0.05);m.fx(pop(.3),0.25)
add(m,cue('march',0.3,9.6,124,60),0.3,.42)
for k in np.arange(3.8,8.0,.55):m.fx(blow(.08),k)
for k in np.arange(3.9,5.8,.28):m.fx(blow(.12,.25),k)
m.fx(deflate(.3),5.9);m.fx(bark(.28),6.0);m.fx(bark(.25),6.8);m.fx(dino(.2),6.3);m.fx(thud(.15,.1),7.7)
m.fx(sparkle(.25),9.0)
add(m,cue('sneaky',9.7,14.5,112,57),9.7,.38)
for k in np.arange(10.3,14.0,.45):m.fx(pumpk(.2),k)
for k in np.arange(11.3,14.0,.5):m.fx(blow(.12,.4),k)
m.fx(sparkle(.25),13.9)
add(m,cue('tense',14.6,19.0,120,57),14.6,.33)
m.fx(bonk(.4),17.8);m.fx(machine(.12,2.2),17.85);m.fx(slide_up(.25,1.4),18.0)
add(m,cue('happy',19.2,POP,128,60),19.2,.4);m.fx(slide_up(.2,.8),19.0)
m.fx(dino(.3),23.3);m.fx(boing(.35,200,700,.45),24.25);m.fx(bang(.75),POP);m.fx(whoosh(.35,.4),POP+.05)
m.fx(thud(.45),POP+.45);m.fx(thud(.35),POP+.47);m.fx(meow(.3,.5),POP+.15);m.fx(bark(.3),POP+.3)
m.fx(blow(.08,.5),25.55);m.fx(squeak(.25),25.9);m.fx(squeak(.25),26.1);m.fx(pop(.3),26.15)
add(m,stinger('drumroll'),26.3,.35);add(m,stinger('fanfare'),27.9,.5);m.fx(sparkle(.35),27.9);m.fx(dino(.3),28.0)
add(m,stinger('sadtrombone'),30.5,.4);m.fx(pop(.3),30.5);m.fx(pop(.3),31.0)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
