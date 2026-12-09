import numpy as np,wave,json
A=json.load(open('anch.json'));D=A['D'];sr=44100;n=int(sr*D);rng=np.random.default_rng(3);tt=np.arange(n)/sr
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
HAP=[[60,64,67],[65,69,72],[67,71,74],[65,69,72]];SKY=[[62,66,69],[67,71,74],[64,67,71],[69,73,76]];MYS=[[57,60,64],[53,57,60],[55,59,62],[52,56,59]]
music(0,A['B3'],HAP,[72,76,79,76,74,72,74,76],118,.85)
music(A['B3'],A['FALL0'],SKY,[74,78,81,78,76,74,76,None],128,.85)
music(A['FALL0'],A['LAND'],MYS,[76,None,74,None,72,None,69,None],140,.8,False)
music(A['LAND'],D,HAP,[72,76,79,84,79,76,74,76],120,.85)
fade=np.minimum(1,tt/.3)*np.clip((D-tt)/1.2,0,1);mus*=fade
def tramp(t,v=.1):add(fx,boing(v,180,520,.45),t);add(fx,thud(v*.8,.2),t)
for k in ['CLIMB1','B1','B2']:tramp(A[k],.08)
tramp(A['B3'],.12);add(fx,sw(300,1600,1.2,.05),A['B3'])
for j in range(3):add(fx,sw(1800,1300,.2,.03),A['APEX']-.8+j*.35)
add(fx,bark(.22),A['DOGJ']);tramp(A['DOGJ']+.5,.06);tramp(A['DOGJ']+1.1,.06);tramp(A['DOGJ']+1.75,.07)
tramp(A['DLAUNCH'],.1);add(fx,bark(.2,900),A['DLAUNCH']+.1);add(fx,sw(400,1400,.8,.04),A['DLAUNCH']);tramp(A['DLAND'],.08)
add(fx,noise(.8,200,3000)*np.sin(np.linspace(0,np.pi,int(sr*.8)))*.12,A['CLOUDIN']-.3)
add(fx,boing(.08,300,700,.3),A['POPUP'])
add(fx,sw(1600,250,2.6,.05),A['FALL0']+.4)
add(fx,meow(.12),A['P6']+.6)
tramp(A['LAND'],.16);add(fx,sw(300,1800,1.4,.05),A['RELAUNCH'])
for j,f in enumerate([1047,1319,1568]):add(fx,bell(f,.4,.03),A['T1']+j*.08)
add(fx,meow(.16),A['END'])
w=wave.open('voice.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;v=np.pad(v,(0,max(0,n-len(v))))[:n]
env=np.abs(v);kk=int(sr*.25);env=np.convolve(env,np.ones(kk)/kk,'same');duck=1-np.clip(env*9,0,.6)
out=v*1.05+mus*duck*.8+fx*.9;out=out/max(1,np.abs(out).max()/.95)
wo=wave.open('mix.wav','w');wo.setnchannels(1);wo.setsampwidth(2);wo.setframerate(sr);wo.writeframes((out*32767).astype(np.int16).tobytes());wo.close();print('ok')
