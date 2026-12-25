# çekilmiş parçada tek karelik parlama/zıplama, donma, siyah kare: python3 parcaqa.py k   (+ 5 sn'de bir kare: _p<k>.jpg)
import sys,json,subprocess,numpy as np
from PIL import Image
k=int(sys.argv[1]);Q=(int(json.load(open('data.json'))['D']*60)+7)//8;W,H=96,54
r=subprocess.run(['ffmpeg','-v','error','-i',f'parca/{k}.mp4','-vf',f'scale={W}:{H}','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
P=np.frombuffer(r,np.uint8).reshape(-1,H,W).astype(np.float32);d=np.abs(np.diff(P,axis=0)).mean((1,2));e=np.abs(P[2:]-P[:-2]).mean((1,2))
print('parca',k,'kare',len(P),'siyah',int((P.mean((1,2))<6).sum()))
for i in range(1,len(P)-1):
    if min(d[i-1],d[i])>3 and e[i-1]<.55*min(d[i-1],d[i]):print('TEKKARE %.2f'%((k*Q+i)/60))
z=0;mx=np.abs(np.diff(P,axis=0)).max((1,2))
for i,q in enumerate(mx):
    z=z+1 if q<1.5 else 0
    if z==45:print('DONUK %.2f'%((k*Q+i-45)/60))
