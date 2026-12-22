SRC={k:k+'.wav' for k in 'PTBHZ'}
SEG={'Z':[(0,4.25),(4.3,7.67),(7.7,9.99),(10.0,13.3),(13.35,16.2),(16.25,18.59)],'P':[(0,2.7),(2.8,4.75),(4.8,7.2)],'T':[(0,2.25),(2.35,4.3),(4.35,5.95),(5.98,7.95),(7.98,9.75)],
 'B':[(0,2.15),(2.2,4.22),(4.25,6.5),(6.52,8.48),(8.5,11.0)],'H':[(0,2.3),(2.4,5.35),(5.38,7.58),(7.65,10.2)]}
TXT={'Z':["Ne şirin bir şehir! Cebime girsin!","Altıncıyı bulunca dünya da cebimde!","Bu minikler mi beni durduracak?","Gıdıklandım! Şimdi sıra bende!","Durun! Eldivenim ötüyor, taş burada!","Gel bakalım, minik köpek!"],
 'P':["Kalkanım... tencere kapağı mı bu?","Kahramanlar, toplanın!","Çabuk, kalkanımın arkasına geçin!"],
 'T':["Saat kulemizi cebine koydu!","Ben niye hâlâ küçüğüm?","Kime minik diyorsun sen?","Ben artık dev Pıtır'ım!","Dev yumruk geliyor!"],
 'B':["Eldiveninde beş güç taşı var!","Kahraman makineme girin, çabuk!","Demir zırhım hazır, uçuyorum!","Lazerlerimi ateşliyorum!","Sinyal... Fıstık'tan geliyor!"],
 'H':["Yahu, şimşek çekicim geldi!","Eyvah, sinirlendi! Kaçılın yeğenlerim!","Al sana şimşek, koca kafa!","Yahu, o tasmayı ben hediye ettim!"]}
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('Z',0,.85),('T',0,5.0),('B',0,7.1),('Z',1,9.2),('B',1,12.4),('P',0,15.0),('H',0,18.55),('B',2,21.15),('T',1,24.0),('Z',2,25.85),('T',2,28.1),('H',1,29.5),('T',3,33.6),('P',1,35.75),('B',3,38.2),('H',2,40.5),('Z',3,43.9),('P',2,47.05),('T',4,50.75),('Z',4,54.5),('B',4,57.15),('H',3,59.45),('Z',5,62.0)]
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=67.0-_e
