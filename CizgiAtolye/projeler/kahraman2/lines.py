SRC={k:k+'.wav' for k in 'PTBHZ'}
SEG={'Z':[(0,2.95),(3.0,5.65),(5.7,7.5),(7.55,9.1),(9.2,11.25),(11.27,14.2)],'P':[(0,2.0),(2.15,3.55),(3.6,6.05),(6.15,8.43)],'T':[(0,1.75),(1.8,3.95),(4.0,5.68),(5.72,7.74),(7.8,10.03)],
 'B':[(0,2.2),(2.25,4.46),(4.5,7.0)],'H':[(0,2.4),(2.5,4.4),(4.5,6.75),(6.82,9.4)]}
TXT={'Z':["Gel buraya, tüylü anahtarlık!","Dönme dolap mı? Güzel oyuncak!","Ah! Kaskım yamuldu!","Bunu mu arıyordunuz?","Altıncı taş artık benim!","Şimdi dünya da cebimde!"],
 'P':["Fıstık'ı kalkanımla koruyacağım!","Kazandık mı yoksa?","Olamaz, düğme kadar kaldık!","Mırmır... benim, Pofi!"],
 'T':["Koş Fıstık, koş!","Ben tutarım! Dev gücü!","Bırak onu, koca kafa!","Ben daha yeni büyümüştüm!","Eyvah, bizi fare sandı!"],
 'B':["Lunaparka kaçıyor, peşinden!","Bir dakika... Fıstık nerede?","Eyvah, hepimiz küçülüyoruz!"],
 'H':["Eyvah, üstümüze yuvarlanıyor!","Çekicim, tam kafasına!","Yahu, ellerim niye küçülüyor?","Yeğenim, arkamızda biri mırlıyor!"]}
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,.95),('Z',0,2.7),('B',0,5.95),('P',0,9.0),('Z',1,12.9),('H',0,16.15),('T',1,18.5),('H',1,23.0),('Z',2,26.2),('P',1,29.75),('B',1,31.4),('Z',3,34.35),('T',2,35.95),('Z',4,39.05),('H',2,42.85),('B',2,45.05),('T',3,47.6),('Z',5,49.65),('P',2,53.25),('H',3,55.8),('P',3,58.95),('T',4,61.15)]
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=66.4-_e
