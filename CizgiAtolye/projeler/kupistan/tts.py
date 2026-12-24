# referans okuma (yalniz hizalama icin): python3 tts.py dilim toplam ; Gecegoz replikleri tts/G_*.wav ayrica kullanilir
import sys,os,subprocess
from supertonic import TTS
i,n=int(sys.argv[1]),int(sys.argv[2]);S=[l.strip().split('|') for l in open('senaryo.txt') if '|' in l and l[0]!='#']
t=TTS(auto_download=True);ses={'P':'M1','T':'F2','B':'F4','H':'M3','K':'M2','M':'M4','Y':'M1','G':'M5'};st={k:t.get_voice_style(v) for k,v in ses.items()}
for j,(w,e,m) in enumerate(S):
    o=f'tts/{j:03d}.wav'
    if j%n!=i or os.path.exists(o):continue
    x,_=t.synthesize(m,voice_style=st[w],lang='tr',speed=1.0,total_steps=16 if w=='G' else 4);t.save_audio(x,o+'.t.wav');subprocess.run(['ffmpeg','-v','error','-y','-i',o+'.t.wav','-ar','44100','-ac','1',o],check=True);os.remove(o+'.t.wav')
