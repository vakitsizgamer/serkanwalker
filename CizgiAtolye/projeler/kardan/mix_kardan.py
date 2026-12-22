from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np
D=29.8
def cit(v): t=_t(.11);return noise(.11,1400,6500)*np.exp(-t*42)*v
def pop(v): t=_t(.12);return np.sin(2*np.pi*np.cumsum(420+2600*t)/SR)*np.exp(-t*30)*v
def kar(v,d=.16): t=_t(d);return noise(d,500,3200)*np.exp(-t*26)*v
def pof(v): t=_t(.7);return (noise(.7,120,1500)*np.exp(-t*7)+.8*np.sin(2*np.pi*np.cumsum(95-60*t)/SR)*np.exp(-t*8))*v
def ates(d,v): t=_t(d);return noise(d,180,2600)*(.75+.25*np.sin(2*np.pi*13*t))*np.minimum(1,np.minimum(t*9,(d-t)*6))*v
def tis(d,v): t=_t(d);return noise(d,3500,9500)*np.minimum(1,np.minimum(t*8,(d-t)*3))*v
def damla(v): t=_t(.13);return np.sin(2*np.pi*np.cumsum(900+3200*t)/SR)*np.exp(-t*32)*v
m=Mix(D)
for mood,a,b,bpm,key,g in [('happy',0,2.9,126,60,.4),('sneaky',2.9,6.1,112,60,.4),('happy',6.1,7.2,126,60,.4),('march',7.7,10.85,116,57,.38),('sneaky',10.85,13.7,108,57,.4),('tense',14.5,16.9,120,57,.36),('march',16.95,19.2,138,57,.4),('sleepy',19.4,21.2,84,60,.36),('sneaky',22.7,26.3,116,62,.4),('happy',26.4,29.2,126,62,.4)]:
    add(m,cue(mood,a,b,bpm,key),a,g)
for j in (.52,7.15,13.75,29.35):
    m.fx(slide_up(.16,.22),j-.24);m.fx(pop(.6),j);m.fx(boing(.14,260,520,.25),j+.02)
    if j<29:m.fx(kar(.5),j+.33)
for a,b in ((1.55,2.6),(7.75,8.5),(14.55,15.3)):
    t=a
    while t<b:m.fx(cit(.42),t);t+=.17
m.fx(gasp(.24),.6);m.fx(bark(.2),2.65);m.fx(bark(.2),8.55)
for t in (3.9,9.75,25.55):m.fx(kar(.35,.1),t)
m.fx(whoosh(.13,.3),4.4);m.fx(squeak(.16),5.1);m.fx(sparkle(.2),5.4);add(m,stinger('hit'),7.3,.3)
for t in (8.35,8.85):m.fx(kar(.6),t)
m.fx(sparkle(.24),10.2);m.fx(whoosh(.13,.3),11.0);m.fx(squeak(.16),11.8)
m.fx(gasp(.2),15.75);m.fx(slide_up(.24,1.1),15.85);m.fx(tis(1.0,.12),15.95)
m.fx(ates(2.1,.5),16.97);m.fx(tis(2.2,.16),17.6);m.fx(slide_down(.18,1.4),17.5);m.fx(gasp(.2),17.1)
add(m,stinger('sadtrombone'),19.5,.34)
for s in (19.75,20.1,20.45,20.8,21.05):m.fx(damla(.32),s+.42)
m.fx(squeak(.12),20.95);m.fx(slide_down(.24,.36),21.35);m.fx(pof(.85),21.72);m.fx(meow(.2,.35),21.95)
m.fx(whoosh(.18,.4),24.1);m.fx(pop(.4),24.52);m.fx(squeak(.2),26.28);m.fx(tada(.24),26.4)
m.fx(step_patter(.2,5,.13),27.0);m.fx(bark(.22),27.85);m.fx(gasp(.24),28.7)
m.save('mix.wav')
