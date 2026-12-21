const MODE='profil',CX=965,CZ=1.95,SUN=[965,1330];
const CAST={P:{rig:'pofi',amp:'P',x:965}};
/* beyaz çıkartma konturu + yumuşak gölge */
window.finish=()=>{const st=document.getElementById('stage');st.insertAdjacentHTML('afterbegin',`<defs><filter id="stk" filterUnits="userSpaceOnUse" x="0" y="800" width="1080" height="1120"><feMorphology in="SourceAlpha" operator="dilate" radius="11" result="d"/><feGaussianBlur in="d" stdDeviation="2" result="e"/><feComponentTransfer in="e" result="d2"><feFuncA type="linear" slope="6" intercept="-2.5"/></feComponentTransfer><feFlood flood-color="#FFFFFF"/><feComposite in2="d2" operator="in" result="w"/><feDropShadow in="w" dx="0" dy="12" stdDeviation="12" flood-color="#7A2E00" flood-opacity=".5" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`);
 document.getElementById('stageChars').setAttribute('filter','url(#stk)')};
