SRC={k:k+'.wav' for k in 'PTBH'}
SEG={'H':[(.13,1.01),(1.42,3.21),(3.59,5.09),(5.37,6.43),(6.81,7.38),(7.59,8.41),(8.86,10.41),(10.70,12.03),(12.43,13.03),(13.25,15.33),(15.78,16.95),(17.29,17.99),(18.23,19.47),(19.79,21.51),(21.72,22.53),(22.84,23.58),(24.02,24.68),(24.76,26.21),(26.54,26.98),(27.33,27.99),(28.26,29.65),(30.00,31.22),(31.55,32.47)],
 'P':[(.06,.47),(.80,1.98),(2.35,2.89),(3.14,3.87),(4.24,5.56)],
 'T':[(.06,.80),(1.09,2.12),(2.40,3.74),(4.00,5.64),(6.01,7.16),(7.54,8.94),(9.20,10.32),(10.49,11.0)],
 'B':[(.12,1.69),(2.00,3.45),(3.71,5.28)]}
TXT={'H':["Yanlış cevap!","Yanlış bilen jöleye düşer!","Ahtapotun kaç kalbi var?","Bir mi, üç mü?","Doğru!","Üç kalbi var!","En büyük gezegen hangisi?","Dünya mı, Jüpiter mi?","Doğru!","İçine binden fazla Dünya sığar!","Balina balık mıdır?","Yanlış!","Balina bir memelidir.","Pofi, tek başına kaldın!","Daha yükseğe!","Son soru!","Çok uyur,","mırıl mırıl ses çıkarır.","Kim bu?","Yanlış!","Doğru cevap, kedi!","Kazanan Mırmır!","Uçar tabii!"],
 'P':["Üç!","Aşağı bakmıyorum!","Buldum!","Hoppo Dayı!","Uyuyarak mı kazandı?"],
 'T':["Jüpiter!","Tabii ki balık!","Jöle çilekliymiş!","Şimdi soru sırası bende!","Penguen uçar mı?","Yanlış!","Penguen uçamaz,","yüzer!"],
 'B':["Ama ben her şeyi bilirim!","Düğmeye Mırmır bastı!","Bu sefer kesin bilirim!"]}
MAXD=66
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('H',0,.16),('B',0,1.62),('H',1,3.36),('H',2,5.32),('H',3,6.92),
 ('P',0,9.72),('H',4,10.24),('H',5,10.92),('H',6,11.98),('H',7,13.62),
 ('T',0,16.68),('H',8,17.54),('H',9,18.26),('H',10,20.56),
 ('T',1,23.42),('H',11,24.56),('H',12,26.0),('T',2,27.42),
 ('H',13,28.92),('H',14,30.74),('P',1,32.42),('H',15,34.12),('H',16,34.92),('H',17,35.62),('H',18,37.16),
 ('P',2,39.3),('P',3,39.92),('H',19,40.84),('B',1,43.72),('H',20,45.3),('H',21,46.8),('P',4,48.16),
 ('T',3,49.64),('T',4,51.34),('H',22,52.62),('T',5,53.66),('T',6,55.78),('T',7,56.94),('B',2,57.62)]
SON=59.5
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e-1e-6,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=SON-_e
if __name__=='__main__':
    p=0
    for k,i,s in AT:
        d=_dur(k,i);print(k,i,'%.2f-%.2f  boşluk %.2f'%(s,s+d,s-p),TXT[k][i]);p=s+d
    print('kuyruk',TAIL)
