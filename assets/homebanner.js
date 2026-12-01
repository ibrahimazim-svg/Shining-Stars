/* Home page banner with the Shining Stars logo (vector, sharp at any size); brand name shortened to "Shining Stars". */
(function(){
const st=document.createElement('style');
st.textContent='.ssb{background:#BB2B20;border-radius:18px;padding:22px 16px;margin-bottom:14px;display:flex;justify-content:center;align-items:center;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ssb img{display:block;width:min(300px,78%);height:auto;max-height:340px;object-fit:contain}';
document.head.appendChild(st);
const _h=vHome;
vHome=function(){return '<div class="ssb"><img src="assets/sslogo.svg" alt="Shining Stars Pre-school"></div>'+_h()};
document.title=document.title.replace('Shining Stars Pre-school','Shining Stars');
const fix=()=>document.querySelectorAll('.brand b').forEach(b=>{if(b.textContent==='Shining Stars Pre-school')b.textContent='Shining Stars'});
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();
})();
