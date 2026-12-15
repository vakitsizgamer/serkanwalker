from sfx import *
from score import cue,stinger,add
import numpy as np,json
SR=44100;DT=json.load(open('data.json'));D=DT['D'];EV=DT['EV'];LB={l['lbl']:l for l in DT['L']}
S=lambda k:LB[k]['s'];E=lambda k:LB[k]['e']
_t=lambda d:np.arange(int(SR*d))/SR
def beep(v=.2,f=880,d=.12):t=_t(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*40)*v
def zap(v=.35,d=.5):t=_t(d);f=300+2500*np.abs(np.sin(t*90));return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(1-t/d)**2*v*.5+noise(d,2000,8000)[:len(t)]*(1-t/d)*v*.4
def ding(v=.3):t=_t(1.2);return (np.sin(2*np.pi*1568*t)+.5*np.sin(2*np.pi*2350*t))*np.exp(-t*4)*v
EVN=lambda k:EV[k]
BIN,SC1,SOCK,SC2,BAN,CRZ,SPIN,CLK,PAN,MEOW=[EV[k] for k in ['BIN','SCAN1','SOCK','SCAN2','BANANA','CRAZY','SPIN','CLICK','PAN','MEOW']]
GRAB=S('T5')+.1;OUTRO=MEOW+.45
m=Mix(D);m.voice('voice.wav',1.0)
# kanca: minderler uçuyor
for i,t0 in enumerate([.15,.55,.95]):m.fx(whoosh(.28,.35),t0);m.fx(thud(.18) if i<2 else pop(.25),t0+.05)
add(m,stinger('hit',48),0.02,.35,False)
add(m,cue('sneaky',1.0,CRZ,108,62),1.0,.5)
m.fx(step_patter(.12,6,.16),1.3)                     # Pofi gelir
m.fx(step_patter(.12,6,.16),BIN)                     # Bıdık gelir
# dedektör bipleri
for a,b in [(SC1,SOCK),(SC2,BAN)]:
    t=a
    while t<b:m.fx(beep(.07,1180,.08),t);t+=.5
m.fx(slide_down(.2,.4),SOCK);m.fx(bark(.25,1000),SOCK+.35)   # çorap düşer, Fıstık sevinir
m.fx(boing(.2,300,700,.3),BAN);m.fx(squeak(.18),BAN+.1);m.fx(pop(.25),S('P3')+.85)
# çılgın dedektör
t=CRZ
while t<CRZ+.9:m.fx(beep(.09,1500,.05),t);t+=1/12
add(m,cue('tense',CRZ,SPIN+1.7,128,55),CRZ,.45)
m.fx(beep(.15,1760,.35),CRZ+.9)
# dönme + ortaya çıkış
m.fx(whoosh(.25,.4),SPIN+.1);m.fx(whoosh(.25,.4),SPIN+.9)
add(m,stinger('hit',43),S('P4')+.9,.45,False)
add(m,cue('sneaky',S('P4')+1.2,PAN-.3,112,60),S('P4')+1.2,.45)
m.fx(zip_(.25),GRAB)
for k in range(3):m.fx(tick(.35),CLK+k*.3);m.fx(beep(.05,520,.06),CLK+k*.3+.02)
m.silence(E('T6')+.1,S('P5'))
add(m,stinger('sadtrombone',58),E('P5')+.05,.4,False)
# Mırmır ve piller
m.fx(slide_up(.15,.3),PAN);m.fx(purr(.15,1.2),PAN+.2)
m.fx(meow(.3,.45),MEOW)
m.fx(whoosh(.3,.5),OUTRO);m.fx(tada(.3),OUTRO+.15)
add(m,cue('happy',OUTRO,D,124,60,end_hit=True),OUTRO,.5)
m.fx(noise(D,40,260)*.01,0)
m.save('mix.wav');print('ok',D)
