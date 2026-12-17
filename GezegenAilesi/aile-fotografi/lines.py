# Diyalog: (id, konuşan, metin, hikâye-zamanı çapası)
# Hikâye zamanı = eski animasyonun saniyesi; seslendirme bu anlara oturtulur (story.js warp).
LINES = [
 ('l01', 'sun',     'Günaydın çocuklar! Aile fotoğrafı zamanı!', 1.55),
  ('l03', 'jupiter', 'En büyük, en arkaya!', 6.6),
 ('l04', 'sun',     'Gülümseyin! Üç... iki...', 7.25),
 ('l05', 'pluton',  'Durun! Beni bekleyin!', 8.75),
 ('l06', 'pluton',  'Ben de bu aileden sayılırım!', 9.75),
 ('l07', 'jupiter', 'Sen gezegen bile değilsin, ufaklık!', 10.3),
 ('l08', 'pluton',  'Uuuuuu!', 11.35),
 ('l09', 'saturn',  'Hey! İn halkamdan!', 13.3),
 ('l10', 'pluton',  'Yiihaa!', 13.9),
  ('l12', 'pluton',  'Buradan manzara harika!', 16.7),
 ('l13', 'jupiter', 'İn şuradan!', 17.6),
 ('l14', 'mars',    'Ha... ha... hapşuu!', 19.28),
 ('l15', 'pluton',  'Ben çok mu küçüğüm?', 21.4),
 ('l16', 'ay',      'Boyun hiç önemli değil.', 24.75),
  ('l18', 'ay',      'Gel, bir fikrim var!', 25.65),
 ('l19', 'jupiter', 'Sen yine mi geldin?', 28.8),
 ('l20', 'sun',     'Jüpiter! Herkese yer var!', 29.65),
 ('l21', 'jupiter', 'Tamam, tamam! Gel bakalım.', 31.05),
 ('l22', 'pluton',  'Yaşasın!', 32.3),
 ('l23', 'sun',     'Üç, iki, bir... Gülümseyin!', 33.05),
 ('l24', 'jupiter', 'Ha... hapşuu!', 34.35),
  ('l26', 'jupiter', 'Ama ben hapşırıyorum!', 38.35),
 ('l27', 'pluton',  'Üzülme Jüpiter, yine de ailedensin!', 41.2),
]
# Karakter sesi: piper hız (length_scale), perde (yarım ton)
VOICE = {
 'sun':     dict(ls=0.9,  semi=-1.5),
 'jupiter': dict(ls=0.9, semi=-3.5, formant='preserved'),
 'pluton':  dict(ls=0.828, semi=6.5),
 'ay':      dict(ls=0.9,  semi=4.5),
 'saturn':  dict(ls=0.855, semi=1.0, formant='preserved'),
 'mars':    dict(ls=0.9,  semi=2.5),
}
