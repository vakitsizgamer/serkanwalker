# Oyun bölümü: "3 FARKI BUL" (4 tur) + kapanış. Kullanım: python3 oyun/game.py [önizleme sn ...]
import sys,os,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
H=os.path.dirname(os.path.abspath(__file__));W_,H_=1920,1080;FPS=60
F=lambda s:ImageFont.truetype('/root/.fonts/Poppins-Bold.ttf',s)
INK=(27,27,31)
# ---- fark işlemleri (tam çözünürlük kutuları) ----
def swap(a,box,cond,col):
    x0,y0,x1,y1=box;r=a[y0:y1,x0:x1].astype(int);m=cond(r[...,0],r[...,1],r[...,2])
    sh=r[...,:3].sum(-1)/ (r[...,:3].sum(-1).max()+1)
    lum=(r[...,0]*.3+r[...,1]*.59+r[...,2]*.11)/180.
    new=np.clip(np.array(col)[None,None,:]*lum[...,None],0,255)
    r[m]=new[m];a[y0:y1,x0:x1]=r
blue=lambda r,g,b:(b>r+40)&(b>g+10)
red=lambda r,g,b:(r>g+70)&(r>b+70)
yel=lambda r,g,b:(r>190)&(g>160)&(b<110)
grn=lambda r,g,b:(g>r+25)&(g>b+15)
pink=lambda r,g,b:(r>200)&(b>130)&(g<190)&(r>g+40)
org=lambda r,g,b:(r>200)&(g>90)&(g<185)&(b<90)
cap=lambda r,g,b:(r+g+b>110)&(r+g+b<300)&(abs(r-g)<30)
ROUNDS=[
 ('s_21.png',[((710,60,1010,430),blue,(235,70,60)),((630,690,700,745),yel,(230,60,60)),((320,330,420,500),pink,(80,170,240))]),
 ('s_125.png',[((150,270,260,420),org,(70,190,90)),((1580,430,1760,700),red,(60,110,230)),((1430,0,1570,240),grn,(170,90,230))]),
 ('s_312.png',[((1120,505,1200,590),blue,(225,60,60)),((960,250,1110,330),cap,(220,50,50)),((720,420,815,485),red,(50,90,200))]),
 ('s_428.png',[((130,390,240,560),pink,(255,220,60)),((340,90,600,420),blue,(255,140,40)),((190,650,340,860),grn,(80,140,240))]),
]
PW=930;PS=PW/1920;PH=int(1080*PS);PX=(20,970);PY=250
def panels():
    out=[]
    for fn,diffs in ROUNDS:
        a=np.array(Image.open(os.path.join(H,fn)).convert('RGB'))
        b=a.copy()
        for box,cond,col in diffs:swap(b,box,cond,col)
        A=Image.fromarray(a).resize((PW,PH),Image.LANCZOS);B=Image.fromarray(b).resize((PW,PH),Image.LANCZOS)
        circ=[((bx[0]+bx[2])/2*PS,(bx[1]+bx[3])/2*PS,max(bx[2]-bx[0],bx[3]-bx[1])/2*PS+16) for bx,_,_ in diffs]
        out.append((A,B,circ))
    return out
P=panels()
# ---- zaman çizelgesi ----
INTRO=4.0;RT=23.0;COUNT=15.0;OUT=6.0;N=len(P);DUR=INTRO+N*RT+OUT
def bg():
    g=np.zeros((H_,W_,3),np.uint8);y=np.linspace(0,1,H_)[:,None]
    for i,(c0,c1) in enumerate(zip((58,36,110),(24,18,52))):g[...,i]=(c0+(c1-c0)*y).astype(np.uint8)
    im=Image.fromarray(g);d=ImageDraw.Draw(im)
    for i in range(40):
        x=(i*263)%W_;yy=(i*157)%H_;r=3+(i%4)*2;d.ellipse([x-r,yy-r,x+r,yy+r],fill=(90,70,160))
    return im
BG=bg()
def txt(d,xy,s,size,fill,stroke=10,anchor='mm'):
    if size<2:return
    d.text(xy,s,font=F(size),fill=fill,stroke_width=stroke,stroke_fill=INK,anchor=anchor)
