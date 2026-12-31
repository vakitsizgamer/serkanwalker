SRC={k:k+'.wav' for k in 'PTBH'}
SEG={'P':[(.1,2.56),(2.9,4.1),(4.5,6.42)],'T':[(.1,2.08),(2.4,4.42),(4.68,5.8),(6.0,6.92),(7.08,8.62)],'B':[(.1,2.1),(2.32,3.7),(3.94,5.22)],
 'H':[(.1,1.26),(1.52,2.8),(3.08,4.0),(4.28,5.12),(5.36,6.86),(7.1,8.04),(8.26,9.84),(10.1,11.64),(11.84,13.68),(13.94,15.95)]}
TXT={'P':["Pıtır, bu bahaneye kimse inanmaz!","Benimkini de yedi!","Öğretmenim, canavar yedi."],
 'T':["Tahtadaki canavar ödevimi yedi!","Öğretmen geliyor, çabuk saklayın!","Tam arkanızdaki!","Yaşasın!","Eyvah, yine yedi!"],
 'B':["Sakin olun, silgiyle sileriz!","Silgiyi de yedi!","Onu tanıyor musunuz?"],
 'H':["Günaydın çocuklar!","Ödevler nerede bakalım?","Hangi canavar?","Tebeşir!","Sen hâlâ burada mısın?","Tabii!","Onu küçükken ben çizdim.","Benim ödevlerimi de yerdi!","Doğruyu söylediniz, aferin!","Ödevi birlikte yeniden yapıyoruz."]}
MAXD=45
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,1.15),('P',0,3.22),('P',1,6.1),('B',0,7.42),('B',1,10.35),('T',1,11.82),('H',0,14.05),('H',1,15.3),('P',2,16.7),('H',2,18.7),('T',2,19.75),('H',3,21.65),('H',4,22.6),('B',2,24.2),('H',5,25.55),('H',6,26.62),('H',7,28.36),('H',8,30.05),('H',9,31.98),('T',3,34.15),('T',4,35.35)]
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=37.6-_e
