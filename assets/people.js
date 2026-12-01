/* People management for admins: Teachers and Parents sections, dashboard, registrations, ID card login, announcements, auto-sync. Loaded last in the staff portal. */
(function(){
TABS.admin.splice(2,0,['teachers','Teachers','shield'],['parents','Parents','users']);
ui.pq='';ui.pf='all';
const pending=()=>S.students.filter(s=>s.status==='pending');
const parents=()=>S.profiles.filter(p=>p.role==='parent');
const kidsOf=uid=>S.links.filter(l=>l.parent_user===uid).map(l=>stu(l.student_id)).filter(Boolean);
const ownerOf=sid=>{const l=S.links.find(x=>x.student_id===sid);return l?profOf(l.parent_user):null};
const needs=p=>p.must_change_password||S.resets.some(r=>r.parent_user===p.user_id&&r.status==='pending');
const _bf=badgeFor;badgeFor=k=>k==='parents'?pending().length:_bf(k);
const stB=s=>s.status==='active'?badge('Enrolled','ok'):s.status==='pending'?badge('Pending approval','warn'):s.status==='rejected'?badge('Declined','bad'):badge('Left','');
const btnLi='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';
const salState=(uid,m)=>{const s=SAL.salOf(uid,m);return s?(s.paid_on?'Salary paid':'Salary unpaid'):'No salary set'};
function nextReg(){let best=null;S.students.forEach(s=>{const m=/^(.*?)(\d+)$/.exec(s.reg_no||'');if(m&&(!best||Number(m[2])>=best.n))best={p:m[1],n:Number(m[2]),w:m[2].length}});return best?best.p+String(best.n+1).padStart(best.w,'0'):''}

/* ---------- teachers ---------- */
function vTeachers(){const ts=S.profiles.filter(p=>p.role==='teacher'),act=ts.filter(p=>p.active),d=TA.mvDay(),m=d.slice(0,7),st=act.map(t=>TA.dayState(t.user_id,d)),c=(...k)=>st.filter(s=>k.includes(s.k)).length;
return head('Teachers',act.length+' active'+(ts.length>act.length?' · '+(ts.length-act.length)+' disabled':''),`<button class="btn p" data-a="t-add">${ic('plus',16)} Add teacher</button>`)+
(ui.msg&&ui.msg.tcred?`<div class="msg ok">Teacher account ready. Share these details: <div class="mt2" style="font-family:ui-monospace,monospace;user-select:all">${esc(ui.msg.tcred)}</div></div>`:'')+
`<div class="grid">${kpi('users','Active teachers',act.length,'info')}${kpi('check','Signed in today',c('present','late'),'ok',c('late')+' late')}${kpi('alert','Not signed in',c('wait','absent'),c('wait','absent')?'warn':'ok')}${kpi('clock','On leave',c('leave'),'info')}</div>
<div class="card pad0">${ts.length?ts.map(t=>{const s=TA.dayState(t.user_id,d);return`<button class="li" style="${btnLi}" data-a="t-open" data-id="${t.user_id}">${av(t.full_name||t.email)}<div class="fl"><b class="ell" style="display:block">${esc(t.full_name||t.email)}</b><span class="mut xs">${esc(salState(t.user_id,m))} · ${esc(t.email)}</span></div>${t.active?TA.stBadge(s):badge('Disabled','bad')}${ic('chev',18)}</button>`}).join(''):empty('users','No teachers yet','Press Add teacher to create the first login.')}</div>`}
function tSheet(uid){const t=profOf(uid),d=TA.mvDay(),m=d.slice(0,7),x=TA.stats(uid,m),s=TA.dayState(uid,d),sal=SAL.salOf(uid,m);
return openSheet(`<div class="row nw">${av(t.full_name||t.email,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(t.full_name||t.email)}</h2><div class="mut sm wrap">${esc(t.email)}</div><div class="mt2">${t.active?badge('Active','ok'):badge('Disabled','bad')}</div></div></div>
<dl class="dl mt"><dt>Today</dt><dd>${TA.stBadge(s)} · in ${TA.tm(s.r&&s.r.sign_in)} · out ${TA.tm(s.r&&s.r.sign_out)}</dd><dt>${esc(monthName(m))}</dt><dd>${x.present} present · ${x.late} late · ${x.absent} absent</dd><dt>Salary</dt><dd>${sal?'MVR '+money(SAL.net(sal))+' · '+(sal.paid_on?'paid':'unpaid'):'Not set'}</dd></dl>
<div class="row"><button class="btn fl" data-a="t-att" data-id="${uid}">${ic('clock',16)} Attendance</button><button class="btn fl" data-a="t-sal" data-id="${uid}">${ic('wallet',16)} Salary</button></div>
<button class="btn p blk mt2" data-a="staff-edit" data-id="${uid}">${ic('edit',16)} Edit account / password</button><button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button>`)}
function addSheet(){return openSheet(`<h2>Add teacher</h2><form data-s="t-add" class="mt" novalidate><label class="f"><span>Full name</span><input name="name" dir="auto" maxlength="80" required></label><label class="f"><span>Email (login)</span><input name="email" type="email" autocapitalize="none" required></label><label class="f"><span>Password (min 8)</span><input name="password" minlength="8" value="${genPw()}" autocomplete="off" required></label><div class="row"><button class="btn p fl">Create account</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}

/* ---------- parents ---------- */
function famList(){const q=(ui.pq||'').trim().toLowerCase(),dg=q.replace(/\D/g,'');
const l=parents().filter(p=>{if(ui.pf==='attention'&&!(p.active&&needs(p)))return false;if(ui.pf==='disabled'&&p.active)return false;if(!q)return true;
const ks=kidsOf(p.user_id);return(p.full_name||'').toLowerCase().includes(q)||ks.some(k=>[k.name,k.id_card,k.reg_no].some(v=>String(v||'').toLowerCase().includes(q))||(dg.length>=4&&[k.mother_phone,k.father_phone].some(v=>String(v||'').replace(/\D/g,'').includes(dg))))});
return l.length?l.map(p=>{const ks=kidsOf(p.user_id);return`<button class="li" style="${btnLi}" data-a="p-open" data-id="${p.user_id}">${av(p.full_name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(p.full_name)}</b><span class="mut xs ell" style="display:block" dir="auto">${esc(ks.map(k=>k.name).join(', ')||'No child linked')}</span><span class="mut xs">${esc(ks.map(k=>k.id_card||k.reg_no).filter(Boolean).join(', '))}</span></div><div style="text-align:end">${p.active?'':badge('Disabled','bad')}${p.must_change_password?badge('Default pw','warn'):''}</div>${ic('chev',18)}</button>`}).join(''):empty('users','No parents found')}
function vParents(){const pend=pending(),all_=parents(),un=S.students.filter(s=>s.status==='active'&&!S.links.some(l=>l.student_id===s.id)),na=all_.filter(p=>p.active&&needs(p)).length;
return head('Parents',all_.length+' account'+(all_.length===1?'':'s'))+
`<div class="grid">${kpi('users','Parent accounts',all_.filter(p=>p.active).length,'info')}${kpi('file','Pending registrations',pend.length,pend.length?'warn':'ok')}${kpi('key','Need attention',na,na?'warn':'ok','default password or reset')}${kpi('alert','Students without login',un.length,un.length?'warn':'ok')}</div>`+
(pend.length?`<h2 class="mt">${ic('file',18)} Pending registrations ${badge(pend.length,'warn')}</h2>`+pend.map(s=>{const o=ownerOf(s.id);return`<div class="card"><div class="ch"><b class="wrap" dir="auto">${esc(s.name)}</b>${badge('Pending','warn')}</div><dl class="dl"><dt>ID card</dt><dd>${esc(s.id_card||'–')}</dd><dt>Born</dt><dd>${esc(fdate(s.dob))} (${esc(ageOf(s.dob))})</dd><dt>Gender</dt><dd>${esc(s.gender||'–')}</dd><dt>Parent</dt><dd dir="auto">${esc(o?o.full_name:'–')}</dd><dt>Mother</dt><dd dir="auto">${esc(s.mother_name||'–')} ${esc(s.mother_phone||'')}</dd><dt>Father</dt><dd dir="auto">${esc(s.father_name||'–')} ${esc(s.father_phone||'')}</dd><dt>Address</dt><dd dir="auto">${esc([s.address,s.island].filter(Boolean).join(', '))}</dd><dt>Sent</dt><dd>${ago(s.created_at)}</dd></dl><div class="row"><button class="btn p fl" data-a="reg-ok" data-id="${s.id}">Approve</button><button class="btn d fl" data-a="reg-no" data-id="${s.id}">Decline</button></div></div>`}).join(''):'')+
`<h2 class="mt">${ic('users',18)} Parent accounts</h2><div class="srch">${ic('search',18)}<input data-i="pq" type="search" placeholder="Search parent, child, ID card or phone" value="${esc(ui.pq||'')}" aria-label="Search parents"></div>
<div class="seg mt2">${[['all','All'],['attention','Need attention'],['disabled','Disabled']].map(([k,t])=>`<button data-a="pf" data-v="${k}" aria-pressed="${ui.pf===k}">${t}</button>`).join('')}</div><div class="card pad0 mt2" id="plist">${famList()}</div>`+
(un.length?`<h2 class="mt">Students without a parent login ${badge(un.length,'warn')}</h2><div class="card pad0">${un.map(s=>`<button class="li" style="${btnLi}" data-a="stu" data-id="${s.id}">${av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs">${esc(s.id_card?'ID '+s.id_card:'No ID card number yet')}</span></div>${ic('chev',18)}</button>`).join('')}</div>`:'')}
function pSheet(uid){const p=profOf(uid),ks=kidsOf(uid),pr=S.resets.find(r=>r.parent_user===uid&&r.status==='pending');if(!p)return;
return openSheet(`<div class="row nw">${av(p.full_name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(p.full_name)}</h2><div class="mt2">${p.active?badge('Active','ok'):badge('Disabled','bad')}${p.must_change_password?' '+badge('Default password','warn'):''}${pr?' '+badge('Reset requested','warn'):''}</div></div></div>
<dl class="dl mt"><dt>Login (ID card)</dt><dd>${esc(ks.map(k=>k.id_card||k.reg_no||'–').join(', ')||'–')}</dd><dt>Password</dt><dd>${p.must_change_password?'Still default (0000)':'Set by the parent'}</dd></dl>
<h2 style="font-size:16px">Children</h2><div class="card pad0">${ks.map(k=>`<button class="li" style="${btnLi}" data-a="stu" data-id="${k.id}">${av(k.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(k.name)}</b><span class="mut xs">${esc([k.id_card,k.class_name].filter(Boolean).join(' · ')||'No details')}</span></div>${stB(k)}${ic('chev',18)}</button>`).join('')||empty('users','No child linked')}</div>
<div class="row mt"><button class="btn fl" data-a="p-reset" data-id="${uid}">Reset to 0000</button><button class="btn fl ${p.active?'d':''}" data-a="p-active" data-id="${uid}" data-v="${p.active?0:1}">${p.active?'Disable':'Enable'}</button></div><button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button>`)}

/* ---------- dashboard ---------- */
function dash(){const d=TA.mvDay(),m=d.slice(0,7),ts=TA.teachers(),st=ts.map(t=>TA.dayState(t.user_id,d)),c=(...k)=>st.filter(s=>k.includes(s.k)).length,
unpaid=ts.filter(t=>{const s=SAL.salOf(t.user_id,m);return s&&!s.paid_on}).length,ps=parents().filter(p=>p.active),pend=pending().length,
owing=ps.filter(p=>kidsOf(p.user_id).some(k=>S.fees.some(f=>f.student_id===k.id&&!f.paid_on))).length;
return`<div class="row sp nw mt2"><h2>${ic('shield',18)} Teachers</h2><button class="btn s" data-a="tab" data-t="teachers">Manage</button></div><div class="grid">${kpi('users','Active teachers',ts.length,'info')}${kpi('check','Signed in today',c('present','late'),'ok',c('late')+' late')}${kpi('alert','Not signed in',c('wait','absent'),c('wait','absent')?'warn':'ok')}${kpi('wallet','Salaries to pay',unpaid,unpaid?'warn':'ok',monthName(m))}</div>
<div class="row sp nw mt2"><h2>${ic('users',18)} Parents</h2><button class="btn s" data-a="tab" data-t="parents">Manage</button></div><div class="grid">${kpi('users','Parent accounts',ps.length,'info')}${kpi('file','Pending registrations',pend,pend?'warn':'ok')}${kpi('key','Default passwords',ps.filter(p=>p.must_change_password).length,'')}${kpi('wallet','Families with unpaid fees',owing,owing?'warn':'ok')}</div>`}
const _home=vHome;
vHome=function(){const h=_home();if(!isAdmin())return h;const k='</p></div></div>',i=h.indexOf(k),c=dash();return i<0?c+h:h.slice(0,i+k.length)+c+h.slice(i+k.length)};
const _page=page;
page=function(){return tab==='teachers'&&isAdmin()?vTeachers():tab==='parents'&&isAdmin()?vParents():_page()};

/* ---------- announcements: default to everyone + edit ---------- */
const _ann=vAnn;
vAnn=function(){let h=_ann();if(!isAdmin())return h;
h=h.replace('<option value="parents">Parents only</option><option value="teachers">Teachers only</option><option value="all">Everyone</option>','<option value="all">Everyone (teachers and parents)</option><option value="parents">Parents only</option><option value="teachers">Teachers only</option>');
return h.replace(/<button class="btn s d" data-a="ann-del" data-id="([^"]+)">/g,(m,id)=>`<button class="btn s" data-a="ann-edit" data-id="${id}">${ic('edit',14)} Edit</button> `+m)};

/* ---------- ID card on the student sheet ---------- */
const _ss=stuSheet;
stuSheet=function(id){const r=_ss(id);if(!isAdmin())return r;const s=stu(id),sh=document.querySelector('#ov .sh');if(!s||!sh)return r;let h=sh.innerHTML;
const idc=`<div class="card flat"><div class="ch"><h2>${ic('key',18)} ID card number</h2><button class="btn s" data-a="idc" data-id="${id}">${ic('edit',14)} ${s.id_card?'Change':'Set'}</button></div><p class="sm">${s.id_card?`<b>${esc(s.id_card)}</b> · the parent’s login username`:'Not set. The parent logs in with this number.'}</p></div>`;
const i=h.indexOf('<div class="card flat">');h=i<0?h+idc:h.slice(0,i)+idc+h.slice(i);
if(s.id_card){h=h.replace(/<dt>Login<\/dt><dd>Reg\. no\. [^<]*<\/dd>/,()=>`<dt>Login (ID card)</dt><dd>${esc(s.id_card)}</dd>`);
h=h.replace(/Parent logs in with registration number <b>[^<]*<\/b>/,()=>`Parent logs in with ID card number <b>${esc(s.id_card)}</b>`);
h=h.replace('<p class="sm mut">Add a registration number first (Edit), then create the account.</p>',()=>`<p class="sm mut">Parent logs in with ID card number <b>${esc(s.id_card)}</b> and password <b>0000</b>, then must choose a new password.</p><button class="btn p mt2" data-a="par-create" data-id="${id}">Create parent account</button>`)}
else h=h.replace('<p class="sm mut">Add a registration number first (Edit), then create the account.</p>','<p class="sm mut">Set the ID card number first, then create the parent account.</p>');
sh.innerHTML=h;return r};

/* ---------- events ---------- */
const idOk=v=>/^[A-Za-z0-9]{4,20}$/.test(String(v||'').replace(/[\s-]/g,''));
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id;
if(a==='t-add')return addSheet();
if(a==='t-open')return tSheet(id);
if(a==='t-att'){ui.tad=TA.mvDay();return TA.editSheet(id,ui.tad)}
if(a==='t-sal'){ui.month=today().slice(0,7);return SAL.sheet(id)}
if(a==='p-open')return pSheet(id);
if(a==='pf'){ui.pf=t.dataset.v;return redraw()}
if(a==='p-reset')return ask('Reset password?','The parent must sign in with 0000 and choose a new password.','Reset').then(ok=>ok&&guard(async()=>{await must(sb.rpc('reset_parent_password',{p_user:id}));await Promise.all([reload('profiles'),reload('resets')]);S.audit=null;redraw();pSheet(id);toast('Password reset to 0000')}));
if(a==='p-active')return guard(async()=>{await must(sb.rpc('set_parent_active',{p_user:id,p_active:t.dataset.v==='1'}));await reload('profiles');S.audit=null;redraw();pSheet(id);toast(t.dataset.v==='1'?'Account enabled':'Account disabled')});
if(a==='reg-ok'){const s=stu(id),cl=[...new Set(S.students.map(x=>x.class_name).filter(Boolean))].sort();
return openSheet(`<h2 class="wrap" dir="auto">Approve ${esc(s.name)}</h2><p class="mut sm">ID card ${esc(s.id_card||'–')}. The child becomes an enrolled student and the parent can see attendance and fees.</p><form data-s="reg-ok" data-id="${id}" class="mt" novalidate><label class="f"><span>Class</span><input name="cls" list="clsl" maxlength="60" dir="auto"><datalist id="clsl">${cl.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label><div class="g2"><label class="f"><span>Registration no. (optional)</span><input name="reg" maxlength="40" value="${esc(nextReg())}"></label><label class="f"><span>Monthly fee (MVR)</span><input name="fee" type="number" min="0" step="0.01" inputmode="decimal" value="0"></label></div><div class="row"><button class="btn p fl">Approve</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}
if(a==='reg-no'){const s=stu(id);return openSheet(`<h2 class="wrap" dir="auto">Decline ${esc(s.name)}</h2><p class="mut sm">The parent will be told in their inbox.</p><form data-s="reg-no" data-id="${id}" class="mt" novalidate><label class="f"><span>Reason (shown to the parent)</span><textarea name="note" dir="auto" maxlength="300" rows="3"></textarea></label><div class="row"><button class="btn d fl">Decline</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}
if(a==='idc'){const s=stu(id);return openSheet(`<h2>ID card number</h2><p class="mut sm wrap" dir="auto">${esc(s.name)}. The parent signs in with this number. Letters and numbers only.</p><form data-s="idc-save" data-id="${id}" class="mt" novalidate><label class="f"><span>Student ID card number</span><input name="idc" autocapitalize="characters" autocomplete="off" maxlength="24" value="${esc(s.id_card||'')}"></label><div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}
if(a==='ann-edit'){const x=S.ann.find(r=>r.id===id);if(!x)return;return openSheet(`<h2>Edit announcement</h2><form data-s="ann-edit" data-id="${id}" class="mt" novalidate><label class="f"><span>Send to</span><select name="audience">${[['all','Everyone (teachers and parents)'],['parents','Parents only'],['teachers','Teachers only']].map(([k,l])=>`<option value="${k}" ${x.audience===k?'selected':''}>${l}</option>`).join('')}</select></label><label class="f"><span>Title</span><input name="title" dir="auto" maxlength="120" value="${esc(x.title)}" required></label><label class="f"><span>Message</span><textarea name="body" dir="auto" maxlength="2000" rows="5" required>${esc(x.body)}</textarea></label><div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.i==='pq'){ui.pq=t.value;const l=$('plist');if(l)l.innerHTML=famList()}});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(!['t-add','reg-ok','reg-no','idc-save','ann-edit'].includes(s))return;e.preventDefault();const d=fm(f),id=f.dataset.id;
if(s==='t-add')return guard(async()=>{const em=(d.email||'').trim().toLowerCase();if(!(d.name||'').trim()||!em)return toast('Enter name and email',true);if((d.password||'').length<8)return toast('Password must be at least 8 characters',true);
await must(sb.rpc('create_staff',{p_email:em,p_password:d.password,p_name:d.name.trim(),p_role:'teacher'}));await reload('profiles');S.audit=null;ui.msg={tcred:`${em} / ${d.password}`};closeSheet();redraw();toast('Teacher account created')});
if(s==='reg-ok')return guard(async()=>{const fee=d.fee===''?0:Number(d.fee);if(!(fee>=0))return toast('Enter a valid fee',true);
await must(sb.rpc('decide_registration',{p_student:id,p_approve:true,p_class:d.cls||'',p_reg_no:d.reg||'',p_fee:fee,p_note:null}));await Promise.all([reload('students'),reload('links'),reload('profiles')]);S.audit=null;closeSheet();redraw();toast('Registration approved')});
if(s==='reg-no')return guard(async()=>{await must(sb.rpc('decide_registration',{p_student:id,p_approve:false,p_class:null,p_reg_no:null,p_fee:null,p_note:(d.note||'').trim()}));await reload('students');S.audit=null;closeSheet();redraw();toast('Registration declined')});
if(s==='idc-save')return guard(async()=>{const v=(d.idc||'').trim();if(v&&!idOk(v))return toast('Use 4 to 20 letters or numbers',true);
const r=await sb.from('students').update({id_card:v?v.replace(/[\s-]/g,'').toUpperCase():null}).eq('id',id);if(r.error)return toast(/duplicate|unique/i.test(r.error.message)?'This ID card number is already used by another student':errText(r.error),true);
await reload('students');S.audit=null;closeSheet();redraw();stuSheet(id);toast('ID card number saved')});
if(s==='ann-edit')return guard(async()=>{const title=(d.title||'').trim(),body=(d.body||'').trim();if(!title||!body)return toast('Enter a title and message',true);
await must(sb.from('announcements').update({audience:d.audience,title,body}).eq('id',id));await reload('ann');S.audit=null;closeSheet();redraw();toast('Announcement updated')})});

/* ---------- keep every portal in step ---------- */
let busy2=false;const fp=()=>JSON.stringify([S.students,S.ann,S.fees,S.links,S.profiles,S.reqs,S.resets,S.apps,S.att,S.tatt,S.sal,S.reports,S.cfg,S.marks]);
async function sync(){if(!me||busy2||document.hidden||$('ov'))return;const ae=document.activeElement;if(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;
busy2=true;try{const a=fp();await load();if(fp()!==a&&!$('ov'))redraw()}catch(x){console.warn(x)}finally{busy2=false}}
setInterval(sync,40000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
if(me)draw();
})();
