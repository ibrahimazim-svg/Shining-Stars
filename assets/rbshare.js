/* Admin: give parents access to a student's report book. Per student (in the report book sheet) and for a whole class or everyone in the semester (Report books tab). Parents get a notification when access is given. Loaded after reportbook.js. */
(function(){
const rowOf=sid=>S.reports.find(r=>r.student_id===sid&&r.term===(ui.rb||{}).term);
/* ---- one student: block in the report book sheet ---- */
function boxHtml(d){const r=S.reports.find(x=>x.id===d.id);
 if(!d.id)return`<div class="mut sm">${ic('lock',16)} Save the report book first. Then you can give the parent access.</div>`;
 const on=r&&r.shared;
 return`<div class="row nw sp"><div class="fl"><b>Parent access</b><div class="xs mut">${on?'The parent can see this report book in the Parent Portal.':'Hidden from the parent until you give access.'}</div></div>${on?badge('Shared','ok'):badge('Hidden','warn')}</div>
 <button type="button" class="btn ${on?'':'p'} blk mt2" data-a="rs-one">${on?'Stop sharing':'Give parent access'}</button>`}
function drawBox(){const b=document.getElementById('rsbox');if(b&&ui.rbd)b.innerHTML=boxHtml(ui.rbd)}
function inject(){try{if(!me||!isAdmin()||!ui.rbd)return;const f=document.querySelector('#ov form[data-s=rb-save]');
 if(f&&!document.getElementById('rsbox')){const d=document.createElement('div');d.id='rsbox';d.className='card';d.style.margin='10px 0';d.innerHTML=boxHtml(ui.rbd);f.insertAdjacentElement('beforebegin',d)}}catch(e){console.error(e)}}
/* ---- Report books tab: badges and bulk buttons ---- */
function decorate(){if(typeof tab==='undefined'||tab!=='reports'||!me||!isAdmin()||!ui.rb)return;
 document.querySelectorAll('#rblist [data-a=rb-open]').forEach(b=>{if(b.querySelector('.rs-b'))return;const r=rowOf(b.dataset.id);if(!r||!r.shared)return;
  const x=document.createElement('span');x.className='badge info rs-b';x.textContent='Shared';const ch=b.querySelector('svg.ic:last-child');b.insertBefore(x,ch||null)});
 const lst=document.getElementById('rblist');
 if(lst&&!document.getElementById('rsbulk')){const n=targets().length;
  const d=document.createElement('div');d.id='rsbulk';d.className='row nw mt2';
  d.innerHTML=`<button type="button" class="btn p fl" data-a="rs-all" ${n?'':'disabled'}>Share all with parents</button><button type="button" class="btn fl" data-a="rs-none" ${n?'':'disabled'}>Stop sharing all</button>`;
  lst.insertAdjacentElement('beforebegin',d)}}
new MutationObserver(()=>{inject();if(typeof tab!=='undefined'&&tab!=='reports'){const b=document.getElementById('rsbulk');if(b)b.remove();return}decorate()}).observe(document.body,{childList:true,subtree:true});
function targets(){const T=(ui.rb||{}).term;return active().filter(s=>!ui.rbc||s.class_name===ui.rbc).map(s=>S.reports.find(r=>r.student_id===s.id&&r.term===T)).filter(Boolean)}
const upd=(ids,v)=>ids.length?must(sb.from('report_books').update({shared:v}).in('id',ids)):Promise.resolve();
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='rs-')return;e.stopImmediatePropagation();
 if(a==='rs-one')return guard(async()=>{const d=ui.rbd,r=S.reports.find(x=>x.id===d.id);if(!r)return toast('Save the report book first',true);const v=!r.shared;
  await upd([r.id],v);await reload('reports');S.audit=null;drawBox();toast(v?'Parent can now see this report book':'Report book hidden from the parent')});
 if(a==='rs-all'||a==='rs-none'){const v=a==='rs-all',l=targets().filter(r=>!!r.shared!==v);
  if(!l.length)return toast(v?'Everyone saved is already shared':'Nothing is shared');
  return ask(v?'Share with parents?':'Stop sharing?',v?`${l.length} saved report book${l.length>1?'s':''} will be visible to the parents${ui.rbc?' of '+ui.rbc:''}. They will get a notification.`:`${l.length} report book${l.length>1?'s':''} will be hidden from the parents.`,v?'Share':'Stop sharing').then(ok=>ok&&guard(async()=>{await upd(l.map(r=>r.id),v);await reload('reports');S.audit=null;redraw();toast(v?'Shared with '+l.length+' parent'+(l.length>1?'s':''):'Hidden')}))}
},true);
})();