def back(k):k=min(1,max(0,k));return max(0.0,1+2.2*(k-1)**3+1.2*(k-1)**2)
def frame(t):
    im=BG.copy();d=ImageDraw.Draw(im)
    if t<INTRO:
        k=back(t/.5);sz=int(150*k)
        if sz>4:txt(d,(960,380),'OYUN ZAMANI!',sz,(255,210,63),16)
        if t>.8:txt(d,(960,560),'Pofi ile Pıtır\'ın macerasından 4 kare',int(56*back((t-.8)/.4)),(255,255,255),8)
        if t>1.6:txt(d,(960,680),'Her karede 3 FARK var. Hepsini bulabilecek misin?',int(50*back((t-1.6)/.4)),(95,227,207),8)
        if t>2.6:txt(d,(960,820),'Hazır ol...',int(60*back((t-2.6)/.4)),(255,143,163),8)
        return im
    if t<INTRO+N*RT:
        r=int((t-INTRO)//RT);u=t-INTRO-r*RT;A,B,circ=P[r]
        sl=min(1,u/.5);e=1-(1-sl)**3
        im.paste(A,(int(PX[0]-(1-e)*1000),PY));im.paste(B,(int(PX[1]+(1-e)*1000),PY))
        for x in PX:d.rectangle([x-6,PY-6,x+PW+5,PY+PH+5],outline=INK,width=8)
        txt(d,(960,80),f'3 FARKI BUL!   {r+1}/{N}',84,(255,210,63),12)
        txt(d,(PX[0]+PW/2,PY-40),'ÖNCE',38,(255,255,255),6);txt(d,(PX[1]+PW/2,PY-40),'SONRA',38,(255,255,255),6)
        if u<COUNT+.6:
            rem=max(0,COUNT-u+.6);fr=min(1,rem/COUNT);bx0,bx1,by=260,1660,880
            d.rounded_rectangle([bx0,by,bx1,by+44],22,fill=(40,30,80),outline=INK,width=6)
            col=(95,227,107) if fr>.5 else ((255,190,60) if fr>.2 else (232,65,60))
            if fr>0:d.rounded_rectangle([bx0+6,by+6,bx0+6+(bx1-bx0-12)*fr,by+38],16,fill=col)
            n=int(np.ceil(rem));pulse=1+.15*max(0,1-((rem%1)/.25)) if n<=5 else 1
            txt(d,(960,980),str(n) if n>0 else 'SÜRE BİTTİ!',int(74*pulse),col,10)
        else:
            v=u-COUNT-.6
            for i,(cx,cy,rr) in enumerate(circ):
                k=(v-i*1.4)/.35
                if k<0:continue
                s=back(k);rr2=rr*s
                for x0 in PX:d.ellipse([x0+cx-rr2,PY+cy-rr2,x0+cx+rr2,PY+cy+rr2],outline=(232,30,40),width=9)
            fn=min(3,int(v//1.4)+1) if v>0 else 0
            txt(d,(960,950),f'{fn}/3 FARK',70,(255,210,63),10)
            if v>4.6:txt(d,(960,1035),'Sen kaç tanesini buldun?',40,(255,255,255),6)
        return im
    u=t-INTRO-N*RT
    txt(d,(960,250),'Kaç farkı buldun?',int(96*back(u/.4)),(255,210,63),14)
    if u>.6:txt(d,(960,400),'Puanını yorumlara yaz! (12 üzerinden)',int(54*back((u-.6)/.4)),(255,255,255),8)
    if u>1.4:txt(d,(960,540),'Pofi ile Pıtır sırada nereye gitsin?',int(60*back((u-1.4)/.4)),(95,227,207),8)
    if u>OUT-2.8:
        k=back((u-OUT+2.8)/.4);w,h=520*k,120*k
        if w>2:d.rounded_rectangle([960-w/2,760-h/2,960+w/2,760+h/2],int(60*k)+1,fill=(232,65,60),outline=INK,width=8)
        if k>.3:txt(d,(960,760),'ABONE OL',int(64*k),(255,255,255),0)
    return im
if __name__=='__main__':
    if len(sys.argv)>1:
        ims=[frame(float(a)).resize((640,360)) for a in sys.argv[1:]];G=Image.new('RGB',(1920,360*((len(ims)+2)//3)))
        for i,im in enumerate(ims):G.paste(im,((i%3)*640,(i//3)*360))
        G.save('/tmp/claude-0/s/604283408182/scratchpad/game.jpg');print('önizleme',DUR);sys.exit()
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','60','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',os.path.join(H,'oyun_video.mp4')],stdin=subprocess.PIPE)
    for i in range(int(DUR*FPS)):p.stdin.write(frame(i/FPS).tobytes())
    p.stdin.close();p.wait();print('ok',DUR)
