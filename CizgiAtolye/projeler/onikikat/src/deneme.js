const YATAY=1;
const CAST={PA:{rig:'pofi',x:330,scale:.9,amp:'P'},PH:{rig:'pofi',x:-20,scale:1,amp:'H'},T:{rig:'pitir',x:700,scale:1,amp:'T'},D:{rig:'dog',x:930},N:{rig:'dino',x:1500,hidden:t=>true},C:{rig:'cat',x:1120}};
const TL={PA:[{t:0,emo:'fear',look:[540,760],H:'up'}],PH:[{t:0,emo:'fear',look:[540,860],H:'head'}],T:[{t:0,emo:'shock',look:[520,880],H:'cup'}],D:[{t:0,emo:'fear',look:[540,900]}],C:[{t:0,emo:'sleep'}],N:[]};
const SHOTS=[{t:0,shot:'two',on:['PA'],fix:{x:540,z:.86,gs:1750}}];
const USTA={size:30,obj:()=>[0,0,0],noBlink:[],holds:[],points:[]};
const SCENE={room:t=>BN.lobi(t,{cat:.9,vur:1}),fx:t=>'',front:t=>'',screen:()=>'',overlay:(T,t)=>BN.sayac(t,1,714-t),noCap:()=>false,shakes:[]};
