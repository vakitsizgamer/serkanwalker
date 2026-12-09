import json,wave,numpy as np
W=json.load(open('words.json'))
PI=[(0,6),(7,11),(12,17),(18,22),(23,29),(30,34),(35,42)]
TI=[(0,6),(7,10),(11,15),(16,23),(24,28),(29,33),(34,37)]
def load(k):
    w=wave.open(f'{k}44.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
sr=44100
out={}
for k,idx in [('p',PI),('t',TI)]:
    a=load(k);kk=int(sr*.02);e=np.sqrt(np.convolve(a*a,np.ones(kk)/kk,'same'));thr=max(.01,np.percentile(e,30)*2)
    ws=W[k];segs=[]
    for i,(i0,i1) in enumerate(idx):
        s=ws[i0][0];en=ws[i1][1]
        j=int(s*sr);lo=int(segs[-1][1]*sr) if segs else 0
        while j>lo and e[j]>thr: j-=int(sr*.005)
        s2=max(j/sr-.03,lo/sr)
        nxt=ws[idx[i+1][0]][0] if i+1<len(idx) else len(a)/sr
        j=int(en*sr)
        while j<int(nxt*sr)-1 and e[j]>thr: j+=int(sr*.005)
        e2=min(j/sr+.06,nxt-.02)
        segs.append([round(s2,3),round(e2,3)])
    out[k]=segs;print(k,segs)
json.dump(out,open('lines.json','w'))
