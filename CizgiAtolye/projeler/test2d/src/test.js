/* motor2d TEST: iki karakter konuşuyor, bakış, şaşırma, hareket, yakın çekim, geçişler */
const CAST={
 PA:{rig:'pofi',x:470,amp:'P'}, T:{rig:'pitir',x:900,amp:'T'}, PB:{rig:'pofi',x:1360,amp:'Q'},
 B:{rig:'bidik',x:1730}, D:{rig:'dog',x:180,emo:'sleep'}, N:{rig:'dino',x:2160}, C:{rig:'cat',x:1950,y:330,emo:'sleep'}};
const JUMP=1.85;
const TL={
 T:[{t:0,emo:'happy',look:'PA',H:'wave'},{t:1.6,look:'PB',H:'rest',emo:'neutral'},{t:1.8,emo:'surprise',act:'jump'},{t:2.45,H:'up'},
    {t:3.7,emo:'confusion',H:'rest',look:'SPK'},{t:7.25,H:'shrug',look:'PA'},{t:7.85,look:'PB'},{t:8.45,look:'PA'},{t:9.0,emo:'nervous',H:'rest'}],
 PA:[{t:0,emo:'happy',look:'T',H:'wave'},{t:1.6,emo:'neutral',H:'rest',look:'PB'},{t:2.3,emo:'suspicion'},
     {t:3.75,x:560,dur:.55,move:'walk',emo:'anger',H:'hips'},{t:5.25,emo:'surprise',act:'flinch',H:'rest'},{t:6.0,emo:'suspicion',look:'SPK'}],
 PB:[{t:0,emo:'neutral',look:'T'},{t:1.75,emo:'happy',H:'wave'},{t:3.2,H:'rest',emo:'neutral',look:'PA'},{t:3.9,emo:'suspicion'},
     {t:5.15,emo:'anger',H:{m:'point',tg:'PA'},act:'stomp'},{t:6.9,emo:'suspicion',H:'rest',look:'SPK'}],
 B:[{t:0,look:'SPK'},{t:1.9,emo:'surprise'},{t:3.0,emo:'curiosity'}],
 D:[{t:0,emo:'sleep'}], N:[{t:0,look:'SPK'},{t:1.9,emo:'surprise',act:'hop'},{t:3,emo:'neutral'}], C:[{t:0,emo:'sleep'}]};
const SHOTS=[{t:0,shot:'two',on:['PA','T']},{t:1.6,shot:'two',on:['T','PB'],tr:'whip'},{t:2.4,shot:'reaction',on:'T',tr:'cut'},
 {t:3.65,shot:'wide',tr:'ease'},{t:5.1,shot:'reaction',on:'PB',tr:'cut'},{t:6.85,shot:'close',on:'T',tr:'ease'},{t:8.8,shot:'wide',tr:'ease'}];
const SCENE={room:t=>room(t),back:t=>sideProps(t)+copier(t),lights:t=>lights(t),front:t=>front(t),shakes:[[JUMP+.4,6],[5.2,8]],
 overlay:(T,t,o)=>{const p=scr(900,330,t);return word(clamp(p[0],170,910),p[1]-30,'?!',(t-JUMP)/0.9,'#FFE14D',-8,140)}};
