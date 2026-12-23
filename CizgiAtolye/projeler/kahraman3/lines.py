SRC={k:k+'.wav' for k in 'PTBHZ'}
SEG={'Z':[(0,2.4),(2.55,4.65),(4.75,6.25),(6.35,8.5),(8.55,10.26)],'P':[(0,2.32),(2.4,4.85),(4.92,7.1),(7.18,9.15),(9.3,11.46)],'T':[(0,1.7),(1.8,3.5),(3.6,5.28),(5.4,7.62)],
 'B':[(0,2.07),(2.1,4.07),(4.1,5.8),(5.9,8.59)],'H':[(0,2.3),(2.4,5.33),(5.4,7.12),(7.2,9.71)]}
TXT={'Z':["Önce Ay, sonra Güneş cebime!","Kedi mi? Benim alerjim var!","Geri ver onu, pofuduk!","Olamaz, ben küçülüyorum!","Kediyi benden uzak tutun!"],
 'P':["Bizi tanıdı! Atlayın sırtına!","Mırmır, sakın parmağını şıklatma!","Hepiniz gücünüzü kalkanıma verin!","Pofengers, hep beraber!","Fıstık... sen ne yedin?"],
 'T':["Pati iniyor, kaçın!","Hücum, dev kedi!","Gökten mama yağıyor!","Yaşasın, yine büyüdüm!"],
 'B':["Zorgon gökyüzünü topluyor!","Eldiven uçtu, yakalayın!","Zırhım tam güçte!","Bir dakika... taşlar beş tane!"],
 'H':["Dur, ben burnunu gıdıklarım!","Eyvah, eldiven kedinin patisinde!","Şimşeğim hazır, yeğenim!","Oh be, ellerim geri geldi!"]}
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,.25),('H',0,2.35),('P',0,6.35),('Z',0,9.1),('B',0,11.6),('T',1,13.9),('Z',1,17.0),('B',1,20.67),('H',1,23.1),('P',1,26.05),('T',2,29.2),('Z',2,31.9),('P',2,33.5),('H',2,35.75),('B',2,37.45),('P',3,39.4),('Z',3,43.2),('H',3,46.45),('T',3,48.95),('Z',4,51.25),('B',3,55.25),('P',4,58.65)]
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=65.8-_e
