# Ayla (laboratuvar bilgisayarı): Supertonic 3 (Türkçe kadın sesi) + robot efekti -> ses/A.wav, ses/A_seg.json
# kur: pip install supertonic   kullanım: python3 ayla.py [F1..F5]
import sys,json,os,subprocess,wave,numpy as np
from supertonic import TTS
V=sys.argv[1] if len(sys.argv)>1 else 'F3';OUT=sys.argv[2] if len(sys.argv)>2 else 'ses/A.wav'
M=["Dikkat! Yeşil virüs yayıldı. Kapılar kilitleniyor.","Üç dakika sonra laboratuvar kapanacak.","Uyarı! Virüs bu odada."]
SR=44100;t=TTS(auto_download=True);st=t.get_voice_style(V);x=[];seg=[];n=0
def robot(y):
    T=np.arange(len(y))/SR;d=int(.011*SR);c=y.copy()
    for k,g in((1,.45),(2,.28)):c[d*k:]+=g*y[:-d*k]          # metalik tarak
    r=y*np.sin(2*np.pi*62*T);z=.78*c+.34*r                      # hafif halka modülasyon
    F=np.fft.rfft(z);f=np.fft.rfftfreq(len(z),1/SR);F*=1/(1+(170/np.maximum(f,1))**4)/(1+(f/7800)**6);return np.fft.irfft(F,len(z))
for m in M:
    w,_=t.synthesize(m,voice_style=st,lang='tr',speed=1.0,total_steps=16);t.save_audio(w,'/tmp/_a.wav')
    subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_a.wav','-ar',str(SR),'-ac','1','/tmp/_b.wav'],check=True)
    q=wave.open('/tmp/_b.wav');y=np.frombuffer(q.readframes(q.getnframes()),np.int16)/32768
    i=np.where(np.abs(y)>.015)[0];y=y[max(0,i[0]-900):i[-1]+2500];y=robot(np.pad(y,(0,2500)));y*=.10/np.sqrt(np.mean(y[np.abs(y)>.01]**2));y=np.tanh(y*1.1)
    seg.append([round(n/SR,3),round((n+len(y))/SR,3)]);y=np.pad(y,(0,int(.6*SR)));x.append(y);n+=len(y)
x=np.concatenate(x);q=wave.open(OUT,'w');q.setnchannels(1);q.setsampwidth(2);q.setframerate(SR);q.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());q.close()
if OUT=='ses/A.wav':json.dump(seg,open('ses/A_seg.json','w'))
print(V,seg,'tepe',abs(x).max())
