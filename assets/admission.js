/* Admission integration for admins: admission fee + payment details, share link, ID card on applications,
   admission-fee slip status, and a "Fee slips" section to review slips parents upload. Loaded after portal.js / people.js. */
(function(){
S.slips=[];S.settings={admission_fee:0,pay_info:''};ui.fsf='pending';
const ADM_URL=()=>location.origin+'/admission';
const slipsP=()=>S.slips.filter(x=>x.status==='pending').length;
const loadX=async()=>{if(!isAdmin())return;
  const [sl,st]=await Promise.all([all(()=>sb.from('fee_slips').select('*').order('created_at',{ascending:false}).order('id')),sb.from('school_settings').select('*').eq('id',1).maybeSingle()]);
  S.slips=sl;if(st&&st.data)S.settings=st.data};
const _load=load;load=async function(){await _load();try{await loadX()}catch(e){console.error(e)}};
TABS.admin.splice(TABS.admin.findIndex(t=>t[0]==='fees')+1,0,['slips','Fee slips','file']);
const _bf=badgeFor;badgeFor=k=>k==='slips'?slipsP():_bf(k);
const _page=page;page=function(){return tab==='slips'?vSlips():_page()};

/* ---------- applications ---------- */
function vApps(){
  const f=ui.appf,l=S.apps.filter(a=>f==='all'||a.status===f),fee=Number(S.settings.admission_fee||0);
  const set=`<form class="card" data-s="adm-set" novalidate><h2>${ic('wallet',18)} Admission fee</h2><p class="sm mut mt2">Shown on the admission form. Applicants pay it and upload the slip.</p>
  <div class="g2 mt2"><label class="f"><span>Admission fee (MVR)</span><input name="fee" type="number" inputmode="decimal" min="0" step="0.01" value="${fee}" required></label></div>
  <label class="f"><span>How to pay (account details, optional)</span><textarea name="pay" rows="3" maxlength="600" dir="auto" placeholder="Bank, account name, account number…">${esc(S.settings.pay_info||'')}</textarea></label>
  <button class="btn p">Save</button></form>
  <div class="card"><h2>${ic('file',18)} Admission form link</h2><p class="sm mut mt2">Share this link with parents. The form is a separate page and every submission appears below.</p>
  <div class="mt2" style="font-family:ui-monospace,monospace;user-select:all;word-break:break-all">${esc(ADM_URL())}</div>
  <div class="row mt2"><button class="btn s" data-a="adm-copy">Copy link</button><a class="btn s" href="/admission" target="_blank" rel="noopener">Open form</a></div></div>`;
  return head('Applications',`${newApps()} new`)+set+`<div class="seg">${[['new','New'],['enrolled','Enrolled'],['rejected','Rejected'],['all','All']].map(([k,t])=>`<button data-a="appf" data-v="${k}" aria-pressed="${f===k}">${t}</button>`).join('')}</div>`+
  (l.length?l.map(a=>{const done=S.students.some(s=>s.application_id===a.id),pend=S.students.find(s=>s.application_id===a.id&&s.status==='pending'),af=Number(a.admission_fee||0),
    feeTxt=a.fee_paid_on?`${badge('Paid '+fdate(a.fee_paid_on),'ok')}`:af>0?(a.slip_path?badge('Slip uploaded','warn'):badge('Unpaid','bad')):'<span class="xs mut">No fee</span>';
    return`<div class="card"><div class="ch"><b class="wrap" dir="auto">${esc(a.student_name)}</b>${badge(a.status,a.status==='enrolled'?'ok':a.status==='rejected'?'bad':'warn')}</div><dl class="dl"><dt>ID card</dt><dd>${esc(a.id_card||'–')}</dd><dt>Born</dt><dd>${fdate(a.dob)} (${ageOf(a.dob)})</dd><dt>Gender</dt><dd>${esc(a.gender)}</dd><dt>Island</dt><dd dir="auto">${esc(a.island)}</dd><dt>Address</dt><dd dir="auto">${esc(a.address)}</dd><dt>Mother</dt><dd dir="auto">${esc(a.mother_name||'–')} ${esc(a.mother_phone||'')}</dd><dt>Father</dt><dd dir="auto">${esc(a.father_name||'–')} ${esc(a.father_phone||'')}</dd><dt>Admission fee</dt><dd>${af>0?'MVR '+money(af)+' · ':''}${feeTxt}</dd><dt>Sent</dt><dd>${ago(a.created_at)}</dd>${done?`<dt>Parent login</dt><dd>${esc(a.id_card||'–')} <span class="xs mut">(parent set the password)</span></dd>`:''}</dl><div id="sl-${a.id}"></div><div class="row">${a.slip_path?`<button class="btn s" data-a="app-slip" data-id="${a.id}">${ic('eye',14)} Payment slip</button>`:'<span class="xs mut">No slip</span>'}${af>0||a.slip_path?`<button class="btn s" data-a="adm-paid" data-id="${a.id}">${a.fee_paid_on?'Mark unpaid':'Mark fee received'}</button>`:''}${a.status!=='enrolled'?`<button class="btn s p" data-a="app-enrol" data-id="${a.id}">${pend?'Approve and enrol':'Enrol as student'}</button>`:done?'<span class="xs mut">Added to Students</span>':''}${a.status==='new'?`<button class="btn s" data-a="app-rej" data-id="${a.id}">Reject</button>`:''}<button class="btn s d" data-a="app-del" data-id="${a.id}">${ic('trash',14)}</button></div></div>`}).join(''):`<div class="card">${empty('file','Nothing here')}</div>`)}
window.vApps=vApps;

/* copy the ID card number to the student when an application is enrolled */
const _from=sb.from.bind(sb);
sb.from=function(t){const q=_from(t);if(t!=='students')return q;
  const o=q.insert.bind(q);
  q.insert=function(row,...r){if(row&&typeof row==='object'&&!Array.isArray(row)&&row.application_id&&!row.id_card){
    const a=S.apps.find(x=>x.id===row.application_id),idc=a&&a.id_card?String(a.id_card).replace(/[\s-]/g,'').toUpperCase():'';
    if(idc&&!S.students.some(s=>s.status!=='rejected'&&String(s.id_card||'').replace(/[\s-]/g,'').toUpperCase()===idc))row=Object.assign({},row,{id_card:idc})}
    return o(row,...r)};
  return q};

/* approving or declining the auto-registered student also closes the application */
const _rpc=sb.rpc.bind(sb);
sb.rpc=function(fn,args,...r){const p=_rpc(fn,args,...r);
  if(fn!=='decide_registration'||!args)return p;
  return Promise.resolve(p).then(async res=>{if(res&&!res.error){try{const st=stu(args.p_student),ap=st&&st.application_id;
    if(ap){await sb.from('applications').update({status:args.p_approve?'enrolled':'rejected'}).eq('id',ap);await reload('apps')}}catch(e){console.error(e)}}return res})};

/* ---------- fee slips ---------- */
const FSG=[['pending','Waiting'],['approved','Approved'],['rejected','Rejected'],['all','All']];
function vSlips(){
  const f=ui.fsf,l=S.slips.filter(x=>f==='all'||x.status===f);
  return head('Fee slips','Payment slips uploaded by parents',`<span>${badge(slipsP()+' waiting',slipsP()?'warn':'ok')}</span>`)+
  `<div class="seg">${FSG.map(([k,t])=>`<button data-a="fsf" data-v="${k}" aria-pressed="${f===k}">${t}</button>`).join('')}</div>`+
  (l.length?l.map(x=>{const s=stu(x.student_id),p=x.status==='approved'?['Approved','ok']:x.status==='rejected'?['Rejected','bad']:['Waiting','warn'];
    return`<div class="card"><div class="ch"><b class="wrap" dir="auto">${esc(s?s.name:'Student')}</b>${badge(p[0],p[1])}</div><dl class="dl"><dt>Month</dt><dd>${monthName(x.month)}</dd><dt>Amount</dt><dd>${x.amount!=null?'MVR '+money(x.amount):'–'}</dd>${x.note?`<dt>Note</dt><dd dir="auto">${esc(x.note)}</dd>`:''}${x.admin_note?`<dt>School note</dt><dd dir="auto">${esc(x.admin_note)}</dd>`:''}<dt>Sent</dt><dd>${ago(x.created_at)}</dd></dl><div id="fs-${x.id}"></div><div class="row"><button class="btn s" data-a="fs-view" data-id="${x.id}">${ic('eye',14)} View slip</button>${x.status==='pending'?`<button class="btn s p" data-a="fs-ok" data-id="${x.id}">Approve</button><button class="btn s" data-a="fs-no" data-id="${x.id}">Reject</button>`:''}<button class="btn s d" data-a="fs-del" data-id="${x.id}">${ic('trash',14)}</button></div></div>`}).join(''):`<div class="card">${empty('file','No slips here')}</div>`)}

const feeOf=(sid,m)=>S.fees.find(f=>f.student_id===sid&&f.month===m);
const reloadSlips=async()=>{S.slips=await all(()=>sb.from('fee_slips').select('*').order('created_at',{ascending:false}).order('id'))};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id,v=t.dataset.v;
  if(a==='app-enrol'||a==='app-rej'){const pd=S.students.find(x=>x.application_id===id&&x.status==='pending');if(!pd)return;e.stopImmediatePropagation();
    const b=document.createElement('button');b.dataset.a=a==='app-enrol'?'reg-ok':'reg-no';b.dataset.id=pd.id;b.hidden=true;document.body.appendChild(b);b.click();b.remove();return}
  if(!/^(adm-|fs)/.test(a))return;e.stopImmediatePropagation();
  if(a==='fsf'){ui.fsf=v;return draw()}
  if(a==='adm-copy'){const u=ADM_URL();return(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link copied'),()=>toast(u))}
  if(a==='adm-paid')return guard(async()=>{const x=S.apps.find(p=>p.id===id);await must(sb.from('applications').update({fee_paid_on:x.fee_paid_on?null:today()}).eq('id',id));await reload('apps');draw();toast(x.fee_paid_on?'Marked unpaid':'Admission fee received')});
  if(a==='fs-view')return guard(async()=>{const x=S.slips.find(p=>p.id===id),box=$('fs-'+id);if(box.innerHTML){box.innerHTML='';return}const r=await sb.storage.from('fee-slips').createSignedUrl(x.slip_path,300);if(r.error)throw r.error;box.innerHTML=/\.pdf$/i.test(x.slip_path)?`<p><a href="${esc(r.data.signedUrl)}" target="_blank" rel="noopener">Open payment slip (PDF)</a></p>`:`<img src="${esc(r.data.signedUrl)}" alt="Payment slip" style="max-width:100%;border-radius:12px;border:1px solid var(--line);margin-bottom:10px">`});
  if(a==='fs-ok'){const x=S.slips.find(p=>p.id===id),s=stu(x.student_id),ex=feeOf(x.student_id,x.month),amt=ex?ex.amount:(x.amount!=null?x.amount:(s&&s.monthly_fee)||'');
    return openSheet(`<h2 class="wrap" dir="auto">Approve slip</h2><p class="mut sm wrap" dir="auto">${esc(s?s.name:'')} · ${monthName(x.month)}. This marks the fee as paid and the parent gets a notification.</p><form data-s="fs-ok" data-id="${id}" class="mt" novalidate><div class="g2"><label class="f"><span>Amount (MVR)</span><input name="amount" type="number" inputmode="decimal" min="0" step="0.01" value="${esc(amt)}" required></label><label class="f"><span>Paid on</span><input name="paid" type="date" value="${today()}" required></label></div><button class="btn p blk">Approve and mark paid</button></form><button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Cancel</button>`)}
  if(a==='fs-no')return openSheet(`<h2>Reject slip</h2><p class="mut sm">The parent will see it as rejected with your note.</p><form data-s="fs-no" data-id="${id}" class="mt" novalidate><label class="f"><span>Reason (optional)</span><input name="note" maxlength="300" dir="auto"></label><button class="btn d blk">Reject</button></form><button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Cancel</button>`);
  if(a==='fs-del')return ask('Delete slip?','The uploaded image will be removed. This cannot be undone.','Delete',true).then(ok=>ok&&guard(async()=>{const x=S.slips.find(p=>p.id===id);await sb.storage.from('fee-slips').remove([x.slip_path]);await must(sb.from('fee_slips').delete().eq('id',id));await reloadSlips();draw();toast('Deleted')}));
},true);

document.addEventListener('submit',e=>{const f=e.target,s=f&&f.dataset&&f.dataset.s;if(!s||!/^(adm-set|fs-ok|fs-no)$/.test(s))return;e.preventDefault();e.stopImmediatePropagation();
  const d=fm(f),id=f.dataset.id;
  if(s==='adm-set')return guard(async()=>{const fee=Number(d.fee);if(!isFinite(fee)||fee<0)return toast('Enter a valid fee',true);await must(sb.from('school_settings').update({admission_fee:fee,pay_info:nul(d.pay),updated_by:me.user_id,updated_at:new Date().toISOString()}).eq('id',1));S.settings=Object.assign({},S.settings,{admission_fee:fee,pay_info:nul(d.pay)});draw();toast('Saved')});
  if(s==='fs-ok')return guard(async()=>{const x=S.slips.find(p=>p.id===id),amt=Number(d.amount);if(!isFinite(amt)||amt<=0)return toast('Enter the amount',true);if(!d.paid)return toast('Choose the date',true);
    if(feeOf(x.student_id,x.month))await must(sb.from('fees').update({amount:amt,paid_on:d.paid}).eq('student_id',x.student_id).eq('month',x.month));
    else await must(sb.from('fees').insert({student_id:x.student_id,month:x.month,amount:amt,paid_on:d.paid}));
    await must(sb.from('fee_slips').update({status:'approved',amount:amt,decided_by:me.user_id,decided_at:new Date().toISOString()}).eq('id',id));
    await Promise.all([reload('fees'),reloadSlips()]);S.audit=null;closeSheet();draw();toast('Approved. Fee marked as paid.')});
  if(s==='fs-no')return guard(async()=>{await must(sb.from('fee_slips').update({status:'rejected',admin_note:nul(d.note),decided_by:me.user_id,decided_at:new Date().toISOString()}).eq('id',id));await reloadSlips();closeSheet();draw();toast('Rejected')});
},true);
if(me&&typeof draw==='function')loadX().then(()=>{if(tab==='slips'||tab==='apps')draw()}).catch(()=>{});
})();
