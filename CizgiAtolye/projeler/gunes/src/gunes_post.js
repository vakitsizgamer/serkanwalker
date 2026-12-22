/* roketle giderken hafif salınım; hapşırıkta savrulma */
{const b0=bodyCommon;const S0={P:-1,T:1.2,B:-.8,D:1.5,N:-1.4,C:1};bodyCommon=(id,t,o,d)=>{const b=b0(id,t,o,d);if(t>TL2&&t<TL3)b.rot+=(S0[id]||0)*2.2*Math.sin(t*2.6+(S0[id]||0)*2);if(t>SNZ&&t<LAND)b.rot+=(S0[id]||0)*38*(t<HOME?clamp((t-SNZ)/.5):1-clamp((t-HOME)/(LAND-HOME)));return b}}
