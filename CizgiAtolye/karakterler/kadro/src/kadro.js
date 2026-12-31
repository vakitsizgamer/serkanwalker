/* RESMÎ KADRO: onaylı karakterlerin güncel hâli. python3 karakterler/kadro/ciz.py -> karakterler/kadro.jpg
   Her saniye bir duygu: aynı 7 karakter, aynı ölçek. Yeni videodaki karakter bu resme benzemiyorsa yanlış dosya yüklenmiştir. */
const EM=['happy','excited','surprise','anger','sad','mischief','fear'];
const CAST={P:{rig:'pofi',amp:'P',x:-560},T:{rig:'pitir',amp:'T',x:-190},B:{rig:'bidik',amp:'B',x:130},PH:{rig:'pofi',amp:'H',x:480},D:{rig:'dog',x:800,look:'CAM'},C:{rig:'cat',x:985},N:{rig:'dino',x:1190}};
const TL={};for(const k in CAST)TL[k]=EM.map((e,i)=>({t:i-.01,emo:e,look:'CAM',H:['rest','up','up','hips','rest','rest','rest'][i]}));
const SHOTS=[{t:0,shot:'wide',x:310,z:.54,tr:'cut'}];
const SCENE={noCap:()=>true,room:()=>`<rect x="-6000" y="-6000" width="14000" height="14000" fill="#CFEFFB"/><path d="M-6000 ${GY-46} H8000 V6000 H-6000Z" fill="#F7E3BF"/><path d="M-6000 ${GY-46} H8000" stroke="#E2C48F" stroke-width="10"/>`};
const USTA={size:34,obj:()=>[0,0,0],holds:[],points:[],noBlink:[[0,8]]};
