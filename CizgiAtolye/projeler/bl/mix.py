import numpy as np,wave,json
D=10.0;sr=44100;n=int(sr*D);rng=np.random.default_rng(3);tt=np.arange(n)/sr
mus=np.zeros(n);fx=np.zeros(n)
def add(b,sig,t):
    i=int(t*sr)
    if i<0:sig=sig[-i:];i=0
    m=min(len(sig),n-i)
    if m>0:b[i:i+m]+=sig[:m]
def noise(d,lo,hi):
    x=rng.uniform(-1,1,int(sr*d));X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X[(f<lo)|(f>hi)]=0;x=np.fft.irfft(X,len(x));return x/(np.abs(x).max()+1e-9)
def pluck(f,d,v):
    t=np.arange(int(sr*d))/sr;return sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*dc) for h,(a,dc) in enumerate([(1,6),(.5,9),(.25,13)],1))*np.minimum(1,t/.003)*v
def bell(f,d,v):
    t=np.arange(int(sr*d))/sr;return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*dc) for r,a,dc in [(1,1,4),(2.76,.4,7)])*v
def sw(f0,f1,d,v):
    k=np.linspace(0,1,int(sr*d));f=f0*(f1/f0)**k;return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*k)*v
def boing(v,f0,f1,d):
    k=np.linspace(0,1,int(sr*d));f=f0+(f1-f0)*np.sin(k*np.pi*.8);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*4)*v
def thud(v,d=.25):k=np.arange(int(sr*d))/sr;return noise(d,40,500)*np.exp(-k*16)*v
def kick(v):k=np.arange(int(sr*.2))/sr;return np.sin(2*np.pi*np.cumsum(120*np.exp(-k*20)+45)/sr)*np.exp(-k*12)*v
def hat(v):k=np.arange(int(sr*.05))/sr;return noise(.05,6000,12000)*np.exp(-k*80)*v
def bark(v,base=820):
    m=int(sr*.17);k=np.linspace(0,1,m);f=np.where(k<.22,base*(1+.55*k/.22),base*1.55-base*.6*np.clip((k-.22)/.78,0,1)**.7)
    ph=2*np.pi*np.cumsum(f)/sr;x=sum(np.sin(h*ph)/h**.8 for h in range(1,8));env=np.minimum(1,k*40)*np.clip((1-k)/.3,0,1);return x/np.abs(x).max()*env*v
def meow(v):
    m=int(sr*.55);k=np.linspace(0,1,m);f=600+500*np.sin(k*np.pi)**.8-200*k;ph=2*np.pi*np.cumsum(f)/sr;x=sum(np.sin(h*ph)/h for h in range(1,6));return x/np.abs(x).max()*np.sin(np.pi*k)**.7*v
F=lambda m:440*2**((m-69)/12)
def music(t0,t1,prog,mel,bpm,vol,drums=True):
    beat=60/bpm;b=0
    while t0+b*4*beat<t1:
        s0=t0+b*4*beat;ch=prog[b%len(prog)]
        for k in range(4):
            if s0+k*beat<t1:
                add(mus,pluck(F(ch[0]-12),beat*.9,.11*vol),s0+k*beat);add(mus,pluck(F(ch[1+(k%2)]),.25,.035*vol),s0+k*beat+beat/2)
                if drums:add(mus,kick(.16*vol),s0+k*beat);add(mus,hat(.035*vol),s0+k*beat+beat/2)
        if b%2==0:
            for k,m in enumerate(mel):
                if m and s0+k*beat/2<t1:add(mus,bell(F(m),.35,.02*vol),s0+k*beat/2)
        b+=1


HAP=[[60,64,67],[65,69,72],[67,71,74],[65,69,72]]
POP=5.85;FLY1=7.25;BNC1=7.8;NEWB=8.6;PUFF=[.3,1.25,2.2,3.15,4.1,5.0]
music(0,POP-.3,HAP,[72,76,79,76,74,72,74,76],120,.9)
music(POP+.35,10,HAP,[72,76,79,84,79,76,74,76],132,.9)
fade=np.minimum(1,tt/.2)*np.clip((D-tt)/1.0,0,1);mus*=fade
for i,p in enumerate(PUFF):add(fx,sw(160+i*40,420+i*90,.5,.05+i*.012),p+.05);add(fx,noise(.45,300,2500)*np.sin(np.linspace(0,np.pi,int(sr*.45)))*(.03+i*.01),p+.08)
add(fx,sw(900,1400,.25,.03),POP-.3);add(fx,sw(1400,1800,.25,.03),POP-.15)
k=np.arange(int(sr*.5))/sr;add(fx,noise(.5,80,9000)*np.exp(-k*14)*.6,POP);add(fx,kick(.5),POP);add(fx,thud(.35,.3),POP)
add(fx,sw(300,1600,1.2,.06),POP+.05)
add(fx,bark(.22),POP+.1);add(fx,bark(.2,900),POP+.35);add(fx,meow(.16),POP+.15)
add(fx,sw(1400,2200,.18,.05),POP+.05);add(fx,sw(1800,2600,.15,.05),POP+.25)
add(fx,boing(.18,180,520,.45),FLY1);add(fx,thud(.12,.2),FLY1);add(fx,boing(.08,220,560,.35),BNC1)
for j,f in enumerate([1047,1319,1568]):add(fx,bell(f,.35,.03),BNC1+.25+j*.08)
add(fx,sw(160,420,.5,.05),NEWB+.4)
out=mus*.8+fx*.9;out=out/max(1,np.abs(out).max()/.95)
wo=wave.open('mix.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((out*32767).astype(np.int16).tobytes());wo.close();print('ok')
