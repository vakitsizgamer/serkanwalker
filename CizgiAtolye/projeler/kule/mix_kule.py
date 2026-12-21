import sys,json;sys.path.insert(0,'.')
from sfx import *
from sfx import _env,_sweep,_t
from score import cue,stinger,add
import numpy as np
D=25.5;ev=json.loads(open('ev.json').read())
def tahta(v,p=1.0):  # tahta küp tıkırtısı: iki rezonans + kısa gürültü
    t=_t(.16);return (np.sin(2*np.pi*620*p*t)*np.exp(-t*48)+.6*np.sin(2*np.pi*1370*p*t)*np.exp(-t*75)+.35*noise(.16,800,5000)*np.exp(-t*140))*v
def tup(v): t=_t(.18);return np.sin(2*np.pi*np.cumsum(170-300*t)/SR)*np.exp(-t*22)*v
m=Mix(D);P={'k1':1.0,'k2':1.12,'k3':.92,'k4':1.25}
for e in ev:                      # sesler fizik motorunun gerçek çarpma anlarından
    if 'pati' in e[4:6]:continue
    k=next(x for x in e[4:6] if x in P);v=min(.55,.14+e[3]/900)
    m.fx(tahta(v,P[k]),e[0])
    if 'z' in e[4:6]:m.fx(tup(v*.8),e[0])
    if e[4]in'PT' or e[5]in'PT':m.fx(boing(.22,220,420,.3),e[0])
add(m,cue('sneaky',0,3.6,112,60),0,.42)
add(m,cue('happy',3.6,12.2,116,60),3.6,.42)
add(m,cue('sneaky',12.2,14.3,100,57),12.2,.42)
add(m,cue('tense',14.7,17.3,120,57),14.7,.4)
add(m,cue('sneaky',18.4,25.5,96,60),18.4,.4)
m.fx(meow(.2,.4),.05)
for t in(4.25,6.85):m.fx(pop(.22),t);m.fx(tahta(.12,1.4),t)
m.fx(slide_up(.1,.45),4.35);m.fx(tahta(.4,1.12),5.82);m.fx(slide_up(.1,.4),6.95)
m.fx(whoosh(.4,.4),7.72);m.fx(_sweep(500,1100,.6)*_env(int(SR*.6),.02,.1)*.1,7.78)
m.fx(pop(.4),8.4);m.fx(tahta(.3),8.4);m.fx(tahta(.42),10.02);m.fx(sparkle(.22),10.15)
m.fx(boing(.2,240,480,.3),11.36);t=_t(.12);m.fx(noise(.12,900,7000)*np.exp(-t*45)*.6,11.55);add(m,stinger('fanfare'),11.6,.4)
m.fx(slide_up(.14,1.6),12.2);m.fx(gasp(.25),12.2);m.fx(whoosh(.35,.22),14.12)
t=_t(.3);m.fx((noise(.3,400,9000)*np.exp(-t*30)*1.0+np.sin(2*np.pi*120*t)*np.exp(-t*25)*.6),14.3)
m.fx(meow(.38,.4),14.36);m.fx(step_patter(.2,6,.09),14.45);m.fx(slide_down(.22,.55),14.95)
m.fx(bonk(.5),15.44)
t=_t(1.2);m.fx(noise(1.2,250,900)*(np.sin(2*np.pi*(5+6*t)*t)>.2)*t*.16,16.1);m.fx(slide_down(.16,.8),16.7)
m.fx(gasp(.3),16.9)
for i,x in enumerate((17.34,17.42,17.5,17.62,17.7)):m.fx(tahta(.5-.05*i,[.92,1.25,1.0,1.12,.85][i]),x);m.fx(tup(.35),x)
add(m,stinger('sadtrombone'),18.35,.38);m.fx(meow(.26,.5),20.3)
m.fx(whoosh(.25,.35),21.18);m.fx(tahta(.35),21.58);m.fx(boing(.2,260,420,.3),21.58);m.fx(purr(.22,1.6),21.9)
m.fx(bark(.2),22.2);m.fx(pop(.35),22.95);m.fx(pop(.35),23.65);m.fx(tada(.2),23.7)
m.save('mix.wav');print('ok')
