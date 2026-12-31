# süre tahmini: okul videosundaki gerçek konuşma hızı (harf/sn) + cümle sonrası boşluk
R={'H':15.1,'P':13.8,'T':14.2,'B':14.3}
S=[('H','Yanlış cevap!',.25),('B','Ama ben her şeyi bilirim!',.15),('H','Yanlış bilen jöleye düşer!',.15),
('H','Ahtapotun kaç kalbi var? Bir mi, üç mü?',2.2),('P','Üç!',.2),('H','Doğru! Üç kalbi var!',.25),
('H','En büyük gezegen hangisi? Dünya mı, Jüpiter mi?',2.2),('T','Jüpiter!',.2),('H','Doğru! İçine binden fazla Dünya sığar!',.25),
('H','Balina balık mıdır?',2.1),('T','Tabii ki balık!',.2),('H','Yanlış! Balina bir memelidir.',.6),('T','Jöle çilekliymiş!',.2),
('H','Pofi, tek başına kaldın! Daha yükseğe!',.15),('P','Aşağı bakmıyorum!',.2),
('H','Son soru! Çok uyur, mırıl mırıl ses çıkarır. Kim bu?',2.3),('P','Buldum! Hoppo Dayı!',.2),('H','Yanlış!',.9),
('B','Düğmeye Mırmır bastı!',.2),('H','Doğru cevap, kedi! Kazanan Mırmır!',.4),('P','Uyuyarak mı kazandı?',.2),
('T','Şimdi soru sırası bende! Penguen uçar mı?',.35),('H','Uçar tabii!',.2),('T','Yanlış! Penguen uçamaz, yüzer!',.9),('B','Bu sefer kesin bilirim!',.3)]
s=sum(len(t)/R[w] for w,t,g in S);g=sum(q[2] for q in S)
print('konuşma %.1f boşluk %.1f toplam %.1f'%(s,g,s+g),len(S),'cümle',sum(len(q[1]) for q in S),'harf')
