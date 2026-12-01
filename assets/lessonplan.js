/* Lesson plans (staff portal): teacher writes a weekly plan per subject, sends it for approval, admin approves or returns it. Both can download PDF. Loaded after reportbook.js. */
(function(){
const SCHOOL='Shining Stars Pre-school',SUBJECTS=['Dhivehi','English','Mathematics','Arabic','Art work'];
const ST={draft:['Draft',''],pending:['Waiting for approval','warn'],approved:['Approved','ok'],rejected:['Returned','bad']};
S.lp=[];ui.lpf='all';ui.lpw='';
const pos=TABS.admin.findIndex(t=>t[0]==='reports');
TABS.admin.splice(pos<0?6:pos+1,0,['lessons','Lesson plans','book']);
const tpos=TABS.teacher.findIndex(t=>t[0]==='reports');
TABS.teacher.splice(tpos<0?5:tpos+1,0,['lessons','Lesson plans','book']);

/* weeks: Sunday to Thursday school weeks of 2026 */
const W0=new Date(2025,11,28),WEEKS=Array.from({length:56},(_,i)=>{const a=new Date(W0.getFullYear(),W0.getMonth(),W0.getDate()+7*i),b=new Date(a.getFullYear(),a.getMonth(),a.getDate()+4);return{v:iso(a),n:i+1,a,b}});
const sd=d=>d.toLocaleDateString('en',{day:'numeric',month:'short'});
const wLabel=w=>`Week ${w.n} · ${sd(w.a)} – ${sd(w.b)} ${w.b.getFullYear()}`;
const wOf=v=>WEEKS.find(w=>w.v===v);
const wText=v=>{const w=wOf(v);return w?wLabel(w):fdate(v)};
const curWeek=()=>{const t=dt(today()),s=new Date(t.getFullYear(),t.getMonth(),t.getDate()-t.getDay());return iso(s)};
const wOpts=sel=>WEEKS.map(w=>`<option value="${w.v}" ${w.v===sel?'selected':''}>${esc(wLabel(w))}${w.v===curWeek()?' (this week)':''}</option>`).join('');

async function loadLp(){S.lp=await all(()=>sb.from('lesson_plans').select('*').order('week_start',{ascending:false}).order('subject').order('id'))}
const _load=load;
load=async function(){await _load();await loadLp()};
const _reload=reload;
reload=function(k){const ks=[].concat(k),mine=ks.includes('lp'),rest=ks.filter(x=>x!=='lp'),p=[];if(rest.length)p.push(_reload(rest));if(mine)p.push(loadLp());return Promise.all(p)};

const pendLp=()=>S.lp.filter(p=>p.status==='pending').length;
const _badge=badgeFor;
badgeFor=function(k){return k==='lessons'&&isAdmin()?pendLp():_badge(k)};
const _page=page;
page=function(){return tab==='lessons'?vLP():_page()};

const mine=()=>S.lp;
const myName=()=>(me.full_name||'').trim()||String(me.email||'').split('@')[0];
const shown=()=>mine().filter(p=>(ui.lpf==='all'||p.status===ui.lpf)&&(!ui.lpw||p.week_start===ui.lpw));
const bdg=s=>badge(ST[s][0],ST[s][1]);
function row(p){return`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="lp-open" data-id="${p.id}"><div class="chip ${p.status==='approved'?'ok':p.status==='pending'?'warn':p.status==='rejected'?'bad':''}">${ic('book',20)}</div><div class="fl"><b class="ell" style="display:block">${esc(p.subject)} · <span class="mut" style="font-weight:500">${esc(wText(p.week_start))}</span></b><span class="mut xs ell" style="display:block" dir="auto">${esc(p.teacher_name)} — ${esc(p.activity.replace(/\s+/g,' ').slice(0,90))}</span></div>${bdg(p.status)}${ic('chev',18)}</button>`}
function vLP(){
const ad=isAdmin(),l=shown(),n=pendLp(),flt=['all','draft','pending','approved','rejected'];
const fl={all:'All',draft:'Drafts',pending:ad?'To approve':'Waiting',approved:'Approved',rejected:'Returned'};
return head('Lesson plans',ad?'Drafts, waiting, approved and returned plans from all teachers':'Write weekly plans and send them to the office for approval',ad?'':`<button class="btn p" data-a="lp-new">${ic('plus',16)} New plan</button>`)+
(ad&&n?`<div class="msg info" role="status">${ic('bell',16)} <b>${n}</b> lesson plan${n===1?'':'s'} waiting for your approval.</div>`:'')+
`<div class="seg">${flt.map(k=>`<button data-a="lpf" data-v="${k}" aria-pressed="${ui.lpf===k}">${fl[k]}</button>`).join('')}</div>
<div class="row nw" style="margin-bottom:12px"><select data-i="lpw" aria-label="Week" class="fl"><option value="">All weeks</option>${WEEKS.map(w=>`<option value="${w.v}" ${ui.lpw===w.v?'selected':''}>${esc(wLabel(w))}</option>`).join('')}</select><button class="btn" data-a="lp-dlall" ${l.length?'':'disabled'}>${ic('download',16)} Download all (${l.length})</button></div>
<div class="card pad0">${l.length?l.map(row).join(''):empty('book',mine().length?'No lesson plans match':'No lesson plans yet',ad?'Plans appear here when teachers write them.':'Press New plan to write one.')}</div>`}

/* ---------- sheets ---------- */
function formSheet(p){p=p||{};const ro=p.id&&p.status==='approved';
if(ro)return viewSheet(p,'<div class="msg ok" role="status">This plan is approved and locked. Ask the office if it needs to change.</div>');
return`<h2>${p.id?'Edit lesson plan':'New lesson plan'}</h2>${p.status==='rejected'?`<div class="msg err mt2" role="alert"><b>Returned by ${esc(p.decided_by_name||'the office')}.</b>${p.admin_note?'<br>'+esc(p.admin_note):''}</div>`:''}
<form data-s="lp-save" data-id="${p.id||''}" class="mt" novalidate>
<label class="f"><span>Week *</span><select name="week">${wOpts(p.week_start||curWeek())}</select></label>
<label class="f"><span>Subject *</span><select name="subject">${SUBJECTS.map(s=>`<option ${p.subject===s?'selected':''}>${s}</option>`).join('')}</select></label>
<label class="f"><span>Teacher name (filled in automatically)</span><input name="tname" dir="auto" maxlength="80" value="${esc(p.teacher_name||myName())}"></label>
<label class="f"><span>Activity *</span><textarea name="activity" dir="auto" rows="9" maxlength="3000" required>${esc(p.activity||'')}</textarea></label>
<div class="row"><button type="submit" name="go" value="draft" class="btn fl">${p.status==='pending'?'Withdraw to draft':'Save draft'}</button><button type="submit" name="go" value="send" class="btn p fl">${ic('send',16)} ${p.status==='pending'?'Save and keep sent':'Send for approval'}</button></div>
<div class="row mt2">${p.id?`<button type="button" class="btn fl" data-a="lp-dl" data-id="${p.id}">${ic('download',16)} Download PDF</button><button type="button" class="btn d fl" data-a="lp-del" data-id="${p.id}">${ic('trash',16)} Delete</button>`:''}<button type="button" class="btn g fl" data-a="close">Close</button></div></form>`}
function viewSheet(p,top){const ad=isAdmin();
return`<h2>${esc(p.subject)} lesson plan</h2><div class="mut sm mt2">${esc(wText(p.week_start))} · ${esc(p.teacher_name)}</div><div class="mt2">${bdg(p.status)}</div>${top||''}
<div class="card mt" style="white-space:pre-wrap;overflow-wrap:anywhere" dir="auto">${esc(p.activity)}</div>
${p.decided_at&&p.status!=='pending'?`<p class="mut xs">${p.status==='approved'?'Approved':'Returned'} by ${esc(p.decided_by_name||'the office')} on ${esc(fdate(String(p.decided_at).slice(0,10)))}</p>`:''}
${ad&&p.status!=='draft'?`<form data-s="lp-decide" data-id="${p.id}" class="mt" novalidate><label class="f"><span>Note to the teacher (optional)</span><textarea name="note" dir="auto" rows="3" maxlength="500">${esc(p.admin_note||'')}</textarea></label><div class="row">${p.status!=='approved'?`<button type="submit" name="go" value="approved" class="btn p fl">${ic('ok',16)} Approve</button>`:''}${p.status!=='rejected'?`<button type="submit" name="go" value="rejected" class="btn d fl">Return for changes</button>`:''}</div></form>`:''}
<div class="row mt2"><button type="button" class="btn fl" data-a="lp-dl" data-id="${p.id}">${ic('download',16)} Download PDF</button>${ad?`<button type="button" class="btn d fl" data-a="lp-del" data-id="${p.id}">${ic('trash',16)} Delete</button>`:''}<button type="button" class="btn g fl" data-a="close">Close</button></div>`}
const open=p=>openSheet(isAdmin()?viewSheet(p,p.admin_note&&p.status==='rejected'?`<div class="msg err mt2">${esc(p.admin_note)}</div>`:''):formSheet(p));

/* ---------- PDF ---------- */
function pdfPage(p){const w=wText(p.week_start),ap=p.status==='approved';
const r=(k,v)=>`<b>${k}</b><span dir="auto">${v==null||v===''?'–':esc(v)}</span>`;
return`<section class="rb2"><div class="rb2-h"><img src="${LOGO}" alt=""><div><b>${SCHOOL}</b><span>Weekly Lesson Plan</span></div><div class="r">${esc(w)}</div></div>
<div class="rb2-b"><div class="rb2-dl">${r('Week',w)}${r('Subject',p.subject)}${r('Teacher',p.teacher_name)}${r('Status',ST[p.status][0])}${r('Sent for approval',p.submitted_at?fdate(String(p.submitted_at).slice(0,10)):'')}</div>
<div class="rb2-g"><h3>Activity</h3><div class="rb2-box" dir="auto" style="font-size:13px;line-height:1.55">${esc(p.activity)}</div></div>
${p.admin_note&&p.status!=='approved'?`<div><h3>Note from the office</h3><div class="rb2-box" dir="auto">${esc(p.admin_note)}</div></div>`:''}
<div class="rb2-sg"><div><div class="rb2-sl"></div><b dir="auto">${esc(p.teacher_name)}</b><br>Prepared by</div><div><div class="rb2-sl">${ap?'<b style="color:#1a7f37;letter-spacing:.08em">APPROVED</b>':''}</div><b dir="auto">${ap?esc(p.decided_by_name||'School office'):'–'}</b><br>${ap?'Approved on '+esc(fdate(String(p.decided_at).slice(0,10))):'Not approved yet'}</div></div></div>
<div class="rb2-f"><span>${SCHOOL} · Lesson plan</span><span>${esc(p.subject)}</span><span>Page 1 of 1</span></div></section>`}
const F=window.RB2;
const dl=(list,file)=>F.makePdf(list,file,pdfPage);
const fnm=p=>'Lesson-Plan-'+F.fname(p.subject)+'-'+F.fname('Week '+((wOf(p.week_start)||{}).n||p.week_start))+(isAdmin()?'-'+F.fname(p.teacher_name):'')+'.pdf';

/* ---------- events ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,2)!=='lp')return;const id=t.dataset.id,p=S.lp.find(x=>x.id===id);
if(a==='lpf'){ui.lpf=t.dataset.v;return redraw()}
if(a==='lp-new')return openSheet(formSheet());
if(a==='lp-open'&&p)return open(p);
if(a==='lp-dl'&&p)return dl([p],fnm(p));
if(a==='lp-dlall'){const l=shown();if(!l.length)return;return dl(l,'Lesson-Plans'+(ui.lpw?'-Week-'+((wOf(ui.lpw)||{}).n||''):'-All-weeks')+(ui.lpf!=='all'?'-'+ui.lpf:'')+'.pdf')}
if(a==='lp-del'&&p)return ask('Delete lesson plan?',p.subject+' · '+wText(p.week_start)+'. This cannot be undone.','Delete',true).then(ok=>ok&&guard(async()=>{await must(sb.from('lesson_plans').delete().eq('id',id));await reload('lp');closeSheet();redraw();toast('Lesson plan deleted')}))});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.i==='lpw'){ui.lpw=t.value;redraw()}});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(s!=='lp-save'&&s!=='lp-decide')return;e.preventDefault();e.stopImmediatePropagation();
const v=fm(f),go=(e.submitter&&e.submitter.value)||'',id=f.dataset.id;
if(s==='lp-decide')return guard(async()=>{if(go!=='approved'&&go!=='rejected')return;await must(sb.from('lesson_plans').update({status:go,admin_note:nul(v.note)}).eq('id',id));await reload('lp');closeSheet();redraw();toast(go==='approved'?'Lesson plan approved':'Returned to the teacher')});
guard(async()=>{const tn=(v.tname||'').trim()||myName(),act=(v.activity||'').trim();
if(!wOf(v.week))return toast('Choose a week',true);if(!SUBJECTS.includes(v.subject))return toast('Choose a subject',true);if(!tn)return toast('Enter the teacher name',true);if(!act)return toast('Write the activity',true);
const row={week_start:v.week,subject:v.subject,teacher_name:tn,activity:act,status:go==='send'?'pending':'draft'};
const r=id?await sb.from('lesson_plans').update(row).eq('id',id):await sb.from('lesson_plans').insert(Object.assign({teacher_user:me.user_id},row));
if(r.error){if(r.error.code==='23505')return toast('You already have a plan for this week and subject. Open it from the list instead.',true);throw r.error}
await reload('lp');closeSheet();redraw();toast(go==='send'?'Sent to the office for approval':'Draft saved')})},true);
if(me)draw();
})();
