# render edilmiş karelerde tek karelik parlama/zıplama: python3 glitch.py işçi toplam
import sys,glob,numpy as np
from PIL import Image
w,n=int(sys.argv[1]),int(sys.argv[2]);f=sorted(glob.glob('fr/*.jpg'));m=len(f);a,b=m*w//n,min(m,m*(w+1)//n+3)
def g(p):
    i=Image.open(p);i.draft('L',(240,135));return np.asarray(i.resize((96,54)),np.float32)
P=[g(p) for p in f[a:b]]
for i in range(1,len(P)-1):
    d1=np.abs(P[i]-P[i-1]).mean();d2=np.abs(P[i+1]-P[i]).mean();d3=np.abs(P[i+1]-P[i-1]).mean()
    if min(d1,d2)>3 and d3<.55*min(d1,d2):print('TEKKARE %.2f %.1f %.1f %.1f'%((a+i)/60,d1,d2,d3))
z=0
for i in range(1,len(P)):
    z=z+1 if np.abs(P[i]-P[i-1]).max()<1.5 else 0
    if z==30:print('DONUK %.2f'%((a+i-30)/60))
