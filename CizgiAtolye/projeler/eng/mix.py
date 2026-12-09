from sfx import *
import numpy as np,json
SR=44100;D=json.load(open('data.json'))['D'];E=json.load(open('events.json'))
_t=lambda d:np.arange(int(SR*d))/SR
def click(v=.4):t=_t(.03);return np.sin(2*np.pi*3200*t)*np.exp(-t*200)*v
def clack(e):v=min(.6,.12+e/500);t=_t(.12);x=(np.sin(2*np.pi*900*t)+.6*np.sin(2*np.pi*1730*t))*np.exp(-t*45);return x*v+thud(v*.6,.12)[:len(x)]
def roar(v=.4,d=.9):t=_t(d);return (np.sign(np.sin(2*np.pi*(70+20*np.sin(t*30))*t))*.5+noise(d,80,900)*.8)*np.minimum(1,t*20)*np.exp(-t*2)*v
def tvon(v=.3):t=_t(.25);return np.sin(2*np.pi*np.cumsum(np.geomspace(80,2400,len(t)))/SR)*np.exp(-t*8)*v
m=Mix(D)
m.music(0,E['scare']-.05,'happy',108,.26,False)
m.fx(noise(D,40,260)*.012,0)
m.fx(whoosh(.12,.4),1.4);m.fx(click(.35),2.3);m.fx(thud(.15,.1),2.32);m.fx(whoosh(.14,.4),2.6)
m.fx(whoosh(.08,.3),3.9);m.fx(click(.55),E['press']);m.fx(tvon(.3),E['press']+.02);m.fx(sparkle(.2),E['press']+.1)
m.silence(E['scare']-.05,E['scare']+1.2)
m.fx(roar(.45),E['scare']);m.fx(gasp(.45),E['scare']+.08);m.fx(boing(.2,500,200,.3),E['scare']+.1);m.fx(whoosh(.3,.5),E['rel'])
for x in E['imp']:m.fx(clack(x['e']),x['t'])
if E['dog']<D:m.fx(bark(.32),E['dog']+.05);m.fx(meow(.25,.5),E['cat']+.15)
m.music(E['cat']+1.2,D,'sneaky',104,.26,True)
m.fx(step_patter(.1,12,.11),E['dgo'][0]);m.fx(bark(.2,1000),E['dgo'][1]+.2)
m.save('mix.wav');print('ok',D)
