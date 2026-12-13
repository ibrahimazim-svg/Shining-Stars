/* Staff portal: Students manager (admin), class teachers, "My class" for teachers, class list download (CSV + printable PDF with logo header/footer).
   Loaded after lessonplan.js. */
(function(){
const BTN='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';
const low=v=>String(v||'').trim().toLowerCase();
const teachers=()=>S.profiles.filter(p=>p.role==='teacher'&&p.active);
/* From 2027 each class has ONE class teacher (chosen by the admin) */
const one=()=>!!(window.SSY&&SSY.year>=2027);
const mine=()=>S.classes.filter(c=>me&&(c.teacher_id===me.user_id||(!one()&&c.teacher2_id===me.user_id)));
const canList=n=>isAdmin()||(n!==''&&mine().some(c=>low(c.name)===low(n)));
const clsNames=()=>{const m=new Map();S.classes.forEach(c=>m.set(low(c.name),c.name.trim()));S.students.forEach(s=>{const n=(s.class_name||'').trim();if(n&&!m.has(low(n)))m.set(low(n),n)});return[...m.values()].sort((a,b)=>a.localeCompare(b))};
const tlabel=c=>(one()?[c.teacher_id]:[c.teacher_id,c.teacher2_id]).filter(Boolean).map(id=>{const p=profOf(id);return p&&(p.full_name||p.email)||''}).filter(Boolean).join(' and ')||String(c.teachers_label||'').replace(/ & /g,' and ');
const teacherOf=n=>{const c=S.classes.find(c=>low(c.name)===low(n));if(!c||!(c.teacher_id||c.teacher2_id))return null;const p=profOf(c.teacher_id||c.teacher2_id)||{};return Object.assign({},p,{full_name:tlabel(c)||p.full_name})};
const parentName=s=>{const o=typeof ownerOf==='function'?ownerOf(s.id):null;return(o&&o.full_name)||s.mother_name||s.father_name||''};
const phones=s=>[...new Set([s.mother_phone,s.father_phone].map(v=>String(v||'').trim()).filter(Boolean))].join(' / ');
const idOf=s=>s.id_card||s.reg_no||'';
const inCls=(s,n)=>n==='~none'?!(s.class_name||'').trim():low(s.class_name)===low(n);
const listFor=n=>S.students.filter(s=>s.status==='active'&&(!n||inCls(s,n))).sort((a,b)=>(n?0:low(a.class_name).localeCompare(low(b.class_name)))||a.name.localeCompare(b.name));
const HEAD=['No.','Student name','Class','Parent name','Phone number','Date of birth','ID card number'];
const rowsFor=n=>listFor(n).map((s,i)=>[i+1,s.name,s.class_name||'',parentName(s),phones(s),s.dob?fdate(s.dob):'',idOf(s)]);
const lbl=n=>!n?'All classes':n==='~none'?'No class':n;
const fname=n=>'class-list-'+(lbl(n).replace(/[^\wހ-޿]+/g,'-').toLowerCase())+'-'+today()+'.csv';

/* tabs */
const ct=TABS.teacher.find(t=>t[0]==='classes');if(ct)ct[1]='My class';
const st0=document.createElement('style');st0.textContent=`
.cl{font:11px/1.35 var(--ff);color:#111}.cl table{width:100%;border-collapse:collapse}.cl th,.cl td{border:1px solid #bbb;padding:4px 6px;text-align:start;vertical-align:top}.cl th{background:#f1f1f1}
.cl .hd td,.cl .ft td{border:0;padding:0}.cl .in{display:flex;align-items:center}.cl .hd .in{gap:12px;border-bottom:2px solid #222;padding:0 0 8px;margin-bottom:8px}
.cl .in img{width:54px;height:54px;object-fit:contain}.cl .in b{display:block;font-size:16px}.cl .in span{font-size:12px;color:#444}.cl .in .r{margin-inline-start:auto;text-align:end;font-size:11px}
.cl .ft .in{border-top:1px solid #888;border-bottom:0;padding:8px 0 0;margin:8px 0 0;font-size:10px;color:#444;gap:8px}.cl .ft img{width:24px;height:24px}`;
document.head.appendChild(st0);

/* ---------- downloads ---------- */
function dlCsv(n){const r=rowsFor(n);if(!r.length)return toast('No students in this class',true);download(fname(n),csv([HEAD].concat(r)));toast('Class list downloaded')}
function dlPdf(n){const r=rowsFor(n);if(!r.length)return toast('No students in this class',true);
  const t=teacherOf(n),d=new Date().toLocaleDateString('en',{day:'numeric',month:'long',year:'numeric'});
  const html=`<div class="cl"><table><thead><tr class="hd"><td colspan="7"><div class="in"><img src="assets/logo.jpg" alt=""><div><b>Shining Stars Pre-school</b><span>Class list · ${esc(lbl(n))}${t?' · Class teacher: '+esc(t.full_name):''}</span></div><div class="r">${esc(d)}<br>${r.length} student${r.length===1?'':'s'}</div></div></td></tr><tr>${HEAD.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${r.map(x=>`<tr>${x.map(c=>`<td dir="auto">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
  <tfoot><tr class="ft"><td colspan="7"><div class="in"><img src="assets/logo.jpg" alt=""><span>Shining Stars Pre-school · Class list · ${esc(lbl(n))}</span><span class="r">Printed ${esc(d)}</span></div></td></tr></tfoot></table></div>`;
  const o=$('pb');if(o)o.remove();const x=document.createElement('div');x.id='pb';x.innerHTML=html;document.body.appendChild(x);
  Promise.all([...x.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0)).then(()=>setTimeout(()=>window.print(),80))}
const dlBtns=n=>`<div class="row mt2"><button class="btn s" data-a="cl-csv" data-v="${esc(n)}">${ic('download',14)} Download list (CSV)</button><button class="btn s" data-a="cl-pdf" data-v="${esc(n)}">${ic('file',14)} Print / PDF</button></div>`;

/* ---------- students manager ---------- */
const _filtered=filtered;
filtered=function(){const l=_filtered(),c=ui.scls||'';return c?l.filter(s=>inCls(s,c)):l};
stuList=function(){const l=filtered(),ad=isAdmin();
  return l.length?l.map(s=>{const p=parentName(s),ph=phones(s),noLogin=ad&&s.status==='active'&&!parentOf(s.id);
    return`<button class="li" style="${BTN}" data-a="stu" data-id="${s.id}">${av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs ell" style="display:block" dir="auto">${esc([s.class_name||'No class',ageOf(s.dob)].filter(Boolean).join(' · '))}</span><span class="mut xs ell" style="display:block" dir="auto">${esc([p,ph].filter(Boolean).join(' · ')||'No parent details')}</span></div><div style="text-align:end">${s.status!=='active'?badge('Left','bad'):noLogin?badge('No parent login','warn'):''}<div class="xs mut">${esc(idOf(s))}</div></div>${ic('chev',18)}</button>`}).join(''):empty('users',S.students.length?'No matches':'No students yet',S.students.length?'Try another search or class.':'Add a student or use Import.')};
vStudents=function(){const a=active(),left=S.students.filter(s=>s.status!=='active'),ad=isAdmin(),nl=ad?a.filter(s=>!linkOf(s.id)).length:0,names=clsNames(),c=ui.scls||'';
  return head('Students',`${a.length} active · ${S.students.length} total`,`<button class="btn p" data-a="stu-new">${ic('plus',16)} Add student</button>`)+
  `<div class="grid">${kpi('users','Active students',a.length,'info')}${kpi('list','Classes',names.length,'info')}${kpi('inbox','Left school',left.length,'')}${ad?kpi('key','Without parent login',nl,nl?'warn':'ok'):''}</div>
  <div class="srch">${ic('search',18)}<input data-i="q" type="search" placeholder="Search name, ID card, class, parent, phone…" value="${esc(ui.q)}" aria-label="Search students"></div>
  <div class="row mt2"><label class="f fl" style="margin:0"><span>Class</span><select data-i="scls"><option value="">All classes</option>${names.map(n=>`<option value="${esc(n)}" ${n===c?'selected':''}>${esc(n)}</option>`).join('')}</select></label></div>
  <div class="seg mt2" role="group">${[['active','Active'],['left','Left'],['all','All']].map(([k,l])=>`<button data-a="st" data-v="${k}" aria-pressed="${ui.st===k}">${l}</button>`).join('')}</div>
  <div class="card pad0 mt2" id="list">${stuList()}</div>
  <div class="row mt2"><button class="btn fl" data-a="exp-stu">${ic('download',16)} Export students</button>${ad||mine().length?`<button class="btn fl" data-a="cl-csv" data-v="${esc(ad?c:'')}">${ic('download',16)} Class list</button>`:''}</div>`};

/* ---------- classes page: teachers ---------- */
function teacherCard(){
  const ts=teachers();
  return`<div class="card"><div class="ch"><h2>${ic('shield',18)} Class teachers</h2></div><p class="sm mut mt2">${one()?'Choose the class teacher for each class in '+SSY.year+'. Each class has one class teacher. The teacher sees that class in the portal and the name appears as Class teacher in the report book.':'Choose up to two teachers for each class. Both teachers see that class in their portal, and both names appear as Class teacher in the report book.'}</p>
  ${S.classes.length?S.classes.map(c=>`<div class="li" style="align-items:center;gap:10px"><div class="fl"><b class="wrap" dir="auto">${esc(c.name)}</b><div class="xs mut">${listFor(c.name).length} student${listFor(c.name).length===1?'':'s'}</div></div><div style="display:flex;flex-direction:column;gap:6px;max-width:55%;flex:1"><select data-i="cls-teacher" data-id="${c.id}" aria-label="Class teacher for ${esc(c.name)}"><option value="">${one()?'Choose class teacher':'No teacher'}</option>${ts.map(p=>`<option value="${p.user_id}" ${c.teacher_id===p.user_id?'selected':''}>${esc(p.full_name||p.email)}</option>`).join('')}</select>${one()?'':`<select data-i="cls-teacher2" data-id="${c.id}" aria-label="Second class teacher for ${esc(c.name)}"><option value="">No second teacher</option>${ts.map(p=>`<option value="${p.user_id}" ${c.teacher2_id===p.user_id?'selected':''}>${esc(p.full_name||p.email)}</option>`).join('')}</select>`}</div></div>`).join(''):`<p class="sm mut mt2">Create a class first.</p>`}
  ${ts.length?'':`<p class="sm mt2" style="color:var(--warn)">No active teachers yet. Add one in Teachers.</p>`}</div>
  <div class="card"><div class="ch"><h2>${ic('download',18)} Class list</h2></div><p class="sm mut mt2">Student name, class, parent name, phone number, date of birth and ID card number.</p>
  <label class="f mt2" style="margin-bottom:0"><span>Class</span><select data-i="cl-pick"><option value="">All classes</option>${clsNames().map(n=>`<option value="${esc(n)}" ${n===(ui.clpick||'')?'selected':''}>${esc(n)}</option>`).join('')}</select></label>${dlBtns(ui.clpick||'')}</div>`}
function myClassPage(){
  const m=mine();
  return head('My class',m.length?m.map(c=>c.name).join(', '):'Not assigned yet')+
  (m.length?m.map(c=>{const l=listFor(c.name);return`<div class="card"><div class="ch"><b class="wrap" dir="auto" style="font-size:17px">${esc(c.name)}</b>${badge(l.length+' student'+(l.length===1?'':'s'),'info')}</div><p class="sm mut mt2">You are the class teacher.</p><div class="row mt2"><button class="btn s p" data-a="cls-open" data-v="${esc(c.name)}">Open class</button></div>${dlBtns(c.name)}</div>`}).join(''):`<div class="card">${empty('users','No class assigned yet','The school office will assign your class. It will then appear here.')}</div>`)}

const _page=page;
page=function(){
  if(tab==='classes'){
    if(!isAdmin()&&ui.cview==null)return myClassPage();
    const h=_page();
    if(ui.cview==null)return h+teacherCard();
    const n=ui.cview;if(canList(n==='~none'?'':n)&&n!=='~none'||isAdmin()){const t=teacherOf(n);return h+`<div class="card"><div class="ch"><h2>${ic('download',18)} Class list</h2>${t?badge('Teacher: '+(t.full_name||t.email),'info'):''}</div>${dlBtns(n)}</div>`}
    return h}
  return _page()};
const _vh=vHome;
vHome=function(){const h=_vh();if(isAdmin()||!mine().length)return h;
  const card=`<div class="card"><div class="ch"><h2>${ic('users',18)} My class</h2></div>${mine().map(c=>`<div class="li"><div class="fl"><b class="wrap" dir="auto">${esc(c.name)}</b><div class="xs mut">${listFor(c.name).length} students</div></div><button class="btn s p" data-a="cls-open" data-v="${esc(c.name)}">Open</button></div>`).join('')}</div>`;
  const i=h.indexOf('<div class="grid">');return i<0?h+card:h.slice(0,i)+card+h.slice(i)};

/* ---------- events ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
  if(a==='cl-csv'||a==='cl-pdf'){e.stopImmediatePropagation();const n=t.dataset.v||'';if(!canList(n))return toast('Only the class teacher or admin can download this list',true);return a==='cl-csv'?dlCsv(n):dlPdf(n)}
  if(a==='cls-open'&&!isAdmin()){if(!mine().some(c=>low(c.name)===low(t.dataset.v||''))){e.stopImmediatePropagation();toast('This is not your class',true)}}
},true);
document.addEventListener('change',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(!i)return;
  if(i==='scls'){e.stopImmediatePropagation();ui.scls=t.value;const l=$('list');if(l)l.innerHTML=stuList();return}
  if(i==='cl-pick'){e.stopImmediatePropagation();ui.clpick=t.value;return draw()}
  if(i==='cls-teacher'){e.stopImmediatePropagation();const c=S.classes.find(x=>x.id===t.dataset.id);if(!c)return;
    if(!one()&&t.value&&t.value===c.teacher2_id){toast('This teacher is already the second teacher',true);t.value=c.teacher_id||'';return}
    return guard(async()=>{const up=one()?{teacher_id:t.value||null,teacher2_id:null}:{teacher_id:t.value||null};await must(sb.from('classes').update(up).eq('id',c.id));c.teacher_id=t.value||null;if(one())c.teacher2_id=null;c.teachers_label=tlabel(c);toast(t.value?'Class teacher saved':'Class teacher removed')})}
  if(i==='cls-teacher2'){e.stopImmediatePropagation();const c=S.classes.find(x=>x.id===t.dataset.id);if(!c)return;
    if(t.value&&t.value===c.teacher_id){toast('Choose a different teacher for the second place',true);t.value=c.teacher2_id||'';return}
    return guard(async()=>{await must(sb.from('classes').update({teacher2_id:t.value||null}).eq('id',c.id));c.teacher2_id=t.value||null;c.teachers_label=tlabel(c);toast(t.value?'Second teacher saved':'Second teacher removed')})}
},true);
if(me&&typeof draw==='function'&&(tab==='students'||tab==='classes'))draw();
})();
