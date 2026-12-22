SRC={k:k+'.wav' for k in 'PTBHK'}
SEG={'P':[(0,2.6),(3.0,5.6),(5.8,7.7)],'T':[(0,2.4),(2.7,5.3),(5.5,8.9),(9.1,11.0)],'B':[(0,2.6),(2.75,5.1),(5.35,7.65),(7.75,10.76)],
 'H':[(0,2.5),(2.65,4.95),(5.1,7.35),(7.55,9.7),(9.8,11.75),(11.95,13.75),(13.95,16.5)],'K':[(0,1.8)]}
TXT={'P':["Hoppo dayı, makine neden sayıyor?","Dayı... senin bıyığın nerede?","Hop! Hop! Dursana!"],
 'T':["Ay! Ben sadece yaslandım!","Bakın, çikolatalar bıyık çıkarıyor!","Üç, iki, bir... kapak açılıyor!","Ay... yine yaslandım!"],
 'B':["Sakin olun, bu makineyi ben geliştirdim.","Şu mavi düğme her şeyi durdurur.","Teknik olarak... hızlandırdım.","Yüzde yüz kakao, yüzde iki yüz bıyık!"],
 'H':["Yahu yeğenim, o kola dokunulur mu?","Otuz yıldır hiç saymamıştı bu meret!","Sana kim dedi geliştir diye be evladım?","Eyvah! Bıyığım kazana düştü!","Buradayım yeğenim, ne bağırıyorsun?","-","Vay be, benden yakışıklı olmuş!"],
 'K':["Hayırdır yeğenim, sen kimsin?"]}
import wave,numpy as np
def _dur(k,i):
    w=wave.open(SRC[k]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768;a,b=SEG[k][i];s=x[int(a*44100):int(b*44100)]
    e=np.array([np.sqrt(np.mean(s[j:j+441]**2)) for j in range(0,len(s),441)]);q=np.where(e>.01)[0];s0,s1=q[0]*441,(q[-1]+1)*441
    return (min(len(s),s1+2205)-max(0,s0-882))/44100
AT=[('T',0,1.35),('H',0,3.75),('P',0,6.25),('H',1,8.85),('B',0,11.15),('H',2,13.85),('B',1,16.1),('B',2,20.85),('T',1,23.3),('P',1,26.05),('H',3,28.75),('P',2,31.75),('H',4,33.8),('T',2,36.0),('K',0,40.9),('H',6,42.85),('B',3,45.5),('T',3,49.35)]
ORDER=[];_e=0
for k,i,s in AT:
    assert s>=_e,(k,i,s,_e)
    ORDER.append((k,i,s-_e));_e=s+_dur(k,i)
TAIL=51.6-_e
