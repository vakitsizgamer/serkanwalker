from sfx import *
import numpy as np,json
SR=44100;D=json.load(open('data.json'))['D']
_t=lambda d:np.arange(int(SR*d))/SR
def buzz(v=.35,d=.45):t=_t(d);return np.sign(np.sin(2*np.pi*110*t))*.6*(1-t/d)*v+np.sin(2*np.pi*165*t)*.3*(1-t/d)*v
def cluck(v=.3,f=900):t=_t(.12);fr=f*(1-t*2.5);return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*25)*v
def bell(v=.35):t=_t(1.2);return (np.sin(2*np.pi*1320*t)+.5*np.sin(2*np.pi*1980*t))*np.exp(-t*4)*v
def strain(v=.25,d=.9):t=_t(d);return np.sin(2*np.pi*np.cumsum(220+t*260+np.sin(t*60)*20)/SR)*np.minimum(1,t*6)*v
A1=(3.0,6.0);A2=(6.2,9.4);A3=(9.6,12.6);EGG=13.6;ALERT=14.45;CH=(14.9,18.9);WAKE=19.7;DING=21.1;BUBS=24.0;HIDE=(24.7,25.7);CATW=(26.0,27.2)
m=Mix(D)
m.music(0,12.6,'sneaky',112,.34,True)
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
m.fx(pop(.3),10.5);m.fx(buzz(),11.6)
# derin nefes + duraklama + boru sesi
m.silence(12.6,EGG+.2);m.fx(inhale(.22,.95),12.62)
m.fx(trumpet(.55,1.15),EGG);m.fx(thud(.4,.3),EGG);m.fx(gasp(.35),EGG+1.0)
# kovalamaca
m.music(CH[0]-.1,WAKE,'party',150,.36,True)
m.fx(bark(.35),ALERT);m.fx(bark(.3,900),ALERT+.25);m.fx(zip_(.25),CH[0])
m.fx(step_patter(.16,34,.11),CH[0]+.05)
for t in (15.8,16.9,17.9):m.fx(bark(.28),t)
m.fx(cluck(.3,1200),15.3);m.fx(cluck(.3,1250),16.5);m.fx(cluck(.3,1200),17.6)
m.fx(thud(.3,.2),18.9);m.fx(noise(.25,2000,6000)*.04,19.5);m.fx(noise(.25,2000,6000)*.04,19.9)
# kedi bilir
m.silence(WAKE,DING)
m.fx(meow(.22,.4),20.25);m.fx(pop(.3),20.3)
m.fx(bell(.4),DING);m.fx(tada(.4),DING+.05);m.fx(sparkle(.3),DING+.1)
m.music(DING+.3,END:=D,'happy',118,.34,True)
m.fx(pop(.3),22.9);m.fx(sparkle(.2),22.95);m.fx(purr(.25,1.4),STARE:=23.6);m.fx(pop(.25),BUBS);m.fx(squeak(.25),BUBS+.2)
m.fx(slide_down(.25,.5),BUBS+.5);m.fx(zip_(.3),HIDE[0]);m.fx(step_patter(.14,8,.11),HIDE[0]+.05)
m.fx(step_patter(.06,10,.12),CATW[0]);m.fx(squeak(.2),26.2);m.fx(boing(.15,500,800,.2),26.9)
m.fx(purr(.22,2.0),27.6);m.fx(pop(.35),27.5)
m.fx(noise(D,40,260)*.012,0);m.fx(whoosh(.3,.8),0.02)
m.fx(whoosh(.3,.5),29.35);m.fx(tada(.35),29.55)
m.save('mix.wav');print('ok',D)
