from sfx import *
import numpy as np
SR=44100;D=10.5
def rainbed(d,v):x=np.random.default_rng(1).uniform(-1,1,int(SR*d));X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=np.exp(-((f-3500)/3000)**2);x=np.fft.irfft(X,len(x));x/=np.abs(x).max();t=np.arange(len(x))/SR;return x*v*np.minimum(1,t/.6)*np.minimum(1,(d-t)/.8)
m=Mix(D)
m.fx(rainbed(D,.22),0)
m.music(.3,D,'happy',96,.32,False)
m.fx(step_patter(.08,10,.3),0.1);m.fx(step_patter(.08,8,.25),3.7)
m.fx(boing(.2,300,500,.3),2.35);m.fx(splash(.45),2.95);m.fx(splash(.25),3.05);m.fx(gasp(.2),3.1)
m.fx(step_patter(.1,8,.1),4.6);m.fx(splash(.2),6.2);m.fx(bark(.18),6.5)
m.fx(sparkle(.2),7.3);m.fx(tada(.18),8.6)
m.save('mix.wav');print('ok')
