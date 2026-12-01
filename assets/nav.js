/* Back button on every section (staff portal and parent portal). Loaded last. */
(function(){
let hist=[],owner=null;
const back=()=>`<button class="btn s g" data-a="nav-back" style="margin-bottom:12px">${ic('back',16)} Back</button>`;
const _page=page;
page=function(){const id=me&&me.user_id;if(id!==owner){owner=id;hist=[]}const h=_page();return me&&tab!=='home'?back()+h:h};
function goBack(){closeSheet();tab=hist.pop()||'home';if(typeof ui!=='undefined')ui.msg=null;if(typeof pui!=='undefined')pui.msg=null;draw();window.scrollTo(0,0)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
if(a==='nav-back'){e.stopImmediatePropagation();return goBack()}
if(a==='tab'){const to=t.dataset.t;if(to===tab)return;if(to==='home')hist=[];else{hist.push(tab==='home'?'home':tab);if(tab==='home')hist=[];try{history.pushState({nav:1},'')}catch(x){}}}
if(a==='out'||a==='logout')hist=[]},true);
window.addEventListener('popstate',()=>{if(me&&tab!=='home')goBack()});
if(me&&typeof draw==='function'&&tab!=='home')draw();
})();
