# seg.json + wav -> rep/NNN.wav (tek replik, hiz degismez, seviye esit) ; Gecegoz fisiltisi tts'ten uretilir ; lip/NNN.json Rhubarb
import wave,json,numpy as np,os,sys,glob,subprocess
from scipy.linalg import solve_toeplitz
from scipy.signal import lfilter
from concurrent.futures import ProcessPoolExecutor
SR=44100;S=[l.strip().split('|') for l in open('senaryo.txt') if '|' in l and l[0]!='#'];seg=json.load(open('seg.json'))
def ld(f):w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def sv(f,x):w=wave.open(f,'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
def fis(x):   # LPC + gurultu: sesi fisiltiya cevirir, sonra hafif yanki
    r=np.random.default_rng(3);n=1323;h=n//3;w=np.hanning(n);o=np.zeros(len(x)+n);x=np.append(x[0],x[1:]-.9*x[:-1])
    for i in range(0,len(x)-n,h):
        f=x[i:i+n]*w;a=np.correlate(f,f,'full')[n-1:n+48]
        if a[0]<1e-7:continue
        a[0]*=1.0005;c=solve_toeplitz(a[:48],a[1:49]);g=np.sqrt(max(1e-12,a[0]-c@a[1:49]));e=r.standard_normal(n)*g/np.sqrt((w**2).sum());o[i:i+n]+=lfilter([1],np.r_[1,-c],e)*w
    o=lfilter([1],[1,-.55],o);z=np.pad(o,(0,int(.5*SR)));
    for d,k in((.071,.32),(.133,.22),(.211,.15),(.307,.09)):q=int(d*SR);z[q:]+=k*np.pad(o,(0,int(.5*SR)))[:-q]
    return z
RB=glob.glob(os.path.expanduser('~/.rhubarb/**/rhubarb'),recursive=True)[0]
def is_(i):
    w=S[i][0];o=f'rep/{i:03d}.wav'
    if w=='G':
        x=ld(f'tts/{i:03d}.wav');k=np.where(np.abs(x)>.01)[0];x=fis(x[max(0,k[0]-1500):k[-1]+3000])
    else:
        f,a,b=seg[str(i)];y=ld(f'wav/{f}.wav');nb=[seg[str(j)] for j in range(len(S)) if str(j) in seg and seg[str(j)][0]==f];pv=max([q[2] for q in nb if q[2]<=a+.001]+[0]);nx=min([q[1] for q in nb if q[1]>=b-.001]+[len(y)/SR])
        x=y[int((a-min(.12,(a-pv)*.4))*SR):int((b+min(.24,(nx-b)*.55))*SR)].copy();f=441;x[:f]*=np.linspace(0,1,f);x[-f*3:]*=np.linspace(1,0,f*3)
        if w=='Y':z=np.pad(x,(0,int(.6*SR)));o_=z.copy();[z.__iadd__(k*np.r_[np.zeros(int(d*SR)),o_[:-int(d*SR)]]) for d,k in((.12,.45),(.25,.3),(.4,.18))];x=z
    e=np.sqrt(np.convolve(x**2,np.ones(2205)/2205,'same'));ac=e>max(e.max()*.12,.002);x=x*min(8,(.085 if w=='G' else .13)/max(1e-4,np.sqrt(np.mean(x[ac]**2))));p=np.abs(x);x=np.where(p>.55,np.sign(x)*(.55+.35*np.tanh((p-.55)/.35)),x);sv(o,x)
    l=f'lip/{i:03d}.json';src=f'tts/{i:03d}.wav' if w=='G' else o
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','16000','-sample_fmt','s16',l+'.wav'],check=True);r=json.loads(subprocess.run([RB,'-q','-f','json','-r','phonetic','--extendedShapes','GHX',l+'.wav'],capture_output=True,text=True,check=True).stdout);os.remove(l+'.wav');json.dump([[round(c['start'],2),c['value']] for c in r['mouthCues']],open(l,'w'))
    return len(x)/SR
if __name__=='__main__':
    X=[i for i in range(len(S)) if not os.path.exists(f'lip/{i:03d}.json') or not os.path.exists(f'rep/{i:03d}.wav')]
    with ProcessPoolExecutor(4) as p:d=list(p.map(is_,X))
    print(len(X),'replik yazildi',round(sum(d),1),'sn')
