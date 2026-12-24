# isimli tanitim karti: k_*.jpg karelerinden
import sys
from PIL import Image,ImageDraw,ImageFont
S=sys.argv[1];N=[('koy_k0','Muhtar Demlik'),('koy_k1','Bardak çocuk'),('koy_k2','Köylü Demlik'),('koy_k3','Kübo'),('canavar_k0','Gecegöz'),('canavar_k1','Yankı'),('canavar_k2','Kilim'),('canavar_k3','Sökücü')]
W=Image.new('RGB',(1080,2160));d=ImageDraw.Draw(W);f=ImageFont.truetype('/root/.fonts/Poppins-Bold.ttf',44)
for i,(n,t) in enumerate(N):
    a=Image.open(f'{S}/{n}.jpg');w,h=a.size;a=a.crop(((w-h)//2,0,(w+h)//2,h)).resize((532,532),Image.LANCZOS);x,y=i%2*540+4,i//2*540+4;W.paste(a,(x,y));d.text((x+266,y+496),t,font=f,fill='white',stroke_width=6,stroke_fill='#1B1B1F',anchor='mm')
W.save(sys.argv[2],quality=93)
