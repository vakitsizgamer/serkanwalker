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
# 1. deneme: kanat çırpma
t=A1[0]
while t<A1[1]-.1:m.fx(whoosh(.14,.2),t);t+=.45
for k in range(3):m.fx(cluck(.25,950),A1[0]+.5+k*.9)
m.fx(pop(.3),4.2);m.fx(buzz(),5.3)
# 2. deneme: gagalama
t=A2[0]
while t<A2[1]-.1:m.fx(tick(.35),t+.17);t+=.698
for k in range(3):m.fx(cluck(.25,1050),A2[0]+.3+k*1.0)
m.fx(pop(.3),7.3);m.fx(buzz(),8.4)
# 3. deneme: zıplama
t=A3[0]
while t<A3[1]-.1:m.fx(boing(.18,200,480,.28),t);t+=1/3
for k in range(5):m.fx(cluck(.28,1150),A3[0]+.2+k*.55)
m.fx(pop(.3),10.5);m.fx(buzz(),11.6)
# ıkınma + duraklama + yumurta
m.fx(strain(.22,.55),12.65);m.silence(12.6,EGG+.3)
m.fx(pop(.6),EGG);m.fx(boing(.3,260,700,.35),EGG+.02);m.fx(gasp(.4),EGG+.25)
m.fx(cluck(.35,1300),EGG+.75);m.fx(cluck(.35,1300),EGG+.92)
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
m.fx(purr(.25,1.4),STARE:=23.6);m.fx(pop(.25),BUBS)
m.fx(slide_down(.25,.5),BUBS+.5);m.fx(zip_(.3),HIDE[0]);m.fx(step_patter(.14,8,.11),HIDE[0]+.05)
m.fx(step_patter(.06,10,.12),CATW[0]);m.fx(boing(.2,300,600,.3),CATW[1]-.3);m.fx(thud(.2,.2),CATW[1])
m.fx(purr(.22,2.0),27.6);m.fx(pop(.35),27.5)
m.fx(noise(D,40,260)*.012,0);m.fx(whoosh(.3,.8),0.02)
m.fx(whoosh(.3,.5),29.35);m.fx(tada(.35),29.55)
m.save('mix.wav');print('ok',D)
