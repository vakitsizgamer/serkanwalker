"""Karakter mührü: onaylı karakterler, projeler ve videolar kaybolmasın ya da fark edilmeden değişmesin.
  python3 karakter_muhur.py              denetle (tamam / eksik / değişmiş)
  python3 karakter_muhur.py geri [dosya] onaylı kopyadan geri yükle
  python3 karakter_muhur.py yenile       YALNIZ kullanıcı yeni hâli onaylayınca: yedeği ve listeyi günceller
Onaylı kopyalar: karakterler/onayli/  ·  liste: karakterler/muhur.json"""
import hashlib,json,os,shutil,subprocess,sys
K=os.path.dirname(os.path.abspath(__file__));REPO=os.path.dirname(K);ON=os.path.join(K,'karakterler','onayli');MJ=os.path.join(K,'karakterler','muhur.json')
DOSYA={'pofi.svg':'Pofi','pitir.svg':'Pıtır','lib3d.js':'Bıdık','hoppo.js':'Hoppo Dayı','fistik.js':'Fıstık 2','kedi.js':'Mırmır 2','dino.js':'Dino','dog.py':'eski Fıstık iskeleti','cat.svg':'eski Mırmır iskeleti',
 'kahraman.js':'Pofengers kostümleri','zorgon.js':'Zorgon','korvan.js':'Korvan','noel.js':'Noel Baba','generic.js':'çizim ve kollar','turn.js':'dönüşler','dir.js':'duygu, bakış, kadraj','usta.js':'tutuş ve oyunculuk','visemes.js':'dudaklar','motion.js':'hareket','handguard.js':'el koruması'}
yol=lambda f:os.path.join(K,'motor2d','src',f)
ozet=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
def listele(d,ek=()):
    d=os.path.join(REPO,d);return sorted(x for x in os.listdir(d) if not x.startswith('.') and (not ek or x.endswith(ek)))
def kaynak():  # depodaki her projenin sahne, metin ve ses dosyaları (üretilen/ara dosyalar hariç)
    r=subprocess.run(['git','ls-files','-coz','--exclude-standard','projeler'],cwd=K,capture_output=True,text=True,check=True).stdout.split('\0')
    return sorted(f for f in r if f.endswith(('.js','.mp3','.md','.txt','.py','.sh')))
def denetle():
    m=json.load(open(MJ));eks,deg=[],[]
    for f,h in m['dosya'].items():
        if not os.path.exists(yol(f)):eks.append(f)
        elif ozet(yol(f))!=h:deg.append(f)
    vid=[v for v in m['video'] if not os.path.exists(os.path.join(REPO,'videolar',v))];kay=[k for k in m['kaynak'] if not os.path.exists(os.path.join(K,k))]
    return eks,deg,vid,kay
def derleme_uyari(proj):
    eks,deg,_,_=denetle();ad=lambda f:f'{DOSYA.get(f,f)} ({f})'
    if eks:print('!! KARAKTER DOSYASI YOK:',', '.join(map(ad,eks)),'-> python3 karakter_muhur.py geri',file=sys.stderr)
    if deg:print('!! ONAYLI HÂLDEN FARKLI:',', '.join(map(ad,deg)),'-> bilerek değiştiyse ve kullanıcı onayladıysa: yenile; değilse: geri',file=sys.stderr)
    g=[f for f in('pofi.svg','pitir.svg','lib3d.js','kedi.js','fistik.js','dino.js') if os.path.exists(os.path.join(proj,'src',f)) and os.path.abspath(proj)!=K]
    if g:print('!! Proje kendi eski kopyasını kullanıyor:',', '.join(g),file=sys.stderr)
def main():
    is_=sys.argv[1] if len(sys.argv)>1 else ''
    if is_=='oturum':print('[Çizgi Atölye hafızası] Pofi/Pıtır işinden önce CizgiAtolye/HAFIZA.md ve karakterler/kadro.jpg esas alınır; onaylı karakter, ses, proje ve video silinmez, değiştirilmez.')
    if is_=='yenile':
        os.makedirs(ON,exist_ok=True)
        for f in DOSYA:shutil.copy2(yol(f),os.path.join(ON,f))
        eski=json.load(open(MJ)) if os.path.exists(MJ) else {'video':[],'kaynak':[]}
        json.dump({'dosya':{f:ozet(yol(f)) for f in DOSYA},'video':listele('videolar',('.mp4',)),'kaynak':kaynak()},open(MJ,'w'),ensure_ascii=False,indent=0)
        y=json.load(open(MJ));d=[x for k in('video','kaynak') for x in eski[k] if x not in y[k]]
        print(len(DOSYA),'karakter dosyası,',len(y['video']),'video,',len(y['kaynak']),'kaynak dosya kayıtlı.',*(['Listeden düşen:']+d if d else []));return
    if is_=='geri':
        for f in(sys.argv[2:] or DOSYA):
            if not os.path.exists(yol(f)) or ozet(yol(f))!=ozet(os.path.join(ON,f)):shutil.copy2(os.path.join(ON,f),yol(f));print('geri yüklendi:',f)
    eks,deg,vid,kay=denetle();ad=lambda f:f'{DOSYA.get(f,f)} ({f})'
    if not(eks or deg or vid or kay):print(f'Karakterler tamam: {len(DOSYA)} onaylı dosya yerinde ve değişmemiş; videolar ve proje kaynakları eksiksiz.')
    if eks:print('KARAKTER DOSYASI KAYIP:',', '.join(map(ad,eks)),'-> python3 CizgiAtolye/karakter_muhur.py geri')
    if deg:print('ONAYLI HÂLDEN FARKLI:',', '.join(map(ad,deg)),'(kullanıcı onayladıysa "yenile", değilse "geri")')
    if vid:print('KAYIP VİDEO:',', '.join(vid),'-> git checkout ile geri al')
    if kay:print(f'KAYIP KAYNAK ({len(kay)}):',', '.join(kay[:8]),'-> git checkout ile geri al')
if __name__=='__main__':main()
