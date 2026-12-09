from sfx import *
import numpy as np,json
SR=44100;D=json.load(open('data.json'))['D'];E=json.load(open('events.json'))
_t=lambda d:np.arange(int(SR*d))/SR
def click(v=.4):t=_t(.03);return np.sin(2*np.pi*3200*t)*np.exp(-t*200)*v
def bell(v=.3,f=1320):t=_t(1.0);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*4)*v
def jingle(t0,m):
    for i,f in enumerate([1320,1320,1320,1320,1320,1320,1320,1568,1047,1175,1320]):m.fx(bell(.12,f),t0+i*.18)
def tink(e):v=min(.45,.1+e/700);t=_t(.35);return (np.sin(2*np.pi*2400*t)+.5*np.sin(2*np.pi*3700*t))*np.exp(-t*12)*v
def buzz(v,d):t=_t(d);return np.sin(2*np.pi*(180+30*np.sin(t*40))*t)*.4*v+noise(d,150,1200)*.3*v
def creak(v=.25,d=.5):t=_t(d);return np.sin(2*np.pi*np.cumsum(300+120*np.sin(t*9))/SR)*np.exp(-t*2)*v
m=Mix(D)
m.music(0,13.8,'happy',116,.28,True);m.fx(noise(D,40,260)*.012,0);jingle(.1,m);m.fx(whoosh(.25,.8),.9)
m.fx(whoosh(.15,.4),4.6);m.fx(pop(.3),5.0);m.fx(step_patter(.12,6,.1),6.9)
for a,b,h in ((8.55,8.95,120),(9.05,9.5,170),(9.65,10.3,300)):m.fx(boing(.2+h/1500,200,500+h,.35),a);m.fx(thud(.15,.1),b)
m.fx(step_patter(.12,5,.1),10.55);m.fx(noise(.85,200,1500)*np.linspace(.05,.02,int(.85*SR)),11.05);m.fx(boing(.2,250,600,.35),12.0);m.fx(thud(.2,.12),12.45)
for i in range(6):m.fx(creak(.18,.4),13.9+i*.45)
m.music(13.85,16.5,'suspense',100,.24,False);m.silence(16.2,16.55)
m.fx(creak(.35,.4),16.55);m.fx(whoosh(.35,.6),16.6);m.fx(thud(.35,.2),17.25);m.fx(sparkle(.3),17.3)
for i in range(8):m.fx(tick(.08),17.4+i*.5)
m.music(18.0,25.2,'sneaky',104,.24,True)
m.fx(step_patter(.1,8,.12),23.9);m.fx(buzz(.18,8.0),25.2);m.fx(click(.4),27.5);m.fx(sparkle(.25),28.2)
m.music(29.9,35.9,'party',150,.28,True);m.fx(buzz(.28,6.3),30.0);m.fx(whoosh(.3,.6),33.9);m.fx(whoosh(.35,.5),35.4)
m.silence(35.9,36.2);m.fx(bell(.45,1568),36.2);m.fx(tada(.35),36.25);m.fx(whoosh(.3,.4),36.3)
for x in E['imp']:
    if x['id']=='star':m.fx(tink(x['e']*.6),x['t'])
    elif x['id']=='drone':m.fx(thud(min(.5,x['e']/2500),.15),x['t']);m.fx(click(.25),x['t'])
    elif x['id'].startswith('o'):m.fx(tink(x['e']),x['t'])
m.fx(meow(.25,.5),36.8);m.music(37.6,43.4,'happy',112,.24,True)
m.fx(step_patter(.06,6,.12),39.6);for_=[m.fx(boing(.12,400,700,.2),40.1+i*.33) for i in range(3)]
m.music(43.45,46.1,'suspense',90,.26,False)
for i in range(5):m.fx(creak(.15+i*.04,.45),43.6+i*.5)
m.silence(45.9,46.1);m.fx(whoosh(.4,.9),46.1);m.fx(thud(.6,.3),47.0);m.fx(noise(.4,60,500)*np.exp(-_t(.4)*6)*.5,47.0);m.fx(boing(.25,500,250,.3),46.6);m.fx(thud(.2,.12),47.15)
m.fx(step_patter(.12,14,.11),47.2);m.fx(bark(.25),47.5)
m.music(47.6,D,'happy',116,.24,True);jingle(49.9,m)
m.voice('voice.wav',1.12);m.save('mix.wav');print('ok',D)
