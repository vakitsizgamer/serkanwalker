from faster_whisper import WhisperModel
import json
m=WhisperModel('small',device='cpu',compute_type='int8')
out={}
for k in 'ptb':
    import wave,numpy as np;w=wave.open(f'{k}16.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language='tr',word_timestamps=True,vad_filter=False)
    out[k]=[[round(w.start,3),round(w.end,3),w.word.strip()] for s in segs for w in s.words]
    print(k,' '.join(f"{w[2]}@{w[0]}" for w in out[k]))
json.dump(out,open('words.json','w'),ensure_ascii=False)
