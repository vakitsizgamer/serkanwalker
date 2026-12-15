import sys,os;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sfx import *
from score import cue,stinger,add
from bed import bed
import numpy as np
INTRO,RT,COUNT,OUT,N=4.0,23.0,15.0,6.0,4;D=INTRO+N*RT+OUT
m=Mix(D)
add(m,stinger('fanfare',62),.05,.2,False);m.fx(whoosh(.3,.5),0)
for r in range(N):
    t0=INTRO+r*RT;m.fx(whoosh(.3,.5),t0)
    for k in range(1,int(COUNT)):m.fx(tick(.25 if COUNT-k<=5 else .12),t0+.6+k)
    m.fx(slide_down(.3,.6),t0+COUNT+.6)
    for i in range(3):m.fx(pop(.35),t0+COUNT+.6+i*1.4);m.fx(sparkle(.2),t0+COUNT+.65+i*1.4)
to=INTRO+N*RT;m.fx(tada(.35),to+.1)
m._add(m.mus,bed('play',INTRO,to,1.1),INTRO);m._add(m.mus,bed('calm',to,D,1.1),to)
m.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'oyun.wav'));print('ok',D)
