"""mp3 → wav; küçülünce ses incelir (rubberband: süre AYNI kalır, hız değişmez). Sonra düzeyler eşitlenir."""
import subprocess,wave,numpy as np
SR=44100
P={'Z':[(7.2,8.5,1.22),(8.5,10.26,1.42)],'P':[(0,9.15,1.30)],'T':[(0,5.28,1.30)],'B':[(0,5.8,1.30)],'H':[(0,7.12,1.30)]}
def ff(a):return np.frombuffer(subprocess.run(['ffmpeg','-v','error',*a,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16)/32768
for k in 'ZPTBH':
    x=ff(['-i',f'ses/{k}.mp3']).copy()
    for a,b,p in P[k]:
        y=ff(['-i',f'ses/{k}.mp3','-af',f'atrim={a}:{b},asetpts=N/SR/TB,rubberband=pitch={p}:formant=shifted'])
        i=int(a*SR);n=min(len(x)-i,int((b-a)*SR));y=np.pad(y,(0,max(0,n-len(y))))[:n];x[i:i+n]=y
    e=x[np.abs(x)>.02];g=.115/np.sqrt(np.mean(e**2));x=np.tanh(x*g*1.0)
    w=wave.open(k+'.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close();print(k,len(x)/SR,'kazanç %.2f'%g)
