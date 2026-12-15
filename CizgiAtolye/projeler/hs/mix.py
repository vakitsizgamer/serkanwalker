from sfx import *
from score import cue,stinger,add
import numpy as np,json
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def drip(v=.25):t=_t(.18);f=900+1400*t/.18;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*18)*v
def splat(v=.35):return noise(.25,200,3000)*np.exp(-_t(.25)[:int(SR*.25)]*14)*v
def chomp(v=.3):return noise(.09,800,5000)*np.exp(-_t(.09)[:int(SR*.09)]*40)*v
def rumble(v=.4,d=1.1):t=_t(d);return (noise(d,30,180)*.8+np.sin(2*np.pi*45*t)*.4)*np.minimum(1,t*8)*np.minimum(1,(d-t)*4)*v
def chirp(v=.2):t=_t(.22);f=900+700*np.sin(t*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)*v
DR1,DR2,MEL,POUR,CAR,DINO,LAND,CAT,FLW=[EV[k] for k in ['DRIP1','DRIP2','MELON','POUR','CARROT','DINO','LAND','CAT','FLOWER']]
TOM0,TOMHIT=.3,.78;OUTRO=E('B3')+.3
m=Mix(D);m.voice('voice.wav',1.0)
m.fx(drip(.25),0.05);m.fx(boing(.35,180,620,.4),TOM0);m.fx(whoosh(.2,.35),TOM0+.1);m.fx(splat(.4),TOMHIT);add(m,stinger('hit',50),TOMHIT,.3,False)
add(m,cue('happy',1.0,MEL,112,60),1.0,.5)
m.fx(step_patter(.12,6,.15),.45)
m.fx(drip(.22),DR2-.05);m.fx(drip(.22),DR2+.2);m.fx(pop(.35),MEL);m.fx(boing(.3,120,380,.5),MEL+.05)
add(m,cue('march',MEL+.4,S('P2'),132,57),MEL+.4,.5)
m.fx(rumble(.2,1.5),MEL+.5);m.fx(bark(.25,1000),MEL+.9);m.fx(step_patter(.14,8,.1),MEL+1.0)
m.fx(rumble(.15,1.2),S('P2')+1.2);m.fx(bark(.2,900),S('P2')+2.4)
add(m,cue('sneaky',S('P2')+.2,POUR,104,62),S('P2')+.2,.45)
for i in range(6):m.fx(drip(.18),POUR+i*.12)
m.fx(whoosh(.25,.5),POUR+.9);m.fx(thud(.25),POUR+1.5)
add(m,cue('tense',CAR-.6,DINO,120,55),CAR-.6,.45)
m.fx(rumble(.45,1.2),CAR);m.fx(slide_up(.3,1.0),CAR+.05);add(m,stinger('rise',48),CAR,.35,False)
m.fx(chirp(.22),DINO);m.fx(boing(.2,300,700,.3),DINO+.4)
t=DINO+.45
while t<LAND-.05:m.fx(chomp(.3),t);t+=1/3
m.fx(slide_down(.25,.7),LAND-.1);m.fx(thud(.35),LAND+.6);m.fx(chirp(.2),LAND+.1)
add(m,cue('happy',LAND+.5,OUTRO,118,60),LAND+.5,.45)
m.fx(squeak(.15),CAT);m.fx(whoosh(.2,.4),CAT+.15);m.fx(bonk(.4),CAT+.7);m.fx(meow(.25,.5),CAT+.75)
m.fx(sparkle(.25),FLW);m.fx(boing(.22,400,900,.4),FLW+.1)
add(m,stinger('sadtrombone',58),E('P4')+.05,.3,False)
m.fx(whoosh(.3,.5),OUTRO);m.fx(tada(.3),OUTRO+.15)
add(m,cue('happy',OUTRO,D,124,60,end_hit=True),OUTRO,.5)
m.fx(noise(D,40,260)*.008,0)
m.save('mix.wav');print('ok',D)
