# bitmiş filmden kare sayfası: python3 kareler.py out.jpg sütun genişlik t t t…
import subprocess,io,sys
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);T=[float(x) for x in sys.argv[4:]];h=w*9//16
def al(t):
    r=subprocess.run(['ffmpeg','-v','error','-ss','%.4f'%t,'-i','teslim/Noel_Babanin_Ciraklari.mp4','-frames:v','1','-vf',f'scale={w}:{h}','-f','image2','-c:v','png','-'],capture_output=True).stdout
    m=Image.open(io.BytesIO(r)).convert('RGB');ImageDraw.Draw(m).text((6,6),str(t),fill='red');return m
with ThreadPoolExecutor(4) as e:M=list(e.map(al,T))
G=Image.new('RGB',(c*w,-(-len(T)//c)*h))
for i,m in enumerate(M):G.paste(m,(i%c*w,i//c*h))
G.save(o,quality=90)
