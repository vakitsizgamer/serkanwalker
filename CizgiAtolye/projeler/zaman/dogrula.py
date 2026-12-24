import json,wave,numpy as np,re,difflib,sys
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
m=WhisperModel('small',compute_type='int8',cpu_threads=4)
S=json.load(open('seg.json'));T=[l.strip().split('|') for l in open('senaryo.txt') if '|' in l];n=lambda s:re.sub(r'[^\w ]','',s.lower().replace('i̇','i'))
A={}
W={}
for p in sorted(set(v[0] for v in S.values())):
    w=wave.open(p+'.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;y=resample_poly(x,160,441).astype(np.float32)
    W[p]=[q for s in m.transcribe(y,language='tr',word_timestamps=True,beam_size=2,condition_on_previous_text=False)[0] for q in s.words]
json.dump({p:[[q.start,q.end,q.word] for q in v] for p,v in W.items()},open('kelime.json','w'),ensure_ascii=False)
for i,(w,e,t) in enumerate(T):
    p,a,b=S[str(i)];h=' '.join(q.word.strip() for q in W[p] if a-.12<=(q.start+q.end)/2<=b+.12);r=difflib.SequenceMatcher(None,n(t),n(h)).ratio()
    if r<.72:print(i+1,p,a,b,round(r,2),'|',t,'|',h)
