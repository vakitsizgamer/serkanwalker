/* =====================================================================
   PERF v3 — Duygu + kişilik performans katmanı (evrensel, sahneden bağımsız)
   Duygu, seslendirme metnindeki İngilizce etiketlerden gelir (PERF.EMO[satır]).
   Sahnenin verdiği pozu ezmez; üstüne küçük, karaktere özgü ekleme yapar.
   PERF.ON=false → motor tamamen eski davranışa döner.
   ===================================================================== */
const PERF={ON:true,EMO:{},
 /* karakter kişiliği: Pofi sakin, Pıtır enerjik, Bıdık hesaplı/titiz */
 PROF:{P:{sway:.5,swayF:.8,breath:.007,react:1.0},T:{sway:.9,swayF:1.6,breath:.011,react:1.35},B:{sway:.35,swayF:1.1,breath:.005,react:.85}},
 /* duygu → beden: lean=öne(+)/geri(-) eğilme°, sy/sx=duruş, bob=zıplama, shake=titreme, tilt=baş yatırma */
 E:{happy:{lean:2,bob:.025,bobF:6},excited:{lean:3,bob:.045,bobF:9,wide:1},surprised:{lean:-6,sy:1.05,wide:1},shocked:{lean:-7,sy:1.06,wide:1},
  scared:{lean:-5,sy:.94,sx:1.03,wide:1,shake:2},panicked:{lean:-3,shake:2.5,wide:1,bob:.02,bobF:12},angry:{lean:5,sy:.97,brow:-10},
  sad:{lean:3,sy:.95,lid:.35},sighs:{lean:4,sy:.95,lid:.4},confused:{tilt:6,lid:.1},proud:{lean:-3,sy:1.04},confident:{lean:-2,sy:1.03},
  nervous:{shake:1.4,sy:.98,sweat:1},thoughtful:{tilt:4,lid:.25},whispering:{lean:6,sy:.94},shouting:{lean:4,sy:1.05,wide:1,bob:.035,bobF:10},
  dizzy:{tilt:8},determined:{lean:4,brow:-6},mischievous:{tilt:4,lid:.2},worried:{sy:.97,brow:-6,sweat:1},relieved:{lean:-2,sy:1.02,lid:.2},defeated:{lean:4,sy:.94,lid:.4}}};
PERF.line=(k,t)=>{for(const l of L)if(l.who===k&&t>=l.s-.15&&t<l.e+.35)return l;return null};
PERF.apply=(k,t,c)=>{if(!PERF.ON)return c;const P=PERF.PROF[k]||PERF.PROF.P;const sd=k.charCodeAt(0);
 c.sy*=1+Math.sin(t*2.2+sd)*P.breath;c.rot+=Math.sin(t*P.swayF+sd)*P.sway;          /* nefes + kişiye özgü ağırlık aktarımı */
 const l=PERF.line(k,t);if(!l)return c;const em=PERF.E[PERF.EMO[l.lbl]];if(!em)return c;
 const g=ramp(t,l.s-.15,l.s+.15)*(1-ramp(t,l.e+.05,l.e+.35));                      /* satıra yumuşak giriş/çıkış */
 const e=amp(k,t);
 c.rot+=(em.lean||0)*g*P.react+(em.tilt||0)*g*Math.sin(t*1.4+sd);
 if(em.sy)c.sy*=1+(em.sy-1)*g;if(em.sx)c.sx*=1+(em.sx-1)*g;
 if(em.bob)c.sy*=1+em.bob*g*Math.abs(Math.sin(t*em.bobF))*P.react;
 if(em.shake)c.rot+=Math.sin(t*38)*em.shake*g;
 c.sy*=1+.02*e*g;                                                                     /* vurgulu hecede küçük baş sallama */
 if(em.wide&&g>.5)c.wide=true;if(em.lid!==undefined)c.lid=clamp((c.lid||0)+em.lid*g,0,.6);if(em.brow)c.brow=(c.brow||0)+em.brow*g;if(em.sweat&&g>.5)c.sweat=true;
 return c};
/* QA: sessizlikte ağız (VIS'e göre) */
PERF.qa=t=>{const o=[];for(const k of ['P','T','B']){const l=PERF.line(k,t);if(!l&&amp(k,t)>.12)o.push(k+':mouth-in-silence')}return o};
