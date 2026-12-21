from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np
D=14
def tahta(v,p=1.0):
    t=_t(.16);return (np.sin(2*np.pi*620*p*t)*np.exp(-t*48)+.6*np.sin(2*np.pi*1370*p*t)*np.exp(-t*75)+.35*noise(.16,800,5000)*np.exp(-t*140))*v
def tup(v): t=_t(.18);return np.sin(2*np.pi*np.cumsum(170-300*t)/SR)*np.exp(-t*22)*v
def servo(d,v): t=_t(d);return (np.sin(2*np.pi*(210+25*np.sin(2*np.pi*3*t))*t)*.5+noise(d,300,1400)*.35)*np.minimum(1,np.minimum(t*8,(d-t)*8))*v
def klik(v): t=_t(.06);return noise(.06,1800,7000)*np.exp(-t*90)*v
def tutus(v): t=_t(.09);return (noise(.09,300,1800)*np.exp(-t*50)+.7*np.sin(2*np.pi*240*t)*np.exp(-t*45))*v
m=Mix(D)
add(m,cue('sneaky',0,4.8,112,60),0,.4);add(m,cue('happy',4.8,9.9,118,60),4.8,.4);add(m,cue('tense',9.9,11.9,120,57),9.9,.36);add(m,cue('happy',12.2,14,126,62),12.2,.42)
m.fx(klik(.5),.08);m.fx(slide_down(.22,.75),.14)
m.fx(tahta(.55),.91);m.fx(tup(.5),.91);m.fx(tahta(.3,1.1),1.2);m.fx(tahta(.22,.95),1.62);m.fx(gasp(.22),1.0)
m.fx(sparkle(.18),2.0);m.fx(step_patter(.16,3,.16),2.55);m.fx(whoosh(.14,.3),3.4)
m.fx(tutus(.6),3.86);m.fx(squeak(.12),3.95);m.fx(slide_up(.12,.5),4.35)
m.fx(step_patter(.2,8,.17),5.08);m.fx(squeak(.1),7.0);m.fx(tahta(.5,1.05),7.64);m.fx(tup(.3),7.64);m.fx(klik(.2),8.02);m.fx(tahta(.2,1.15),8.06)
m.fx(gasp(.25),8.44);m.fx(boing(.22,260,520,.3),8.95);m.fx(sparkle(.2),9.0);m.fx(bark(.16),9.3)
m.fx(servo(1.3,.16),9.62);m.fx(klik(.5),11.26);m.fx(slide_down(.22,.65),11.3)
m.fx(tahta(.6,.95),11.967);m.fx(tup(.5),11.967);m.fx(tahta(.2,1.1),12.08);m.fx(meow(.22,.35),12.15)
add(m,stinger('fanfare'),12.4,.4);m.fx(tada(.22),12.5);m.fx(bark(.18),12.9)
m.save('mix.wav')
