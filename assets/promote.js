/* Promote tab (admin and teacher): at the end of the academic year move students up. For every class choose where it goes
   (next class, stay, or leaves school), and untick any student who should stay behind. Students who leave are marked Left
   (they appear in the Leaving tab with a leaving certificate). The last promotion can be undone. Loaded after leaving.js. */
(function(){
const UNDO='ss-promote-undo';
const at=Math.max(0,TABS.admin.findIndex(t=>t[0]==='leaving'))+1;TABS.admin.splice(at,0,['promote','Promote','users']);
const bt=Math.max(0,TABS.teacher.findIndex(t=>t[0]==='leaving'))+1;TABS.teacher.splice(bt,0,['promote','Promote','users']);
ui.pr=null;
const act=()=>S.students.filter(s=>s.status==='active');
const cn=s=>(s.class_name||'').trim();
const known=()=>{const m=new Map();(S.classes||[]).forEach(c=>{const n=String(c.name||'').trim();if(n)m.set(n.toLowerCase(),n)});S.students.forEach(s=>{const n=cn(s);if(n&&!m.has(n.toLowerCase()))m.set(n.toLowerCase(),n)});return [...m.values()].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))};
const srcClasses=()=>{const m=new Map();act().forEach(s=>{const n=cn(s)||'';if(!m.has(n))m.set(n,[]);m.get(n).push(s)});return [...m.entries()].sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true}))};
/* default destination: Baby Nursery X -> Nursery X, Nursery X -> leaves school, anything else stays */
function defDest(n){const all=known(),has=x=>all.find(c=>c.toLowerCase()===x.toLowerCase());
 if(/^baby\s+nursery\b/i.test(n)){const t=has(n.replace(/^baby\s+nursery/i,'Nursery'));return t||''}
 if(/^nursery\b/i.test(n))return '~left';
 return ''}
function init(){const dest={};srcClasses().forEach(([n])=>{dest[n]=defDest(n)});ui.pr={dest,skip:new Set(),why:'Completed Nursery',on:today()}}
const label=d=>d==='~left'?'Leaves school':d===''?'Stays in the same class':d;
function opts(n,d){return `<option value="" ${d===''?'selected':''}>Stay in ${esc(n||'no class')}</option>`+known().filter(c=>c!==n).map(c=>`<option value="${esc(c)}" ${d===c?'selected':''}>Move to ${esc(c)}</option>`).join('')+`<option value="~left" ${d==='~left'?'selected':''}>Leaves school (completed)</option>`}
function plan(){const p={moves:[],left:[],stay:0};srcClasses().forEach(([n,l])=>{const d=ui.pr.dest[n]||'';l.forEach(s=>{if(ui.pr.skip.has(s.id)){p.stay++;return}
  if(d==='~left')p.left.push(s);else if(d&&d.toLowerCase()!==n.toLowerCase())p.moves.push({s,to:d});else p.stay++})});return p}
