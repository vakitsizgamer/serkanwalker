SRC={'P':'P.wav','T':'T.wav','B':'B.wav'}
SEG={'P':[(0,2.0),(2.05,3.35),(3.45,5.15),(5.25,7.0),(7.1,8.8),(8.9,9.95),(10.0,11.5)],
 'T':[(0,2.65),(2.7,4.1),(4.15,6.0),(6.05,6.72),(6.74,7.45),(7.46,8.12),(8.2,9.32)],
 'B':[(0,3.2),(3.3,5.0),(5.05,6.6),(6.65,8.9)]}
TXT={'P':["Pıtır! Bu sayaç da ne?","Hemen durduruyorum!","Eyvah, hızlandı!","Dışarıdaki şey bize geliyor!","Fişi çektim, bitti!","Ekmek mi?","Bunun için mi korktum?"],
 'T':["Şey, ben bir düğmeye bastım.","Şu kolu çekiyorum!","Yaşasın, kurtulduk!","Üç!","İki!","Bir!","Bir tane daha!"],
 'B':["Onu ben yaptım#ama ne işe yaradığını unuttum.","Teknik olarak uçuyoruz.","Yedek pil taktım ki!","Haa, ekmek makinesiydi!"]}
# mutlak başlangıçlar (sn) → boşluk; ses hızına dokunulmaz
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,1.3),('P',0,4.05),('B',0,6.0),('P',1,9.25),('P',2,11.1),('B',1,12.75),('T',1,14.5),('P',3,17.1),('P',4,19.85),('T',2,21.35),('B',2,24.15),('T',3,25.95),('T',4,27.05),('T',5,28.15),('P',5,31.4),('B',3,32.4),('P',6,34.95),('T',6,36.4)]
ORDER=[];_e=0
for k,i,s in AT:
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=37.75-_e
