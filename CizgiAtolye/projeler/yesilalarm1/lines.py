SRC={k:k+'.wav' for k in 'PTBHA'}
SEG={'P':[(.05,1.95),(2.0,3.34),(3.36,5.16),(5.2,8.1)],'T':[(0,1.9),(1.95,4.25),(4.3,6.18),(6.2,8.3)],'B':[(.05,2.7),(2.74,5.56),(5.6,7.3),(7.32,9.45),(9.5,11.6)],
 'H':[(.3,3.9),(3.95,7.55),(7.7,10.6)],'A':[(0,4.3),(4.6,7.4),(7.7,9.8)]}
TXT={'P':["Yakaladım! Rahat olun.","Koşun, koridora!","Kapıyı kapat Bıdık, çabuk!","Şey... size bir şey söylemem lazım."],
 'T':["Eyvah, şişe düşüyor!","Hoppo Dayı, elin yeşil oldu!","Işınlar geliyor, eğilin!","Nasıl yani, kim bulaştı?"],
 'B':["Bu virüs herkesi zombiye çeviriyor!","Sakın dokunmayın, sarılınca bulaşıyor!","Panzehir en alt katta!","Kapandı! Artık güvendeyiz.","Ben değilim! Pıtır da değil!"],
 'H':["Ne zombisi yahu, ben çok iyiyim!","Sarılalım yeğenim... sarılalım!","Kaçmayın, ben çok yumuşağım!"],
 'A':["Dikkat! Yeşil virüs yayıldı. Kapılar kilitleniyor.","Üç dakika sonra laboratuvar kapanacak.","Uyarı! Virüs bu odada."]}
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,.25),('P',0,2.15),('A',0,5.2),('B',0,9.5),('H',0,12.05),('T',1,15.45),('H',1,18.45),('B',1,21.8),('P',1,24.45),('A',1,27.0),('T',2,29.65),('B',2,32.95),('H',2,34.7),('P',2,37.45),('B',3,39.95),('A',2,42.75),('T',3,44.85),('B',4,47.85),('P',3,50.65)]
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=59.3-_e
