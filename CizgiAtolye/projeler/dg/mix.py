from sfx import *
from score import cue,stinger,add
import numpy as np,json
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def beep(v=.2,f=880,d=.12):t=_t(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*40)*v
def click(v=.4):
    a=thud(v*.5,.12).copy();b=tick(v);a[:len(b)]+=b;return a
def chirp(v=.2):t=_t(.22);f=900+700*np.sin(t*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)*v   # Dino sesi
C1,C2,C3,GRN,CATJ,CATP,FISH=[EV[k] for k in ['CLICK1','CLICK2','CLICK3','GREEN','CATJ','CATP','FISH']]
OUTRO=E('T5')+.3
m=Mix(D);m.voice('voice.wav',1.0)
add(m,cue('tense',0,C1,96,57),0,.45)
for t in np.arange(.2,1.0,.25):m.fx(beep(.03,660,.05),t)            # parmak yaklaşırken gerilim tıkları
m.fx(step_patter(.12,6,.15),.4)                                      # Bıdık gelir
# 1. basış: disko
m.fx(click(.45),C1);add(m,stinger('hit',50),C1+.02,.35,False)
add(m,cue('happy',C1+.1,C2,128,62),C1+.1,.55)
m.fx(sparkle(.18),C1+.4);m.fx(chirp(.18),C1+1.5);m.fx(bark(.2,950),C1+2.4)
# 2. basış: yerçekimi kapalı
m.fx(click(.45),C2);m.fx(slide_up(.25,.9),C2+.1)
add(m,cue('sleepy',C2+.2,C3-1.3,84,65),C2+.2,.55)
m.fx(bark(.18,1100),C2+1.6);m.fx(whoosh(.2,.6),S('T3')+.3)
m.fx(slide_down(.2,1.1),C3-1.25)
# 3. basış: renkler
m.fx(click(.45),C3);m.fx(thud(.35),C3+.42);m.fx(thud(.3),C3+.5);m.fx(boing(.25,200,600,.4),C3+.1)
add(m,stinger('hit',45),C3+.05,.4,False)
add(m,cue('sneaky',S('P4')-.1,GRN,112,57),S('P4')-.1,.45)
# Dino yeşil düğmeye basar
m.fx(chirp(.22),GRN-.5);m.fx(click(.35),GRN);m.fx(sparkle(.25),GRN+.05);m.fx(slide_down(.2,.5),GRN+.05)
m.silence(GRN+.4,CATJ)
# Mırmır atlar, basar, balık düşer
m.fx(whoosh(.3,.5),CATJ);m.fx(pop(.2),CATJ+.75);m.fx(click(.4),CATP)
m.fx(slide_down(.25,.45),FISH);m.fx(splash(.2,.4),FISH+.45);m.fx(meow(.3,.5),FISH+.5);m.fx(purr(.12,1.6),FISH+1.1)
add(m,cue('sleepy',S('B3')-.2,E('P5')+.1,90,60),S('B3')-.2,.35)
add(m,stinger('sadtrombone',58),E('P5')+.02,.35,False)
m.fx(squeak(.2),S('T5')+.2)
m.fx(whoosh(.3,.5),OUTRO);m.fx(tada(.3),OUTRO+.15)
add(m,cue('happy',OUTRO,D,124,60,end_hit=True),OUTRO,.5)
m.fx(noise(D,40,260)*.01,0)
m.save('mix.wav');print('ok',D)
