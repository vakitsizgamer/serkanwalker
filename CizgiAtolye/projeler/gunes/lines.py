SRC={'P':'P.wav','T':'T.wav','B':'B.wav'}
SEG={'P':[(0,1.4),(1.65,3.68),(3.76,5.85),(6.0,7.6),(7.72,9.3),(9.42,11.25),(11.4,13.5)],
 'T':[(0,1.8),(2.0,3.1),(3.25,5.1),(5.3,6.85),(6.95,9.1),(9.28,11.07)],
 'B':[(0,2.3),(2.38,4.32),(4.38,6.92)]}
TXT={'P':["Hemen rokete binin!","Yaklaştıkça neden üşüyoruz?","Güneşin üstünde#battaniye var!","Üç deyince çekiyoruz!","Güneş nasıl üşütür?","Pıtır, bunu sen mi yaptın?","Tut kendini,#sakın hapşırma!"],
 'T':["Aaa, güneş söndü!","Bu ses de ne?","Altında biri kıpırdıyor!","Güneş hasta olmuş!","Çok sıcaklamıştı, acıdım!","Bir dondurma daha#ister misin?"],
 'B':["Merak etmeyin,#roketim erimez.","Teknik olarak donuyoruz.","Burada on tane#dondurma çubuğu var!"]}
# mutlak başlangıçlar (sn) → boşluk; ses hızına dokunulmaz
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,.95),('P',0,2.75),('B',0,4.55),('P',1,7.35),('B',1,9.4),('T',1,12.2),('P',2,14.5),('T',2,17.05),('P',3,19.35),('T',3,22.2),('P',4,23.75),('B',2,25.25),('P',5,27.9),('T',4,29.7),('P',6,31.95),('T',5,35.75)]
ORDER=[];_e=0
for k,i,s in AT:
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=37.85-_e
