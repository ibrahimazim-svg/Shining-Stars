/* Promote tab (admin and teacher): at the end of the academic year.
   Step 1: select the students (filter by class, select all shown). Step 2: choose the class they go to, or "Leaves school".
   Baby Nursery students can be selected by age (3-year-olds go to Nursery, 2-year-olds stay); the admin picks the exact class (Nursery A, Nursery B, Baby Nursery A or Baby Nursery B).
   Students who leave are marked Left (they appear in the Leaving tab with a leaving certificate). The last promotion can be undone. Loaded after leaving.js. */
(function(){
const UNDO='ss-promote-undo';
const at=Math.max(0,TABS.admin.findIndex(t=>t[0]==='leaving'))+1;TABS.admin.splice(at,0,['promote','Promote','users']);
const bt=Math.max(0,TABS.teacher.findIndex(t=>t[0]==='leaving'))+1;TABS.teacher.splice(bt,0,['promote','Promote','users']);
ui.pr=null;
const act=()=>S.students.filter(s=>s.status==='active');
const cn=s=>(s.class_name||'').trim();
const known=()=>{const m=new Map();(S.classes||[]).forEach(c=>{const n=String(c.name||'').trim();if(n)m.set(n.toLowerCase(),n)});S.students.forEach(s=>{const n=cn(s);if(n&&!m.has(n.toLowerCase()))m.set(n.toLowerCase(),n)});return [...m.values()].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))};
const activeClasses=()=>[...new Set(act().map(cn))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
const babyList=k=>act().filter(s=>isBaby(s)&&(k===3?ageIn(s)!=null&&ageIn(s)>=3:k===2?ageIn(s)!=null&&ageIn(s)<=2:ageIn(s)==null));
const babyCount=k=>babyList(k).length;
function init(){ui.pr={sel:new Set(),dest:'',cls:'',why:'Completed Nursery',on:today()}}
const shown=()=>act().filter(s=>!ui.pr.cls||(ui.pr.cls==='~none'?!cn(s):cn(s)===ui.pr.cls)).sort((a,b)=>cn(a).localeCompare(cn(b),undefined,{numeric:true})||String(a.name).localeCompare(String(b.name)));
/* students who will really change */
const picked=()=>act().filter(s=>ui.pr.sel.has(s.id)&&ui.pr.dest&&(ui.pr.dest==='~left'||ui.pr.dest.toLowerCase()!==cn(s).toLowerCase()));
function readUndo(){try{return JSON.parse(localStorage.getItem(UNDO)||'null')}catch(e){return null}}
const chips=()=>{const b=(v,l)=>`<button type="button" class="btn s ${ui.pr.cls===v?'p':''}" data-a="pm-cls" data-v="${esc(v)}">${esc(l)}</button>`;
 return b('','All')+activeClasses().map(c=>b(c||'~none',c||'No class')).join('')};
const list=()=>{const l=shown();return l.length?l.map(s=>`<label class="li" style="cursor:pointer"><input type="checkbox" data-pm="stu" data-id="${s.id}" ${ui.pr.sel.has(s.id)?'checked':''} style="width:20px;height:20px;flex:none">${av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs">${esc(cn(s)||'No class')}${s.reg_no?' · '+esc(s.reg_no):''} · ${esc(ageTag(s))}</span></div></label>`).join(''):empty('users','No students here')};
const destOpts=()=>`<option value="" ${ui.pr.dest===''?'selected':''}>Choose a class…</option>`+known().map(c=>`<option value="${esc(c)}" ${ui.pr.dest===c?'selected':''}>Move to ${esc(c)}</option>`).join('')+`<option value="~left" ${ui.pr.dest==='~left'?'selected':''}>Leaves school (completed)</option>`;
/* Age rule for the new year: a child who is 3 years old in the year that is ending (born that year minus 3, or earlier) goes up from Baby Nursery to Nursery. Children who are 2 (and not yet 3) stay in Baby Nursery. */
const refYear=()=>((window.SSY&&SSY.year)||new Date().getFullYear())-1;
const ageIn=s=>{const y=Number(String(s.dob||'').slice(0,4));return y?refYear()-y:null};
const isBaby=s=>/baby/i.test(cn(s));
const ageTag=s=>{const a=ageIn(s);return a==null?'no date of birth':(a<=0?'under 1':a+' year'+(a===1?'':'s'))+' in '+refYear()};
const lastYear=()=>{const y=(window.SSY&&SSY.years||[]).filter(Number.isFinite);return y.length?Math.max(...y):null};
function yearCards(){const last=lastYear();if(!window.SSY||!last)return '';let h='';
 if(SSY.year<last)h+=`<div class="card" style="border-color:var(--warn,#c80)"><b>You are looking at ${SSY.year}.</b><p class="sm mt2">Promote in ${last} so that ${SSY.year} stays exactly as it was.</p><button class="btn p blk mt2" data-a="pm-yr" data-v="${last}">Go to ${last}</button></div>`;
 else if(isAdmin()&&SSY.years.length>1)h+=`<div class="card"><h2>${ic('users',18)} Bring all students into ${SSY.year}</h2><p class="sm mt2">Adds the students from ${SSY.year-1} who are not in ${SSY.year} yet, fills missing details, and gives them the same parent logins.</p><button class="btn blk mt2" data-a="pm-sync">Bring all students into ${SSY.year}</button></div>`;
 return h}
function vPromote(){if(!ui.pr)init();const u=readUndo(),a=act();
 return head('Promote students',`${a.length} active students`+(SSY&&SSY.year?' · School year '+SSY.year:''))+yearCards()+
 `<div class="card flat"><p class="sm">Use this at the end of the academic year. First select the students, then choose the class they go to.</p></div>`+
 (a.length?`<div class="card"><h2>${ic('users',18)} 1. Select students</h2>
 <div class="row mt2" id="pmchips" style="flex-wrap:wrap;gap:6px">${chips()}</div>
 <div class="card flat mt2"><p class="sm"><b>Baby Nursery by age (in ${refYear()}):</b> children who are 3 years old go up to Nursery. Children who are 2 and not yet 3 stay in Baby Nursery.</p><div class="row mt2" style="flex-wrap:wrap;gap:6px"><button type="button" class="btn s" data-a="pm-age3">Select 3-year-olds (${babyCount(3)})</button><button type="button" class="btn s" data-a="pm-age2">Select 2-year-olds (${babyCount(2)})</button></div><p class="xs mut mt2" id="pmnodob">${babyCount(0)?babyCount(0)+' Baby Nursery student'+(babyCount(0)===1?' has':'s have')+' no date of birth. Choose them by hand.':''}</p></div>
 <div class="row mt2"><button type="button" class="btn s" data-a="pm-all">Select all shown</button><button type="button" class="btn s" data-a="pm-clr">Clear</button><span class="sm mut" id="pmcnt" style="margin-inline-start:auto"></span></div>
 <div class="mt2" id="pmlist" style="max-height:52vh;overflow:auto">${list()}</div></div>
 <div class="card"><h2>${ic('file',18)} 2. Choose the class</h2>
 <label class="f"><span>Where do the selected students go?</span><select data-pm="dest">${destOpts()}</select></label>
 <div id="pmleave" hidden><label class="f"><span>Leave date</span><input type="date" data-pm="on" value="${esc(ui.pr.on)}" max="${today()}"></label><label class="f"><span>Reason</span><input data-pm="why" maxlength="200" dir="auto" value="${esc(ui.pr.why)}"></label></div>
 <button class="btn p blk mt2" data-a="pm-go" id="pmgo">Promote</button></div>`:`<div class="card">${empty('users','No active students','There is nobody to promote.')}</div>`)+
 (u?`<div class="card"><p class="sm">Last promotion: ${esc(fdate(u.on))} · ${u.rows.length} students changed.</p><button class="btn blk mt2" data-a="pm-undo">Undo last promotion</button></div>`:'')}
function refresh(){const n=act().filter(s=>ui.pr.sel.has(s.id)).length,c=document.getElementById('pmcnt');if(c)c.textContent=n+' selected';
 const lv=document.getElementById('pmleave');if(lv)lv.hidden=ui.pr.dest!=='~left';
 const g=document.getElementById('pmgo');if(g){const k=picked().length;g.textContent=k?(ui.pr.dest==='~left'?`Mark ${k} as left school`:`Move ${k} student${k===1?'':'s'}`):'Promote';g.disabled=!k}}
const _page=page;page=function(){return tab==='promote'?vPromote():_page()};
new MutationObserver(()=>{const c=document.getElementById('pmcnt');if(tab==='promote'&&ui.pr&&c&&!c.textContent)refresh()}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset&&t.dataset.pm;if(!k||!ui.pr)return;
 if(k==='stu'){if(t.checked)ui.pr.sel.add(t.dataset.id);else ui.pr.sel.delete(t.dataset.id)}
 else if(k==='dest')ui.pr.dest=t.value;
 else if(k==='on')ui.pr.on=t.value;
 refresh()},true);
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.pm==='why'&&ui.pr)ui.pr.why=t.value},true);
function redrawList(){const l=document.getElementById('pmlist'),c=document.getElementById('pmchips');if(l)l.innerHTML=list();if(c)c.innerHTML=chips();refresh()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='pm-')return;e.stopImmediatePropagation();
 if(a==='pm-yr'){const sel=document.querySelector('select[data-i=ssyr]');if(sel){sel.value=t.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}))}return}
 if(a==='pm-sync')return guard(async()=>{const y=SSY.year,ok=await ask('Bring all students into '+y,'Students from '+(y-1)+' who are not in '+y+' yet will be added, with the same parent logins. Nothing in '+(y-1)+' changes.','Bring them in');if(!ok)return;
  const r=await sb.rpc('sync_school_year',{p_year:y});if(r.error)throw r.error;const d=r.data||{};
  await Promise.all([reload('students'),reload('links')]);ui.pr=null;redraw();toast(`${d.added||0} added · ${d.linked||0} parent logins linked · ${d.filled||0} filled in`)});
 if(a==='pm-cls'){ui.pr.cls=t.dataset.v;return redrawList()}
 if(a==='pm-age3'||a==='pm-age2'){const l=babyList(a==='pm-age3'?3:2);if(!l.length)return toast('No Baby Nursery students in this group',true);ui.pr.sel.clear();l.forEach(x=>ui.pr.sel.add(x.id));ui.pr.cls='';ui.pr.dest='';redraw();toast(l.length+' selected. Now choose the class below.');return}
 if(a==='pm-all'){shown().forEach(s=>ui.pr.sel.add(s.id));return redrawList()}
 if(a==='pm-clr'){ui.pr.sel.clear();return redrawList()}
 if(a==='pm-go')return guard(async()=>{const l=picked(),d=ui.pr.dest;
  if(!l.length)return toast('Select the students and choose a class first',true);
  const left=d==='~left',on=(ui.pr.on||'').trim(),why=(ui.pr.why||'').trim();
  if(left){if(!on)return toast('Choose the leave date',true);if(on>today())return toast('The leave date cannot be in the future',true)}
  const ok=await ask('Promote students',left?`${l.length} student${l.length===1?'':'s'} will be marked as left school. You can undo this right after.`:`${l.length} student${l.length===1?'':'s'} will move to ${d}. You can undo this right after.`,'Promote');if(!ok)return;
  const rows=l.map(s=>({id:s.id,class_name:s.class_name||null,status:'active',left_on:s.left_on||null,left_reason:s.left_reason||null}));
  const ids=l.map(s=>s.id);
  if(left)await must(sb.from('students').update({status:'left',left_on:on,left_reason:why||null}).in('id',ids));
  else await must(sb.from('students').update({class_name:d}).in('id',ids));
  try{localStorage.setItem(UNDO,JSON.stringify({on:today(),rows}))}catch(x){}
  ui.pr=null;await reload('students');redraw();toast(left?`${l.length} marked as left school`:`${l.length} moved to ${d}`)});
 if(a==='pm-undo')return guard(async()=>{const u=readUndo();if(!u||!u.rows.length)return;
  const ok=await ask('Undo last promotion','Every student changed by the last promotion goes back to the class they had before.','Undo');if(!ok)return;
  for(const r of u.rows){await must(sb.from('students').update({class_name:r.class_name,status:r.status,left_on:r.left_on,left_reason:r.left_reason}).eq('id',r.id))}
  try{localStorage.removeItem(UNDO)}catch(x){}
  ui.pr=null;await reload('students');redraw();toast('Promotion undone')})},true);
})();
