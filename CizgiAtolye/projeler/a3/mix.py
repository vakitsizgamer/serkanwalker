from sfx import *
m=Mix(10.5)
m.music(0,10.5,'happy',104,.42,True)
m.fx(step_patter(.1,6,.12),2.4);m.fx(whoosh(.2),3.0)
for i in range(4):m.fx(boing(.3,200,520,.4),3.7+i*.475)
m.fx(meow(.2),4.2);m.fx(bark(.18),4.6);m.fx(thud(.25,.2),6.3);m.fx(sparkle(.2),7.0)
m.save('mix.wav');print('ok')