function readUndo(){try{return JSON.parse(localStorage.getItem(UNDO)||'null')}catch(e){return null}}
function sumHtml(){const p=plan();return `<b>${p.moves.length}</b> move up · <b>${p.left.length}</b> leave school · <b>${p.stay}</b> stay`}
function vPromote(){if(!ui.pr)init();const L=srcClasses(),u=readUndo();
 const card=([n,l])=>{const d=ui.pr.dest[n]||'';
  return `<div class="card"><div class="ch"><b class="wrap" dir="auto" style="font-size:17px">${esc(n||'No class')}</b>${badge(l.length+' student'+(l.length===1?'':'s'),'info')}</div>
  <label class="f"><span>Where does this class go?</span><select data-pm="dest" data-c="${esc(n)}">${opts(n,d)}</select></label>
  <details class="mt2"><summary class="sm" style="cursor:pointer">Choose students <span class="mut" data-pmc="${esc(n)}"></span></summary>
  <div class="mt2">${l.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(s=>`<label class="li" style="cursor:pointer"><input type="checkbox" data-pm="stu" data-id="${s.id}" ${ui.pr.skip.has(s.id)?'':'checked'} style="width:20px;height:20px;flex:none">${av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs">${esc(s.reg_no||'')}</span></div></label>`).join('')}</div></details></div>`};
 return head('Promote students',`${act().length} active students`)+
 `<div class="card flat"><p class="sm">Use this at the end of the academic year. Choose where each class goes. Untick a student to keep them in their class. Students who leave go to the Leaving tab.</p></div>`+
 (L.length?L.map(card).join(''):`<div class="card">${empty('users','No active students','There is nobody to promote.')}</div>`)+
 (L.length?`<div class="card"><h2>${ic('file',18)} Students who leave</h2><div class="row mt2 nw"><label class="f fl"><span>Leave date</span><input type="date" data-pm="on" value="${esc(ui.pr.on)}" max="${today()}"></label></div><label class="f"><span>Reason</span><input data-pm="why" maxlength="200" dir="auto" value="${esc(ui.pr.why)}"></label></div>
 <div class="card"><div class="sm" id="pmsum">${sumHtml()}</div><button class="btn p blk mt2" data-a="pm-go">Promote students</button></div>`:'')+
 (u?`<div class="card"><p class="sm">Last promotion: ${esc(fdate(u.on))} · ${u.rows.length} students changed.</p><button class="btn blk mt2" data-a="pm-undo">Undo last promotion</button></div>`:'')}
function refresh(){const s=document.getElementById('pmsum');if(s)s.innerHTML=sumHtml();
 srcClasses().forEach(([n,l])=>{const e=[...document.querySelectorAll('[data-pmc]')].find(x=>x.dataset.pmc===n);if(e){const k=l.filter(x=>!ui.pr.skip.has(x.id)).length;e.textContent='· '+k+' of '+l.length+' selected'}})}
const _page=page;page=function(){return tab==='promote'?vPromote():_page()};
document.addEventListener('change',e=>{const t=e.target,k=t.dataset&&t.dataset.pm;if(!k||!ui.pr)return;
 if(k==='dest')ui.pr.dest[t.dataset.c]=t.value;
 else if(k==='stu'){if(t.checked)ui.pr.skip.delete(t.dataset.id);else ui.pr.skip.add(t.dataset.id)}
 else if(k==='on')ui.pr.on=t.value;
 refresh()},true);
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.pm==='why'&&ui.pr)ui.pr.why=t.value},true);
/* fill the "x of y selected" labels after each render */
setInterval(()=>{if(tab==='promote'&&ui.pr&&document.querySelector('[data-pmc]')&&!document.querySelector('[data-pmc]').textContent)refresh()},250);
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='pm-')return;e.stopImmediatePropagation();
 if(a==='pm-go')return guard(async()=>{const p=plan(),n=p.moves.length+p.left.length;
  if(!n)return toast('Nothing to change. Choose where the classes go.',true);
  const on=(ui.pr.on||'').trim(),why=(ui.pr.why||'').trim();
  if(p.left.length){if(!on)return toast('Choose the leave date',true);if(on>today())return toast('The leave date cannot be in the future',true)}
  const ok=await ask('Promote students',`${p.moves.length} student${p.moves.length===1?'':'s'} will move to the next class and ${p.left.length} will be marked as left. You can undo this right after.`,'Promote');if(!ok)return;
  const rows=[];p.moves.forEach(({s})=>rows.push({id:s.id,class_name:s.class_name||null,status:'active',left_on:s.left_on||null,left_reason:s.left_reason||null}));
  p.left.forEach(s=>rows.push({id:s.id,class_name:s.class_name||null,status:'active',left_on:s.left_on||null,left_reason:s.left_reason||null}));
  const by=new Map();p.moves.forEach(({s,to})=>{if(!by.has(to))by.set(to,[]);by.get(to).push(s.id)});
  for(const [to,ids] of by){await must(sb.from('students').update({class_name:to}).in('id',ids))}
  if(p.left.length)await must(sb.from('students').update({status:'left',left_on:on,left_reason:why||null}).in('id',p.left.map(s=>s.id)));
  try{localStorage.setItem(UNDO,JSON.stringify({on:today(),rows}))}catch(x){}
  ui.pr=null;await reload('students');redraw();toast(`${p.moves.length} promoted · ${p.left.length} left school`)});
 if(a==='pm-undo')return guard(async()=>{const u=readUndo();if(!u||!u.rows.length)return;
  const ok=await ask('Undo last promotion','Every student changed by the last promotion goes back to the class they had before.','Undo');if(!ok)return;
  for(const r of u.rows){await must(sb.from('students').update({class_name:r.class_name,status:r.status,left_on:r.left_on,left_reason:r.left_reason}).eq('id',r.id))}
  try{localStorage.removeItem(UNDO)}catch(x){}
  ui.pr=null;await reload('students');redraw();toast('Promotion undone')})},true);
})();
