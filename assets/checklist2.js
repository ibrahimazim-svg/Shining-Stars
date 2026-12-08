/* Checklists per class group (Baby Nursery / Nursery) and per semester (1 / 2). Admin and teachers add and manage goals for the chosen group and semester; tick-off follows the student's own group and the chosen semester. Needs checklist_items.grp and .semester. Loaded after staffphoto.js. */
(function(){
if(typeof vCheck!=='function'||typeof chkSheet!=='function'||typeof S==='undefined')return;
const G=[['baby','Baby Nursery'],['nursery','Nursery']],gname=g=>(G.find(x=>x[0]===g)||G[1])[1];
const grpOf=s=>/^\s*baby/i.test((s&&s.class_name)||'')?'baby':'nursery';
const gi=i=>i.grp||'baby',si=i=>Number(i.semester)||1;
const itemsOf=(g,sem,act)=>(S.items||[]).filter(i=>gi(i)===g&&si(i)===sem&&(!act||i.active));
const doneN=(sid,its)=>its.filter(i=>(S.marks||[]).some(m=>m.student_id===sid&&m.item_id===i.id&&m.done)).length;
function stats(sem){let d=0,t=0;active().forEach(s=>{const its=itemsOf(grpOf(s),sem,true);t+=its.length;d+=doneN(s.id,its)});return{done:d,total:t,pct:t?Math.round(d/t*100):0}}
window.CL={grpOf,gname,itemsOf,stats};
ui.cg=ui.cg||'baby';ui.sem=ui.sem||1;
const seg=(a,cur,opts)=>`<div class="seg">${opts.map(([k,t])=>`<button type="button" data-a="${a}" data-v="${k}" aria-pressed="${String(cur)===String(k)}">${t}</button>`).join('')}</div>`;
const SEM=[[1,'Semester 1'],[2,'Semester 2']];
vCheck=function(){
 const g=ui.cg,sem=ui.sem,its=itemsOf(g,sem,true),q=ui.q.trim().toLowerCase(),all=itemsOf(g,sem,false);
 const l=active().filter(s=>grpOf(s)===g&&(!q||s.name.toLowerCase().includes(q)));
 return head('Checklist','Tap a student to tick off what they have learned')+seg('cl-grp',g,G)+seg('cl-sem',sem,SEM)+
 `<div class="srch">${ic('search',18)}<input data-i="q2" type="search" placeholder="Search students" value="${esc(ui.q)}" aria-label="Search"></div><div class="card pad0" id="list">${chkList(l,its)}</div>`+
 `<h2 class="mt">${esc(gname(g))} · Semester ${sem} list</h2><p class="xs mut">Goals added here are only for ${esc(gname(g))} students in semester ${sem}.</p><form class="row nw" data-s="cl-add"><input name="title" dir="auto" maxlength="80" placeholder="New item, e.g. Counts to 10" required><button class="btn p">${ic('plus',16)} Add</button></form>`+
 `<div class="mt">${all.length?all.map((i,n)=>`<div class="card"><input data-c="item-title" data-id="${i.id}" dir="auto" maxlength="80" value="${esc(i.title)}" aria-label="Item title"><div class="row mt2"><button class="btn s" data-a="cl-up" data-id="${i.id}" ${n===0?'disabled':''} aria-label="Move up">↑</button><button class="btn s" data-a="cl-dn" data-id="${i.id}" ${n===all.length-1?'disabled':''} aria-label="Move down">↓</button><button class="btn s" data-a="item-act" data-id="${i.id}">${i.active?'Hide':'Show'}</button><button class="btn s d" data-a="item-del" data-id="${i.id}">${ic('trash',14)}</button></div></div>`).join(''):`<div class="card">${empty('list','No goals yet','Add the first goal for this list above.')}</div>`}</div>`};
chkSheet=function(id){const s=stu(id);if(!s)return;ui.sid=id;const g=grpOf(s),sem=ui.sem,its=itemsOf(g,sem,true);
 return openSheet(`<div class="ch"><h2 class="wrap">${esc(s.name)}</h2><button class="btn s g" data-a="stu" data-id="${id}">${ic('back',16)} Back</button></div><p class="mut sm">${esc(gname(g))} checklist</p>${seg('cl-sem2',sem,SEM)}<div class="mt">${its.length?its.map(i=>{const d=(S.marks||[]).some(m=>m.student_id===id&&m.item_id===i.id&&m.done);return`<button class="li" style="width:100%;border:1px solid var(--line);border-radius:14px;margin-bottom:8px;background:${d?'var(--ok-s)':'var(--sf)'};cursor:pointer;color:inherit;font:inherit;text-align:start" data-a="mark" data-sid="${id}" data-iid="${i.id}" aria-pressed="${d}"><span class="chip ${d?'ok':''}" style="width:30px;height:30px;border-radius:9px">${d?ic('check',18):''}</span><span class="fl wrap" dir="auto">${esc(i.title)}</span></button>`}).join(''):empty('list','No checklist items','Add goals for '+gname(g)+' semester '+sem+' in Checklist.')}</div>`)};
/* the student sheet's Progress bar counts only this student's own list */
const _ss=stuSheet;stuSheet=function(id){const s=stu(id),keep=S.items;if(s)S.items=itemsOf(grpOf(s),ui.sem,false);try{return _ss(id)}finally{S.items=keep}};
/* report books: keep only this student's own goals in the saved snapshot */
if(window.sb&&sb.from&&!sb.__cl){const f=sb.from.bind(sb);sb.__cl=1;sb.from=function(t){const q=f(t);if(t!=='report_books')return q;
 const fix=r=>{try{if(r&&r.student_id&&r.snapshot&&r.snapshot.items){const s=stu(r.student_id);if(s){const g=grpOf(s),own=(S.items||[]).filter(i=>i.active&&gi(i)===g);r.snapshot=Object.assign({},r.snapshot,{items:own.map(i=>({title:i.title,sem:si(i),done:(S.marks||[]).some(m=>m.student_id===s.id&&m.item_id===i.id&&m.done)}))})}}}catch(e){console.error(e)}return r};
 ['upsert','insert'].forEach(k=>{const o=q[k];if(o)q[k]=function(p,...a){return o.call(q,Array.isArray(p)?p.map(fix):fix(p),...a)}});return q}}
const stop=e=>{e.stopImmediatePropagation();e.preventDefault()};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a^="cl-"]');if(!t)return;const a=t.dataset.a;
 if(a==='cl-grp'){stop(e);ui.cg=t.dataset.v;return redraw()}
 if(a==='cl-sem'){stop(e);ui.sem=+t.dataset.v;return redraw()}
 if(a==='cl-sem2'){stop(e);ui.sem=+t.dataset.v;chkSheet(ui.sid);return redraw()}
 if(a==='cl-up'||a==='cl-dn'){stop(e);const l=itemsOf(ui.cg,ui.sem,false),i=l.findIndex(x=>x.id===t.dataset.id),j=a==='cl-up'?i-1:i+1;if(i<0||j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];
  return guard(async()=>{await Promise.all(l.map((it,k)=>it.position!==k+1?must(sb.from('checklist_items').update({position:k+1}).eq('id',it.id)):null).filter(Boolean));await reload('items');redraw()})}},true);
document.addEventListener('submit',e=>{const f=e.target;if(!f||!f.matches||!f.matches('form[data-s="cl-add"]'))return;stop(e);const t=(new FormData(f).get('title')||'').trim();if(!t)return;
 const l=itemsOf(ui.cg,ui.sem,false),pos=l.reduce((m,x)=>Math.max(m,x.position||0),0)+1;
 guard(async()=>{await must(sb.from('checklist_items').insert({title:t,position:pos,active:true,grp:ui.cg,semester:ui.sem}));await reload('items');redraw()})},true);
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.i!=='q2')return;e.stopImmediatePropagation();ui.q=t.value;const l=document.getElementById('list');if(l){const q=ui.q.trim().toLowerCase();l.innerHTML=chkList(active().filter(s=>grpOf(s)===ui.cg&&(!q||s.name.toLowerCase().includes(q))),itemsOf(ui.cg,ui.sem,true))}},true);
})();
