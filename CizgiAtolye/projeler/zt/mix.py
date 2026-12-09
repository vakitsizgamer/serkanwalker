from sfx import *
from score import cue,stinger,add
import numpy as np,json
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def buzz(v=.35,d=.55):t=_t(d);return (np.sign(np.sin(2*np.pi*110*t))*.6+np.sin(2*np.pi*165*t)*.4)*(1-t/d)*v
def beep(v=.2,f=880,d=.12):t=_t(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*40)*v
def boom(v=.9):t=_t(1.6);return (noise(1.6,30,900)[:len(t)]*1.2+np.sin(2*np.pi*np.cumsum(70*np.exp(-t*2)+30)/SR))*np.exp(-t*2.6)*v
REV=EV['REVEAL']+.35;BZ1=EV['BUZZ1'];BZ2=EV['BUZZ2'];BOOM=EV['BOOM'];T1,T2,T3=EV['TIM1'],EV['TIM2'],EV['TIM3']
m=Mix(D);m.voice('voice.wav',1.0)
# açılış: trampet -> perde -> fanfar
add(m,stinger('drumroll'),0.0,.5,False);m.fx(whoosh(.35,.6),REV);m.fx(sparkle(.3),REV+.1);add(m,stinger('fanfare',60),REV+.05,.6,False)
add(m,cue('happy',REV+.9,T1[0],120,60),REV+.9,.6)
def timer(T):
    d=T[1]-T[0]
    for i in range(3):m.fx(tick(.35),T[0]+i*d/3);m.fx(beep(.12,660 if i<2 else 990),T[0]+i*d/3)
    add(m,cue('tense',T[0],T[1],120,52),T[0],.5);m.fx(beep(.2,1320,.25),T[1])
timer(T1)
add(m,cue('happy',T1[1],T2[0],120,62),T1[1],.55)
timer(T2)
add(m,cue('happy',T2[1],S('B2'),120,64),T2[1],.55)
for B in (BZ1,BZ2):m.fx(buzz(.4),B);add(m,stinger('fall',72),B+.1,.45,False);m.fx(bark(.18,1000),B+.25)
m.fx(boing(.2,300,700,.3),S('T2')+1.6)            # Pıtır "sekiz!" zıplaması
m.fx(step_patter(.14,8,.08),S('T1')-.55)          # koşarak giriş
add(m,cue('sneaky',S('B2'),T3[0],112,60),S('B2'),.55);m.fx(step_patter(.1,6,.2),S('B2')+.9)
timer(T3)
# makine aşırı ısınır
t=S('B3')+1.2
while t<BOOM-.05:m.fx(beep(.16,1180,.09),t);t+=max(.09,.32-(t-S('B3'))*.04)
add(m,cue('tense',S('B3'),BOOM,132,54),S('B3'),.5);add(m,stinger('rise',60),BOOM-1.0,.5,False)
m.fx(noise(1.5,2000,7000)*np.linspace(0,.05,int(SR*1.5)),BOOM-1.5)
m.silence(BOOM-.15,BOOM)
m.fx(boom(.9),BOOM);add(m,stinger('hit',43),BOOM,.5,False);m.fx(meow(.3,.5),BOOM+.15);m.fx(squeak(.25),BOOM+.25)
for i in range(5):m.fx(boing(.12,400+i*80,900,.2),BOOM+.4+i*.17)
m.fx(thud(.25,.2),BOOM+1.0);m.fx(thud(.2,.2),BOOM+1.1)
add(m,cue('happy',E('B3')+.8,D,124,60,end_hit=True),E('B3')+.8,.55)
add(m,stinger('fanfare',60),S('T7')+1.4,.45,False);m.fx(sparkle(.25),S('T7')+1.45)
m.fx(pop(.3),S('P9'));m.fx(whoosh(.3,.5),E('P9'));m.fx(tada(.3),E('P9')+.15)
m.fx(noise(D,40,260)*.01,0)
m.save('mix.wav');print('ok',D)
