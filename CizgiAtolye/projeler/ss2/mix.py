from sfx import *
import numpy as np,json
SR=44100;D=json.load(open('data.json'))['D']
_t=lambda d:np.arange(int(SR*d))/SR
def buzz(v=.35,d=.45):t=_t(d);return np.sign(np.sin(2*np.pi*110*t))*.6*(1-t/d)*v+np.sin(2*np.pi*165*t)*.3*(1-t/d)*v
def cluck(v=.3,f=900):t=_t(.12);fr=f*(1-t*2.5);return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*25)*v
def bell(v=.35):t=_t(1.2);return (np.sin(2*np.pi*1320*t)+.5*np.sin(2*np.pi*1980*t))*np.exp(-t*4)*v
def strain(v=.25,d=.9):t=_t(d);return np.sin(2*np.pi*np.cumsum(220+t*260+np.sin(t*60)*20)/SR)*np.minimum(1,t*6)*v
from score import cue,stinger,add
STARE=23.6;A1=(3.0,6.0);A2=(6.2,9.4);A3=(9.6,12.6);EGG=13.6;ALERT=14.45;CH=(14.9,18.9);WAKE=19.7;DING=21.1;BUBS=24.0;HIDE=(24.7,25.7);CATW=(25.8,27.4)
m=Mix(D)
add(m,cue('sneaky',0,12.6,112,62),0,.55)
m.fx(pop(.45),0.02);m.fx(sparkle(.22),.3);m.fx(whoosh(.25,.4),2.15)
n0=30
for i in range(1,29):
    t=1.6+i/2.1
    if t<DING-.2:m.fx(tick(.16 if t<14 else .28),t)
def trumpet(v=.5,d=1.1):
    t=_t(d);f=330+120*np.minimum(1,t*4)-60*np.maximum(0,t-.6)+np.sin(2*np.pi*6*t)*14
    ph=2*np.pi*np.cumsum(f)/SR;w=sum(np.sin(ph*k)/k for k in range(1,9))
    env=np.minimum(1,t*12)*np.minimum(1,(d-t)*5);return np.tanh(w*1.6)*env*v
def inhale(v=.2,d=.9):t=_t(d);return noise(d,800,5000)[:len(t)]*np.minimum(1,t/d*1.3)*v
def squishy(v=.2,d=.35):t=_t(d);return np.sin(2*np.pi*np.cumsum(240+np.sin(t*40)*80)/SR)*np.exp(-t*5)*v
# 1. deneme: ağır tepinme (fil)
for k in range(4):m.fx(thud(.55,.3),A1[0]+.75*k+.01);m.fx(bonk(.12),A1[0]+.75*k+.02)
m.fx(pop(.3),4.2);m.fx(boing(.25,500,900,.25),4.6);m.fx(buzz(),5.3);m.fx(slide_down(.2,.6),5.45)
# 2. deneme: hortum
for k in range(5):m.fx(whoosh(.18,.35),A2[0]+.1+k*.6)
m.fx(pop(.3),7.3);m.fx(buzz(),8.4)
# 3. deneme: kulak çırpma
t=A3[0]
while t<A3[1]-.1:m.fx(whoosh(.12,.18),t);t+=.23
m.fx(pop(.3),10.5);m.fx(buzz(.25),11.6);add(m,stinger('sadtrombone',60),11.75,.7,False)
# derin nefes + duraklama + boru sesi
m.silence(12.6,EGG+.2);m.fx(inhale(.22,.95),12.62)
m.fx(trumpet(.15,1.15),EGG);add(m,stinger('elephant',62),EGG,.42,False);add(m,stinger('hit',48),EGG,.25,False);m.fx(thud(.4,.3),EGG);m.fx(gasp(.35),EGG+1.0)
# kovalamaca
add(m,cue('march',CH[0]-.1,WAKE,150,60),CH[0]-.1,.6)
m.fx(bark(.3,1000),ALERT);m.fx(bark(.25,1100),ALERT+.2);m.fx(zip_(.25),CH[0])
m.fx(step_patter(.16,34,.11),CH[0]+.05)
for t in (15.8,16.9,17.9):m.fx(bark(.2,1050),t)
for k in range(16):m.fx(thud(.22,.15),CH[0]+k*.25)

add(m,cue('sleepy',WAKE,DING,90,67),WAKE,.3);add(m,stinger('drumroll'),DING-1.0,.5,False)
# kedi bilir

m.fx(meow(.22,.4),20.25);m.fx(pop(.3),20.3)
m.fx(bell(.3),DING);add(m,stinger('fanfare',60),DING,.8,False);m.fx(sparkle(.3),DING+.1)
add(m,cue('happy',DING+1.2,STARE+.7,118,60),DING+1.2,.5);add(m,cue('tense',STARE+.7,HIDE[1],120,50),STARE+.7,.5);add(m,cue('sneaky',HIDE[1],(END:=D),112,62,end_hit=True),HIDE[1],.5)
m.fx(pop(.3),22.9);m.fx(sparkle(.2),22.95);m.fx(purr(.25,1.4),STARE:=23.6);m.fx(pop(.25),BUBS);m.fx(squeak(.25),BUBS+.2)
m.fx(slide_down(.25,.5),BUBS+.5);add(m,stinger('hit',50),STARE+.75,.4,False);add(m,stinger('fall',72),HIDE[0]+.1,.6,False);m.fx(zip_(.3),HIDE[0]);m.fx(step_patter(.14,8,.11),HIDE[0]+.05)
m.fx(step_patter(.06,10,.12),CATW[0]);m.fx(boing(.2,600,250,.3),CATW[0]);m.fx(thud(.2,.15),CATW[0]+.55);m.fx(step_patter(.05,8,.11),CATW[0]+.6)
m.fx(purr(.22,2.0),27.6);m.fx(pop(.35),27.5);m.fx(meow(.18,.4),28.6)
m.fx(noise(D,40,260)*.012,0);m.fx(whoosh(.3,.8),0.02)
m.fx(whoosh(.3,.5),29.35);m.fx(tada(.35),29.55)
m.save('mix.wav');print('ok',D)
