/* yerçekimsizlik: gövde yavaşça yan yatar */
{const b0=bodyCommon;const S0={P:-15,T:13,D:-26,N:20,C:0};bodyCommon=(id,t,o,d)=>{const b=b0(id,t,o,d);const u=easeIO(clamp((t-G0)/1.2))*(1-clamp((t-G1)/.3));if(u>0)b.rot+=u*(S0[id]||0)*Math.sin((t-G0)*1.35+.3)*(id==='T'&&t>8.4?1-.85*easeIO(clamp((t-8.4)/.5)):1);return b}}
