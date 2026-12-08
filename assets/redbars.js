/* All portal bars (parent, admin, teacher): red icon chips and red progress bars. Loaded last. */
(function(){
const parent=typeof P!=='undefined'&&typeof S==='undefined';
const sel=a=>(parent?['#pg button.card[data-a="tab"]']:['.ah .ab','.th .ab']).map(x=>x+a).join(',');
const st=document.createElement('style');
st.textContent=`${sel(' .chip')}{background:rgba(214,25,31,.12)!important;color:#d6191f!important}
${sel(' .bar2')},.bar2{background:rgba(214,25,31,.14)!important}
${sel(' .bar2 i')},.bar2 i{background:linear-gradient(90deg,#e8575c,#d6191f)!important}`;
document.head.appendChild(st);
})();
