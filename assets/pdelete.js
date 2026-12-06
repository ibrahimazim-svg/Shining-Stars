/* Admin only: delete a parent account (the login). The children stay in the school; they just have no parent login until a new one is created. */
(function(){
const btn=(id)=>`<button type="button" class="btn s d" data-a="p-del" data-id="${id}">${ic('trash',14)} Delete account</button>`;
function inject(){if(!isAdmin())return;document.querySelectorAll('#ov .sh').forEach(sh=>{if(sh.querySelector('[data-a=p-del]'))return;
  const r=sh.querySelector('[data-a=p-reset]');
  if(r){const close=sh.querySelector('[data-a=close]');if(close)close.insertAdjacentHTML('beforebegin',`<div class="row mt2">${btn(r.dataset.id).replace('btn s d','btn d blk')}</div>`);return}
  const q=sh.querySelector('[data-a=par-reset]');if(q)q.parentElement.insertAdjacentHTML('beforeend',btn(q.dataset.id))})}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const t=e.target.closest('[data-a=p-del]');if(!t)return;e.stopImmediatePropagation();
  if(!isAdmin())return;const id=t.dataset.id,p=profOf(id),n=(typeof kidsOf==='function'?kidsOf(id):[]).length;
  ask('Delete this parent account?',`${p?p.full_name:'This parent'} will not be able to sign in any more. ${n?n+' child'+(n>1?'ren stay':' stays')+' in the school and can get a new parent login later.':''} This cannot be undone.`,'Delete',true).then(ok=>ok&&guard(async()=>{
    const r=await sb.rpc('delete_parent_account',{p_user:id});if(r.error)throw r.error;
    await Promise.all([reload('profiles'),reload('links'),reload('resets')]);S.audit=null;closeSheet();redraw();draw();toast('Parent account deleted')}))},true);
})();
