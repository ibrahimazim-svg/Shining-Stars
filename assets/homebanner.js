/* Brand name shortened to "Shining Stars" (the red logo banner on Home was removed). */
(function(){
document.title=document.title.replace('Shining Stars Pre-school','Shining Stars');
const fix=()=>document.querySelectorAll('.brand b').forEach(b=>{if(b.textContent==='Shining Stars Pre-school')b.textContent='Shining Stars'});
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();
})();
