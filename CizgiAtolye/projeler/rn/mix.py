from sfx import *
from score import cue,stinger,add
import numpy as np,json
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def zap(v=.22):return noise(.12,1500,9000)*np.exp(-_t(.12)[:int(SR*.12)]*25)*v
def hum(v=.15,d=1.0,f=120):t=_t(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t))*np.minimum(1,t*10)*np.minimum(1,(d-t)*6)*v
def beep(v=.2,f=1800,d=.12):t=_t(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*40)*v
def blast(v=.45,d=1.0):t=_t(d);return (np.sign(np.sin(2*np.pi*90*t))*.5+noise(d,60,2500))*np.exp(-t*2.2)*v
def chirp(v=.2):t=_t(.22);f=900+700*np.sin(t*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)*v
def clank(v=.45):t=_t(.5);return (np.sin(2*np.pi*520*t)+.6*np.sin(2*np.pi*1310*t)+.3*np.sin(2*np.pi*2210*t))*np.exp(-t*7)*v
def tvoff(v=.3):t=_t(.3);f=4000-3600*t/.3;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*6)*v
PURR=[EV['PURR1'],EV['PURR2'],EV['PURR2']+.7];RUNIN,XRAY,REVEAL,SHAKE,DANCE,MAG,STICK,AIM,YAWN,OFF=[EV[k] for k in ['RUNIN','XRAY','REVEAL','SHAKE','DANCE','MAG','STICK','AIM','YAWN','OFF']]
TK0=S('T2')-.3;OUTRO=E('P3')+.45
m=Mix(D);m.voice('voice.wav',1.0)
m.fx(purr(.18,2.6),0.05)
for p in PURR:m.fx(zap(.25),p+.35);m.fx(tick(.2),p+.36)
add(m,cue('sneaky',.2,XRAY,104,62),.2,.45)
m.fx(step_patter(.14,6,.1),RUNIN);m.fx(whoosh(.2,.4),RUNIN)
m.fx(slide_down(.25,.45),XRAY);m.fx(thud(.25,.2),XRAY+.5);m.fx(hum(.12,REVEAL-XRAY,110),XRAY+.4)
m.fx(beep(.22),REVEAL);m.fx(beep(.22,2400),REVEAL+.15);add(m,stinger('hit',50),REVEAL,.3,False)
m.fx(slide_up(.2,.35),SHAKE-.45)
m.fx(blast(.5,1.1),SHAKE);m.fx(bark(.22,900),SHAKE+.2);m.fx(gasp(.25),SHAKE+.3);m.fx(meow(.2,.4),SHAKE+.1)
add(m,cue('tense',SHAKE+1.4,DANCE,128,55),SHAKE+1.4,.4)
t=TK0
while t<DANCE:m.fx(zap(.2),t);t+=1/9
m.fx(purr(.15,DANCE-TK0),TK0)
add(m,cue('happy',DANCE,S('B1')+.3,140,60),DANCE,.55)
for i in range(6):m.fx(chirp(.18),DANCE+.4+i*.55)
m.fx(boing(.2,200,500,.3),S('B1')-1.5);m.fx(step_patter(.1,8,.12),S('B1')-1.5)
m.fx(squeak(.2),MAG-.6);m.fx(hum(.18,STICK-MAG+.2,70),MAG-.2);m.fx(slide_up(.25,.6),MAG-.6)
m.fx(zip_(.3,.25),STICK-.25);m.fx(clank(.5),STICK);m.fx(bark(.3,1000),STICK+.1);add(m,stinger('hit',45),STICK,.35,False)
add(m,cue('sneaky',STICK+.6,OFF,100,57),STICK+.6,.4)
m.fx(boing(.2,300,700,.35),AIM-.6);m.fx(meow(.2,.3),AIM)
m.fx(gasp(.2),YAWN);m.fx(meow(.15,.9),YAWN+.1)
m.fx(tvoff(.35),OFF);m.fx(pop(.25),OFF+.25);add(m,stinger('sadtrombone',58),OFF+.5,.3,False)
m.fx(squeak(.12),S('P3')+.5);m.fx(squeak(.12),S('P3')+1.6)
m.fx(whoosh(.3,.5),OUTRO);m.fx(tada(.3),OUTRO+.15)
add(m,cue('happy',OUTRO,D,124,60,end_hit=True),OUTRO,.5)
m.fx(noise(D,40,260)*.006,0)
m.save('mix.wav');print('ok',D)
