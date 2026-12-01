/* Parent portal: separate from staff, restricted to linked children */
let me=null,tab='home',sel=null,pui={month:today().slice(0,7),inbox:'n',msg:null};
const P={kids:[],fees:[],att:[],marks:[],items:[],ann:[],notes:[],reqs:[]};
const R=$('root');
const fm=f=>Object.fromEntries(new FormData(f));
const kid=()=>P.kids.find(k=>k.id===sel)||P.kids[0];
const unread=()=>P.notes.filter(n=>!n.read_at).length;

/* ---------- auth screens ---------- */
function loginView(msg,ok,reg){
  R.innerHTML=`<div class="login">${brand('Parent Portal')}<form class="card" data-s="login" novalidate>${msg?`<div class="msg ${ok?'ok':'err'}" role="alert">${esc(msg)}</div>`:''}<h1 style="margin-bottom:4px">Welcome</h1><p class="mut sm" style="margin-bottom:16px">Sign in with your child's registration number.</p><label class="f"><span>Registration number</span><input name="reg" autocomplete="username" autocapitalize="characters" autocorrect="off" spellcheck="false" value="${esc(reg||'')}" required></label><label class="f"><span>Password</span><div class="pwbox"><input name="password" type="password" autocomplete="current-password" required><button type="button" class="btn s g" data-a="eye" aria-label="Show password">${ic('eye',18)}</button></div></label><button class="btn p blk">Sign in</button><button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="forgot">Forgot password?</button></form><p class="mut xs" style="text-align:center">First time? Your password is <b>0000</b>. You will be asked to choose a new one.</p></div>`}
