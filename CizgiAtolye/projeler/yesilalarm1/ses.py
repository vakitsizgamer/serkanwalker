"""mp3/wav -> eşit düzeyli wav (hız ve perde değişmez)"""
import subprocess,wave,numpy as np
SR=44100
for k,f in {'P':'P.mp3','T':'T.mp3','B':'B.mp3','H':'H.mp3','A':'A.wav'}.items():
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','ses/'+f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16)/32768
    e=x[np.abs(x)>.02];g=.115/np.sqrt(np.mean(e**2))*(.9 if k=='A' else 1);x=np.tanh(x*g)
    w=wave.open(k+'.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close();print(k,len(x)/SR,'kazanç %.2f'%g)
