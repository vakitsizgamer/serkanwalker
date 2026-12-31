# bitmiş film: tek karelik parlama/kayma, siyah kare, donma, döngü. python3 tekkare.py film.mp4
import subprocess,numpy as np,re,sys,json
V=sys.argv[1];w,h=108,192
A=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',V,'-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(-1,h,w,3).astype(np.int16)
s=open('src/yarisma.js').read();CT=dict((k,float(v)) for k,v in re.findall(r'(\w+):([\d.]+)',re.search(r'const CT=\{(.*?)\}',s).group(1)))
kul=re.findall(r'(?:S_|SQ|SAY)\(CT\.(\w+)',s);cut=[int(np.ceil(CT[k]*60-1e-6)) for k in kul][1:]
d=np.abs(A[1:]-A[:-1]).mean((1,2,3));print('kare',len(A),'süre',len(A)/60,'siyah',int((A.mean((1,2,3))<8).sum()),'donuk',int((d<.02).sum()))
print('kesme dışı büyük değişim',[(round(i/60,2),round(float(d[i-1]),1)) for i in np.where(d>9)[0]+1 if min(abs(i-c) for c in cut)>1])
print('beklenen kesmede değişim yok',[round(c/60,2) for c in cut if c<len(A) and d[max(0,c-2):c+1].max()<4])
B=A.reshape(len(A),h//12,12,w//12,12,3).mean((2,4));r=[]
for i in range(1,len(B)-1):
    if any(abs(i-c)<=1 for c in cut):continue
    m=np.minimum(np.abs(B[i]-B[i-1]).mean(-1),np.abs(B[i]-B[i+1]).mean(-1))-np.abs(B[i+1]-B[i-1]).mean(-1)
    if m.max()>14:r.append((round(i/60,3),round(float(m.max()),1),tuple(int(q) for q in np.unravel_index(m.argmax(),m.shape))))
print('tek kare',r[:40]);print('döngü farkı',round(float(np.abs(A[-1]-A[0]).mean()),2))