function forgotSheet(){openSheet(`<h2>Forgot password</h2><p class="mut sm mt2">Enter your child's registration number and the phone number you gave the school. The office will reset your password to <b>0000</b>, and you will choose a new one when you sign in.</p><form data-s="forgot" class="mt" novalidate><label class="f"><span>Registration number</span><input name="reg" autocapitalize="characters" required></label><label class="f"><span>Phone number on file</span><input name="phone" type="tel" inputmode="tel" required></label><div class="row"><button class="btn p fl">Send request</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}
function changeView(msg){
  R.innerHTML=`<div class="login">${brand('Parent Portal')}<form class="card" data-s="firstpw" novalidate><div class="chip warn" style="margin-bottom:12px">${ic('shield',22)}</div><h1>Choose a new password</h1><p class="mut sm mt2" style="margin-bottom:16px">For your child's safety, the default password 0000 must be changed before you continue.</p>${msg?`<div class="msg err" role="alert">${esc(msg)}</div>`:''}<label class="f"><span>New password (at least 6 characters)</span><input name="a" type="password" autocomplete="new-password" minlength="6" required></label><label class="f"><span>Repeat new password</span><input name="b" type="password" autocomplete="new-password" required></label><button class="btn p blk">Save and continue</button><button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="out">Sign out</button></form></div>`}

async function boot(){
  const {data:{session}}=await sb.auth.getSession();
  if(!session)return loginView();
  const r=await sb.from('profiles').select('*').eq('user_id',session.user.id).maybeSingle();
  if(r.error||!r.data){await sb.auth.signOut();return loginView('Could not load your account.')}
  if(r.data.role!=='parent'){await sb.auth.signOut();return loginView('This is the Parent Portal. Staff sign in at the staff portal.')}
  if(!r.data.active){await sb.auth.signOut();return loginView('This account is disabled. Please contact the school.')}
  me=r.data;
  if(me.must_change_password)return changeView();
  R.innerHTML=`<div class="narrow"><div class="pg">${skel(4)}</div></div>`;
  try{await load()}catch(e){console.error(e);return loginView(errText(e))}
  draw()}
async function load(){
  const [kids,fees,att,marks,items,ann,notes,reqs]=await Promise.all([
    all(()=>sb.from('students').select('*').order('name').order('id')),
    all(()=>sb.from('fees').select('*').order('month',{ascending:false}).order('student_id')),
    all(()=>sb.from('attendance').select('*').order('day',{ascending:false}).order('student_id')),
    all(()=>sb.from('checklist_marks').select('*').order('student_id').order('item_id')),
    all(()=>sb.from('checklist_items').select('*').order('position').order('id')),
    all(()=>sb.from('announcements').select('*').order('created_at',{ascending:false}).order('id')),
    all(()=>sb.from('notifications').select('*').order('created_at',{ascending:false}).order('id')),
    all(()=>sb.from('profile_requests').select('*').order('created_at',{ascending:false}).order('id'))]);
  Object.assign(P,{kids:kids.filter(k=>k.status!=='rejected'),fees,att,marks,items:items.filter(i=>i.active),ann,notes,reqs});
  if(!P.kids.some(k=>k.id===sel))sel=P.kids[0]&&P.kids[0].id}

/* ---------- shell ---------- */
const NAV=[['home','Home','home'],['att','Attendance','calendar'],['fees','Fees','wallet'],['inbox','Inbox','bell'],['me','Account','user']];
function draw(){
  const bn=NAV.map(([k,l,i])=>{const n=k==='inbox'?unread():0;return`<button data-a="tab" data-t="${k}" ${k===tab?'aria-current="page"':''}>${ic(i,22)}<span>${l}</span>${n?`<i class="dot">${n}</i>`:''}</button>`}).join('');
  R.innerHTML=`<div class="narrow"><div class="bar">${brand('Parent Portal')}<div class="grow"></div><button class="btn s" data-a="refresh" aria-label="Refresh">${ic('clock',16)}</button></div><main class="pg" id="pg">${page()}</main><nav class="bnav" aria-label="Main"><div>${bn}</div></nav></div>`}
function redraw(){const p=$('pg');if(p)p.innerHTML=page();else draw()}
function page(){if(!P.kids.length)return empty('users','No child linked yet','Please contact the school office.')+`<button class="btn d blk" data-a="out">Sign out</button>`;return({home:vHome,att:vAtt,fees:vFees,inbox:vInbox,me:vMe}[tab]||vHome)()}
function switcher(){return P.kids.length>1?`<div class="tabs" role="group" aria-label="Choose child">${P.kids.map(k=>`<button class="btn s" data-a="kid" data-id="${k.id}" aria-pressed="${k.id===sel}">${esc(k.name.split(' ')[0])}</button>`).join('')}</div>`:''}

/* ---------- helpers ---------- */
const feesOf=id=>P.fees.filter(f=>f.student_id===id);
function feeState(f){if(!f)return{t:'Not billed',k:''};if(f.paid_on)return{t:'Paid',k:'ok'};if(f.due_date&&f.due_date<today())return{t:'Overdue',k:'bad'};return{t:'Unpaid',k:'warn'}}
function attOf(id,m){return P.att.filter(a=>a.student_id===id&&a.day.startsWith(m))}
const cnt=(l,k)=>l.filter(x=>x.status===k).length;

/* ---------- home ---------- */
function vHome(){
  const k=kid(),m=today().slice(0,7),f=feesOf(k.id).find(x=>x.month===m)||null,st=feeState(f),owed=feesOf(k.id).filter(x=>!x.paid_on);
  const owedSum=owed.reduce((s,x)=>s+Number(x.amount||0),0),at=attOf(k.id,m),marked=at.length,here=cnt(at,'present')+cnt(at,'late');
  const done=P.items.filter(i=>P.marks.some(x=>x.student_id===k.id&&x.item_id===i.id&&x.done)).length,pct=P.items.length?Math.round(done/P.items.length*100):0;
  const lastNote=P.notes.filter(n=>!n.read_at).slice(0,2);
  return switcher()+
  `<div class="card hero"><div class="row nw">${av(k.name,'lg')}<div class="fl"><div class="xs mut">Student</div><h1 class="wrap" dir="auto" style="color:#fff">${esc(k.name)}</h1><div class="sm mut">${esc([k.class_name,k.reg_no].filter(Boolean).join(' · '))}</div></div></div></div>`+
  (lastNote.length?lastNote.map(n=>`<div class="msg ${n.kind==='fee_paid'?'ok':''}" role="status"><b>${esc(n.title)}</b><div class="sm">${esc(n.body)}</div></div>`).join(''):'')+
  `<div class="grid">
  <div class="card"><div class="kpi"><div class="chip ${st.k||''}">${ic('wallet',22)}</div><div class="fl"><div class="v">${f?'MVR '+money(f.amount):'–'}</div><div class="l">${monthName(m)} fee</div></div>${badge(st.t,st.k)}</div>${f&&!f.paid_on&&f.due_date?`<p class="sm mt2 mut">Due ${fdate(f.due_date)}</p>`:''}${owedSum&&(!f||f.paid_on)?`<p class="sm mt2" style="color:var(--bad)">Earlier balance: MVR ${money(owedSum)}</p>`:''}</div>
  <div class="card"><div class="kpi"><div class="chip ok">${ic('check',22)}</div><div class="fl"><div class="v">${marked?Math.round(here/marked*100)+'%':'–'}</div><div class="l">Attendance this month</div></div></div><p class="sm mt2 mut">${cnt(at,'present')} present · ${cnt(at,'absent')} absent · ${cnt(at,'late')} late</p></div>
  <div class="card"><div class="kpi"><div class="ring" style="--p:${pct}" data-v="${pct}%" role="img" aria-label="${pct}% of learning goals"></div><div class="fl"><div class="v" style="font-size:18px">Learning goals</div><div class="l">${done} of ${P.items.length} complete</div></div></div></div></div>
  <div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('mega',18)} Announcements</h2><button class="btn s g" data-a="tab" data-t="inbox" data-b="a">All</button></div>${P.ann.slice(0,3).map(a=>`<div class="li" style="align-items:flex-start"><div class="chip info">${ic('mega',20)}</div><div class="fl"><b class="wrap" dir="auto">${esc(a.title)}</b><div class="sm wrap mut" dir="auto" style="white-space:pre-wrap">${esc(a.body)}</div><div class="xs mut mt2">${ago(a.created_at)}</div></div></div>`).join('')||empty('mega','No announcements')}</div>
  <div class="card"><div class="ch"><h2>${ic('user',18)} Student information</h2><button class="btn s" data-a="upd" data-id="${k.id}">${ic('edit',14)} Request change</button></div><dl class="dl"><dt>Registration</dt><dd>${esc(k.reg_no||'–')}</dd><dt>Class</dt><dd>${esc(k.class_name||'–')}</dd><dt>Born</dt><dd>${k.dob?fdate(k.dob)+' · '+ageOf(k.dob):'–'}</dd><dt>Gender</dt><dd>${esc(k.gender||'–')}</dd><dt>Mother</dt><dd dir="auto">${esc(k.mother_name||'–')} ${esc(k.mother_phone||'')}</dd><dt>Father</dt><dd dir="auto">${esc(k.father_name||'–')} ${esc(k.father_phone||'')}</dd><dt>Address</dt><dd dir="auto">${esc([k.address,k.island].filter(Boolean).join(', ')||'–')}</dd></dl>${P.reqs.some(r=>r.student_id===k.id&&r.status==='pending')?`<div class="msg info" style="margin:0">A change request is waiting for the school to review.</div>`:''}</div>`}

/* ---------- attendance ---------- */
function vAtt(){
  const k=kid(),m=pui.month,[y,n]=m.split('-').map(Number),first=new Date(y,n-1,1).getDay(),days=new Date(y,n,0).getDate(),at=attOf(k.id,m),mv=d=>{const x=new Date(y,n-1+d,1);return x.getFullYear()+'-'+pad(x.getMonth()+1)};
  const cells=['S','M','T','W','T','F','S'].map(d=>`<div class="h">${d}</div>`).join('')+'<div style="visibility:hidden"></div>'.repeat(first)+Array.from({length:days},(_,i)=>{const d=m+'-'+pad(i+1),a=at.find(x=>x.day===d);return`<div class="${a?a.status:''} ${d===today()?'today':''}" ${a?`aria-label="${i+1}: ${a.status}"`:''}>${i+1}</div>`}).join('');
  return switcher()+`<div class="head"><div><h1>Attendance</h1><p>${esc(k.name)}</p></div></div><div class="card"><div class="row sp nw"><button class="btn s" data-a="month" data-v="${mv(-1)}" aria-label="Previous month">${ic('back',16)}</button><b>${monthName(m)}</b><button class="btn s" data-a="month" data-v="${mv(1)}" aria-label="Next month" ${m>=today().slice(0,7)?'disabled':''}>${ic('chev',16)}</button></div><div class="cal mt">${cells}</div><div class="row mt" style="justify-content:center">${badge(cnt(at,'present')+' present','ok')}${badge(cnt(at,'absent')+' absent','bad')}${badge(cnt(at,'late')+' late','warn')}</div></div>
  <div class="card pad0">${at.length?at.slice().sort((a,b)=>b.day.localeCompare(a.day)).slice(0,14).map(a=>`<div class="li"><div class="chip ${a.status==='present'?'ok':a.status==='absent'?'bad':'warn'}" style="width:36px;height:36px">${ic(a.status==='present'?'check':a.status==='absent'?'x':'clock',16)}</div><div class="fl"><b>${dt(a.day).toLocaleDateString('en',{weekday:'long',day:'numeric',month:'short'})}</b></div>${badge(a.status[0].toUpperCase()+a.status.slice(1),a.status==='present'?'ok':a.status==='absent'?'bad':'warn')}</div>`).join(''):empty('calendar','No attendance recorded this month')}</div>`}

/* ---------- fees ---------- */
function vFees(){
  const k=kid(),l=feesOf(k.id),unp=l.filter(f=>!f.paid_on),sum=unp.reduce((s,f)=>s+Number(f.amount||0),0),od=unp.filter(f=>f.due_date&&f.due_date<today());
  return switcher()+`<div class="head"><div><h1>Fees</h1><p>${esc(k.name)}</p></div></div>
  <div class="card ${unp.length?'':'flat'}"><div class="kpi"><div class="chip ${unp.length?(od.length?'bad':'warn'):'ok'}">${ic(unp.length?'alert':'ok',22)}</div><div class="fl"><div class="v">MVR ${money(sum)}</div><div class="l">${unp.length?`${unp.length} unpaid${od.length?` · ${od.length} overdue`:''}`:'All fees are paid'}</div></div></div></div>
  <div class="card pad0">${l.length?l.map(f=>{const s=feeState(f);return`<div class="li"><div class="chip ${s.k}" style="width:38px;height:38px">${ic(f.paid_on?'ok':'wallet',18)}</div><div class="fl"><b>${monthName(f.month)}</b><div class="xs mut">${f.paid_on?'Paid '+fdate(f.paid_on):f.due_date?'Due '+fdate(f.due_date):''}${f.note?' · '+esc(f.note):''}</div></div><div style="text-align:end"><b>MVR ${money(f.amount)}</b><div>${badge(s.t,s.k)}</div></div></div>`}).join(''):empty('wallet','No fees recorded yet')}</div><p class="xs mut" style="text-align:center">Pay at the school office and keep your receipt.</p>`}

/* ---------- inbox ---------- */
function vInbox(){
  const nm=id=>(P.kids.find(k=>k.id===id)||{}).name;
  const IK={fee_due:['wallet','warn'],fee_paid:['ok','ok'],request:['edit','info'],system:['bell','']};
  return `<div class="head"><div><h1>Inbox</h1></div>${unread()?`<button class="btn s" data-a="readall">Mark all read</button>`:''}</div><div class="seg"><button data-a="ib" data-v="n" aria-pressed="${pui.inbox==='n'}">Notifications${unread()?' ('+unread()+')':''}</button><button data-a="ib" data-v="a" aria-pressed="${pui.inbox==='a'}">Announcements</button></div>`+
  (pui.inbox==='n'?`<div class="card pad0">${P.notes.length?P.notes.map(n=>{const [i,k]=IK[n.kind]||IK.system;return`<button class="li ${n.read_at?'':'unread'}" style="width:100%;border-top:0;border-inline-end:0;border-bottom:1px solid var(--line);background:none;text-align:start;cursor:pointer;color:inherit;font:inherit;align-items:flex-start" data-a="read" data-id="${n.id}"><div class="chip ${k}" style="width:38px;height:38px">${ic(i,18)}</div><div class="fl"><b class="wrap">${esc(n.title)}</b><div class="sm wrap mut" dir="auto">${esc(n.body)}</div><div class="xs mut mt2">${ago(n.created_at)}${n.student_id&&P.kids.length>1&&nm(n.student_id)?' · '+esc(nm(n.student_id)):''}</div></div></button>`}).join(''):empty('bell','No notifications yet','Fee reminders and payment updates appear here.')}</div>`
  :`<div class="card pad0">${P.ann.length?P.ann.map(a=>`<div class="li" style="align-items:flex-start"><div class="chip info">${ic('mega',20)}</div><div class="fl"><b class="wrap" dir="auto">${esc(a.title)}</b><div class="sm wrap" dir="auto" style="white-space:pre-wrap">${esc(a.body)}</div><div class="xs mut mt2">${fdate(String(a.created_at).slice(0,10))}</div></div></div>`).join(''):empty('mega','No announcements')}</div>`)}

/* ---------- account ---------- */
const FL={mother_name:'Mother name',mother_phone:'Mother phone',father_name:'Father name',father_phone:'Father phone',address:'Address',island:'Island'};
function vMe(){
  return `<div class="head"><div><h1>Account</h1></div></div><div class="card"><h2>${ic('users',18)} My children</h2><div class="mt2">${P.kids.map(k=>`<div class="li" style="padding-inline:0">${av(k.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(k.name)}</b><span class="xs mut">${esc([k.class_name,k.reg_no].filter(Boolean).join(' · '))}</span></div><button class="btn s" data-a="upd" data-id="${k.id}">${ic('edit',14)} Update</button></div>`).join('')}</div></div>
  ${P.reqs.length?`<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('inbox',18)} My update requests</h2></div>${P.reqs.slice(0,8).map(r=>`<div class="li"><div class="fl"><b class="wrap" dir="auto">${esc((P.kids.find(k=>k.id===r.student_id)||{}).name||'')}</b><div class="xs mut">${Object.keys(r.changes).map(k=>FL[k]||k).join(', ')} · ${ago(r.created_at)}</div>${r.admin_note?`<div class="xs wrap">${esc(r.admin_note)}</div>`:''}</div>${badge(r.status==='pending'?'Pending':r.status==='approved'?'Approved':'Declined',r.status==='pending'?'warn':r.status==='approved'?'ok':'bad')}</div>`).join('')}</div>`:''}
  <form class="card" data-s="pw" novalidate><h2>${ic('key',18)} Change password</h2>${pui.msg&&pui.msg.pw?`<div class="msg ${pui.msg.pw.ok?'ok':'err'} mt2" role="status">${esc(pui.msg.pw.t)}</div>`:''}<div class="mt2"><label class="f"><span>New password (at least 6 characters)</span><input name="a" type="password" autocomplete="new-password" minlength="6" required></label><label class="f"><span>Repeat new password</span><input name="b" type="password" autocomplete="new-password" required></label></div><button class="btn p">Update password</button></form>
  <button class="btn d blk" data-a="out">${ic('logout',18)} Sign out</button>`}
function updSheet(id){const k=P.kids.find(x=>x.id===id);if(!k)return;
  const f=(n,l,t)=>`<label class="f"><span>${l}</span><input name="${n}" ${t?`type="${t}" inputmode="tel"`:''} dir="auto" maxlength="200" value="${esc(k[n]||'')}"></label>`;
  openSheet(`<h2>Request contact change</h2><p class="mut sm mt2">For ${esc(k.name)}. The school will review your request before anything changes.</p><form data-s="upd" data-id="${id}" class="mt" novalidate><div class="g2">${f('mother_name','Mother name')}${f('mother_phone','Mother phone','tel')}${f('father_name','Father name')}${f('father_phone','Father phone','tel')}${f('island','Island')}</div>${f('address','Address')}<label class="f"><span>Note (optional)</span><textarea name="note" dir="auto" maxlength="300" rows="2"></textarea></label><div class="row"><button class="btn p fl">Send request</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}

/* ---------- events ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id,v=t.dataset.v;
  if(a==='tab'){tab=t.dataset.t;if(t.dataset.b)pui.inbox=t.dataset.b;pui.msg=null;closeSheet();draw();window.scrollTo(0,0);return}
  if(a==='close')return closeSheet();
  if(a==='out')return sb.auth.signOut().then(()=>{me=null;tab='home';loginView()});
  if(a==='eye'){const i=t.parentElement.querySelector('input');i.type=i.type==='password'?'text':'password';return}
  if(a==='forgot')return forgotSheet();
  if(a==='kid'){sel=id;return redraw()}
  if(a==='month'){pui.month=v;return redraw()}
  if(a==='ib'){pui.inbox=v;return redraw()}
  if(a==='upd')return updSheet(id);
  if(a==='refresh')return guard(async()=>{await load();draw();toast('Up to date')});
  if(a==='read')return guard(async()=>{const n=P.notes.find(x=>x.id===id);if(n&&!n.read_at){await must(sb.from('notifications').update({read_at:new Date().toISOString()}).eq('id',id));n.read_at=new Date().toISOString();draw()}});
  if(a==='readall')return guard(async()=>{const now=new Date().toISOString();await must(sb.from('notifications').update({read_at:now}).eq('user_id',me.user_id).is('read_at',null));P.notes.forEach(n=>n.read_at=n.read_at||now);draw()});
});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(!s)return;e.preventDefault();const d=fm(f),id=f.dataset.id;
  if(s==='login')return guard(async()=>{const reg=(d.reg||'').trim(),pw=d.password||'';if(!reg||!pw)return loginView('Enter the registration number and password.',0,reg);
    const r=await sb.rpc('parent_login_email',{p_reg:reg});if(r.error)throw r.error;if(!r.data)return loginView('Wrong registration number or password.',0,reg);
    const x=await sb.auth.signInWithPassword({email:r.data,password:pw});if(x.error)return loginView(/invalid/i.test(x.error.message)?'Wrong registration number or password.':errText(x.error),0,reg);await boot()});
  if(s==='forgot')return guard(async()=>{const reg=(d.reg||'').trim(),ph=(d.phone||'').trim();if(!reg||!ph)return toast('Enter both fields',true);await must(sb.rpc('request_password_reset',{p_reg:reg,p_phone:ph}));closeSheet();loginView('Request sent. The school will reset your password to 0000 and you can then sign in.',true)});
  if(s==='firstpw')return guard(async()=>{const a=d.a||'';if(a.length<6)return changeView('Use at least 6 characters.');if(/^0+$/.test(a)||a==='0000')return changeView('Please choose something other than 0000.');if(a!==d.b)return changeView('The two passwords do not match.');
    const r=await sb.auth.updateUser({password:a});if(r.error)return changeView(errText(r.error));const c=await sb.rpc('clear_must_change');if(c.error)return changeView(errText(c.error));toast('Password updated');await boot()});
  if(s==='pw')return guard(async()=>{const set=m=>{pui.msg={pw:m};redraw()};const a=d.a||'';if(a.length<6)return set({t:'Use at least 6 characters.'});if(/^0+$/.test(a))return set({t:'Please choose something other than 0000.'});if(a!==d.b)return set({t:'The two passwords do not match.'});const r=await sb.auth.updateUser({password:a});if(r.error)return set({t:errText(r.error)});set({ok:1,t:'Password updated.'})});
  if(s==='upd')return guard(async()=>{const k=P.kids.find(x=>x.id===id),ch={};for(const n of Object.keys(FL)){const v=(d[n]||'').trim();if(v!==String(k[n]||'').trim())ch[n]=v}if(!Object.keys(ch).length)return toast('Nothing changed',true);
    await must(sb.from('profile_requests').insert({parent_user:me.user_id,student_id:id,changes:ch,note:(d.note||'').trim()||null,status:'pending'}));P.reqs=await all(()=>sb.from('profile_requests').select('*').order('created_at',{ascending:false}).order('id'));closeSheet();redraw();toast('Request sent to the school')});
});
sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&me){me=null;loginView()}});
boot().catch(e=>{console.error(e);loginView(errText(e))});
