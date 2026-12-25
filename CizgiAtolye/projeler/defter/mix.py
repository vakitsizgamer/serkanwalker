# defter karalamasi sesi: kendi efektlerimiz + muzik -> mix.wav
import sys,os
src=open('../hamur/mix.py').read();exec(src.split("islik(0,1500")[0].replace("SURE=10.25","SURE=10.5"))
def sil(t0,d,h=5,v=.5):
    t=_t(d);ko(noise(d,350,3200)*(.25+.75*np.abs(np.sin(np.pi*h*t)))*np.minimum(1,np.minimum(t*30,(d-t)*20))*v,t0)
def ciz(t0,d,h=9,v=.35):
    t=_t(d);ko(noise(d,2200,8500)*(.2+.8*np.abs(np.sin(np.pi*h*t))**.6)*np.minimum(1,np.minimum(t*40,(d-t)*40))*v,t0)
islik(0,1700,420,.42);k('boom',.42,.8);k('pat',.42,.9);k('boing',.5,.5);sil(.45,.8,5)
sil(1.28,1.95,5,.42)
for i in range(14):k('pop',1.3+i*.137,.22)
k('gicir',3.15,.3);ciz(3.45,.62,8);k('tok',4.08,.5);k('gicir',4.2,.3);k('pop',4.36,.8);k('cin',4.42,.6);k('uzgun',4.8,.4)
k('boom',5.48,.7);k('pat',5.48,.8);k('cin',5.72,.6);k('boing',6.0,.8);islik(6.0,500,1500,.3)
ciz(6.4,.25,6);ciz(6.65,.25,6);ciz(6.9,.25,4);k('pop',6.65,.4);k('pop',6.9,.4);k('sihir',7.2,.7);k('boing',7.45,.6);k('boing',7.7,.6)
islik(7.93,600,1300,.18);sil(8.1,.8,9,.7);k('pof',8.1,.6);k('pop',9.0,.6);k('uzgun',9.1,.6);ciz(9.5,.52,9);k('cin',10.05,.7);k('pop',10.05,.6)
M=[(0,'happy',150,64,.5,.42),(1.25,'march',168,62,.9,3.2),(3.4,'sneaky',120,62,.9,5.45),(6.0,'happy',138,64,.9,8.0),(9.1,'sneaky',120,62,.8,SURE)]
exec(src[src.index("for a,m,bp,ky,g,b in M:"):])
