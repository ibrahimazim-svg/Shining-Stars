/* Report books + salaries. Extends portal.js (loaded after it). */
(function(){
const st=document.createElement('style');
st.textContent=`#pb{display:none}
.rb-page{font:13px/1.5 'Public Sans',system-ui,sans-serif;color:#111;background:#fff}
.rb-page header{display:flex;gap:14px;align-items:center;border-bottom:3px solid #D6191F;padding-bottom:10px;margin-bottom:14px}
.rb-page header img{width:60px;height:60px;border-radius:12px;object-fit:cover}
.rb-page h1{font-size:22px;margin:0;color:#D6191F}
.rb-page header p{margin:0}.rb-page .rbs{color:#555}
.rb-page h2{font-size:14px;margin:16px 0 6px;border-bottom:1px solid #ddd;padding-bottom:3px}
.rb-page h2 small{font-weight:400;color:#666}
.rbt{width:100%;border-collapse:collapse}.rbt th,.rbt td{border:1px solid #ccc;padding:6px 8px;text-align:start}.rbt th{background:#f5f5f5;white-space:nowrap}
.rbk{list-style:none;margin:0;padding:0;columns:2;column-gap:16px}.rbk li{padding:3px 0;break-inside:avoid}.rbk b{display:inline-block;width:18px}.rbk .y b{color:#1a7f37}
.rbc{white-space:pre-wrap;margin:0}
.rb-page footer{display:flex;gap:24px;margin-top:48px}.rb-page footer div{flex:1;font-size:12px;color:#444}.rb-page footer i{display:block;border-bottom:1px solid #111;height:34px;margin-bottom:4px}
@media print{@page{size:A4;margin:14mm}html,body{background:#fff!important}body>*:not(#pb){display:none!important}#pb{display:block!important}.rb-page{break-after:page;page-break-after:always}.rb-page:last-child{break-after:auto;page-break-after:auto}}`;
document.head.appendChild(st);

TABS.admin.splice(4,0,['reports','Report books','book']);
TABS.admin.splice(5,0,['salary','Salaries','wallet']);
TABS.teacher.splice(4,0,['reports','Report books','book'],['salary','My salary','wallet']);
S.reports=[];S.sal=[];

const _load=load;
load=async function(){await _load();await loadBooks()};
async function loadBooks(){
[S.reports,S.sal]=await Promise.all([all(()=>sb.from('report_books').select('*').order('created_at',{ascending:false}).order('id')),all(()=>sb.from('salaries').select('*').order('month',{ascending:false}).order('id'))])}
const _reload=reload;
reload=function(k){const ks=[].concat(k),mine=ks.filter(x=>x==='reports'||x==='sal'),rest=ks.filter(x=>x!=='reports'&&x!=='sal');
const p=[];if(rest.length)p.push(_reload(rest));
if(mine.length)p.push(loadBooks());
return Promise.all(p)};
const _home=vHome;
vHome=function(){const h=_home();if(isAdmin())return h;
const n=new Date(),m=today().slice(0,7),dim=new Date(n.getFullYear(),n.getMonth()+1,0).getDate(),x=salOf(me.user_id,m),
card=x?`<button class="card" style="width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="tab" data-t="salary"><div class="ch"><h2>${ic('wallet',18)} My salary · ${esc(monthName(m))}</h2>${x.paid_on?badge('Paid','ok'):badge('Not paid yet','warn')}</div><div class="row sp nw mt2"><div><div class="xs mut">Net this month</div><b style="font-size:22px">MVR ${money(net(x))}</b></div><div style="text-align:end"><div class="xs mut">Earned so far (day ${n.getDate()} of ${dim})</div><b>MVR ${money(net(x)*n.getDate()/dim)}</b></div></div><div class="bar2 mt2"><i style="width:${Math.round(n.getDate()/dim*100)}%"></i></div></button>`
:`<button class="card" style="width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="tab" data-t="salary"><div class="ch"><h2>${ic('wallet',18)} My salary</h2>${badge('Not set yet')}</div><p class="sm mut">The office has not added this month’s salary yet.</p></button>`;
const k='</p></div></div>',i=h.indexOf(k);return i<0?card+h:h.slice(0,i+k.length)+card+h.slice(i+k.length)};
const _page=page;
page=function(){return tab==='reports'?vReports():tab==='salary'?(isAdmin()?vSalAdmin():vSalMine()):_page()};
AUDG.salaries=/^salaries/;AUDG.reports=/^report_books/;

const repOf=(sid,term)=>S.reports.find(r=>r.student_id===sid&&r.term===term);
const salOf=(uid,m)=>S.sal.find(x=>x.teacher_user===uid&&x.month===m);
const net=x=>Number(x.basic||0)+Number(x.allowance||0)-Number(x.deductions||0);
const rbTerm=(y,k)=>{const r={1:['01-01','04-30'],2:['05-01','08-31'],3:['09-01','12-31']}[k];return{term:`Term ${k} ${y}`,from:`${y}-${r[0]}`,to:`${y}-${r[1]}`}};
const rbDef=()=>{const n=new Date(),m=n.getMonth();return rbTerm(n.getFullYear(),m<4?1:m<8?2:3)};
const attOf=(sid,from,to)=>all(()=>sb.from('attendance').select('*').eq('student_id',sid).gte('day',from).lte('day',to).order('day'));
function mkSnap(s,att){const c=k=>att.filter(a=>a.status===k).length;
return{name:s.name,reg_no:s.reg_no,class_name:s.class_name,dob:s.dob,att:{present:c('present'),absent:c('absent'),late:c('late'),marked:att.length},items:S.items.filter(i=>i.active).map(i=>({title:i.title,done:S.marks.some(m=>m.student_id===s.id&&m.item_id===i.id&&m.done)}))}}
function printHtml(h){const o=$('pb');if(o)o.remove();const d=document.createElement('div');d.id='pb';d.innerHTML=h;document.body.appendChild(d);setTimeout(()=>window.print(),80)}
function rbHtml(x){const s=x.snap||{},a=s.att||{},its=s.items||[],done=its.filter(i=>i.done).length,pct=a.marked?Math.round(((a.present||0)+(a.late||0))/a.marked*100):null;
return`<section class="rb-page"><header><img src="${LOGO}" alt=""><div><h1>Shining Stars Pre-school</h1><p>Report book · ${esc(x.term)}</p><p class="rbs">${esc(fdate(x.from_date))} – ${esc(fdate(x.to_date))}</p></div></header>
<table class="rbt"><tr><th>Student</th><td dir="auto">${esc(s.name)}</td><th>Reg. no.</th><td>${esc(s.reg_no||'–')}</td></tr><tr><th>Class</th><td>${esc(s.class_name||'–')}</td><th>Age</th><td>${s.dob?esc(ageOf(s.dob)):'–'}</td></tr></table>
<h2>Attendance</h2><table class="rbt"><tr><th>Present</th><td>${a.present||0}</td><th>Late</th><td>${a.late||0}</td><th>Absent</th><td>${a.absent||0}</td><th>Days marked</th><td>${a.marked||0}${pct==null?'':` (${pct}%)`}</td></tr></table>
<h2>Learning progress <small>${done} of ${its.length}</small></h2><ul class="rbk">${its.map(i=>`<li class="${i.done?'y':''}"><b>${i.done?'✓':'○'}</b>${esc(i.title)}</li>`).join('')||'<li>No checklist items</li>'}</ul>
${x.effort?`<h2>Effort</h2><p>${esc(x.effort)}</p>`:''}${x.comment?`<h2>Teacher’s comment</h2><p class="rbc" dir="auto">${esc(x.comment)}</p>`:''}${x.next_steps?`<h2>Next steps</h2><p class="rbc" dir="auto">${esc(x.next_steps)}</p>`:''}
<footer><div><i></i>Class teacher${s.teacher?': '+esc(s.teacher):''}</div><div><i></i>Principal</div><div><i></i>Parent</div></footer></section>`}
const rbFrom=r=>({snap:r.snapshot,term:r.term,from_date:r.from_date,to_date:r.to_date,effort:r.effort,comment:r.comment,next_steps:r.next_steps});

function rbRow(s){const r=ui.rb&&repOf(s.id,ui.rb.term);
return`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="rb-open" data-id="${s.id}">${av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs">${esc([s.reg_no,s.class_name].filter(Boolean).join(' · ')||'No details')}</span></div>${r?badge(r.effort||'Saved','ok'):badge('Not started','warn')}${ic('chev',18)}</button>`}
function rbClass(){return active().filter(s=>!ui.rbc||s.class_name===ui.rbc)}
function rbList(){const q=(ui.rbq||'').trim().toLowerCase(),l=rbClass().filter(s=>!q||s.name.toLowerCase().includes(q)||String(s.reg_no||'').toLowerCase().includes(q));return l.length?l.map(rbRow).join(''):empty('users','No students')}
function vReports(){
if(!ui.rb)ui.rb=rbDef();
const t=ui.rb,y=new Date().getFullYear(),pre=[];[y,y-1].forEach(yy=>[1,2,3].forEach(k=>pre.push(rbTerm(yy,k))));
const cl=[...new Set(active().map(s=>s.class_name).filter(Boolean))].sort(),saved=rbClass().filter(s=>repOf(s.id,t.term)).length;
return head('Report books','Generate, save and print each child’s report')+
`<div class="card"><label class="f"><span>Term</span><select data-i="rbpre">${pre.map(p=>`<option value="${esc(p.term)}" ${p.term===t.term?'selected':''}>${esc(p.term)}</option>`).join('')}</select></label><div class="g2"><label class="f" style="margin:0"><span>From</span><input type="date" data-i="rbfrom" value="${t.from}"></label><label class="f" style="margin:0"><span>To</span><input type="date" data-i="rbto" value="${t.to}"></label></div><p class="xs mut mt2">Attendance is counted between these dates. Learning progress comes from the Checklist.</p></div>
<div class="grid">${kpi('ok','Saved',saved,'ok','of '+rbClass().length)}${kpi('list','Checklist items',S.items.filter(i=>i.active).length,'info')}</div>
<div class="srch">${ic('search',18)}<input data-i="rbq" type="search" placeholder="Search student" value="${esc(ui.rbq||'')}" aria-label="Search students"></div>
<div class="row nw mt2"><select data-i="rbc" class="fl" aria-label="Class"><option value="">All classes</option>${cl.map(x=>`<option ${ui.rbc===x?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('')}</select><button class="btn" data-a="rb-printall" ${saved?'':'disabled'}>${ic('file',16)} Print all (${saved})</button></div>
<div class="card pad0 mt" id="rblist">${rbList()}</div>`}
function rbSheet(){
const d=ui.rbd,s=stu(d.sid),a=d.snap.att,its=d.snap.items,done=its.filter(i=>i.done).length;
return openSheet(`<div class="row nw">${av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm">${esc(d.term)} · ${esc(fdate(d.from))} – ${esc(fdate(d.to))}</div><div class="mt2">${d.id?badge('Saved','ok'):badge('Not saved yet','warn')}</div></div></div>
<div class="grid mt">${kpi('check','Present',a.present+a.late,'ok',a.late+' late · '+a.absent+' absent')}${kpi('list','Skills learned',done+'/'+its.length,'info')}</div>
<details class="card flat"><summary>Skills (${done}/${its.length})</summary><div class="mt2">${its.map(i=>`<div class="sm">${i.done?'✓':'○'} ${esc(i.title)}</div>`).join('')||'<span class="mut sm">No checklist items</span>'}</div></details>
<form data-s="rb-save" class="mt" novalidate><label class="f"><span>Effort</span><select name="effort"><option value="">–</option>${['Excellent','Very good','Good','Needs support'].map(e=>`<option ${d.effort===e?'selected':''}>${e}</option>`).join('')}</select></label>
<label class="f"><span>Teacher’s comment</span><textarea name="comment" dir="auto" maxlength="2000" rows="4">${esc(d.comment||'')}</textarea></label>
<label class="f"><span>Next steps</span><textarea name="next_steps" dir="auto" maxlength="1000" rows="2">${esc(d.next_steps||'')}</textarea></label>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="rb-print">Print / PDF</button></div>
<div class="row mt2"><button type="button" class="btn fl" data-a="rb-refresh">Refresh data</button>${isAdmin()&&d.id?`<button type="button" class="btn d fl" data-a="rb-del">Delete</button>`:''}</div>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button></form>`)}
function rbVals(){const f=document.querySelector('#ov form[data-s=rb-save]');return f?fm(f):{}}
function rbKeep(){const v=rbVals(),d=ui.rbd;if(d){d.effort=nul(v.effort);d.comment=v.comment||'';d.next_steps=v.next_steps||''}}

const mnav=m=>{const [y,n]=m.split('-').map(Number),mv=d=>{const x=new Date(y,n-1+d,1);return x.getFullYear()+'-'+pad(x.getMonth()+1)};
return`<div class="card"><div class="row sp nw"><button class="btn s" data-a="month" data-v="${mv(-1)}" aria-label="Previous month">${ic('back',16)}</button><b>${monthName(m)}</b><button class="btn s" data-a="month" data-v="${mv(1)}" aria-label="Next month">${ic('chev',16)}</button></div></div>`};
function vSalAdmin(){
const m=ui.month,ts=S.profiles.filter(p=>p.role==='teacher'&&p.active),rows=ts.map(t=>({t,s:salOf(t.user_id,m)}));
const set=rows.filter(r=>r.s),paid=set.filter(r=>r.s.paid_on),unp=set.filter(r=>!r.s.paid_on),sum=l=>l.reduce((a,r)=>a+net(r.s),0);
return head('Salaries',ts.length+' active teacher'+(ts.length===1?'':'s'),`<button class="btn" data-a="exp-sal">${ic('download',16)} Export</button>`)+mnav(m)+
`<div class="grid">${kpi('wallet','Payroll',money(sum(set)),'info',set.length+' set')}${kpi('ok','Paid',money(sum(paid)),'ok',paid.length+' teachers')}${kpi('alert','To pay',money(sum(unp)),unp.length?'warn':'ok',unp.length+' teachers')}${kpi('users','Not set',rows.length-set.length,rows.length-set.length?'warn':'ok')}</div>
<div class="card pad0">${rows.length?rows.map(({t,s})=>`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="sal" data-id="${t.user_id}">${av(t.full_name||t.email)}<div class="fl"><b class="ell" style="display:block">${esc(t.full_name||t.email)}</b><span class="mut xs">${s?(s.paid_on?'Paid '+fdate(s.paid_on):'Not paid yet'):'No salary set'}</span></div><div style="text-align:end"><b>${s?money(net(s)):'–'}</b><div>${s?(s.paid_on?badge('Paid','ok'):badge('Unpaid','warn')):badge('—')}</div></div></button>`).join(''):empty('users','No teachers yet','Add teachers in Staff.')}</div>`}
function salSheet(uid){
const t=profOf(uid),m=ui.month,s=salOf(uid,m)||{};
const prev=S.sal.filter(x=>x.teacher_user===uid&&x.month<m).sort((a,b)=>a.month<b.month?1:-1)[0]||{};
const v=(k,d)=>s[k]!=null?s[k]:(prev[k]!=null?prev[k]:d);
return openSheet(`<h2 class="wrap">${esc(t.full_name||t.email)}</h2><p class="mut sm">${monthName(m)}${!s.id&&prev.id?' · pre-filled from '+monthName(prev.month):''}</p>
<form data-s="sal-save" data-id="${uid}" class="mt" novalidate><div class="g2"><label class="f"><span>Basic (MVR)</span><input name="basic" type="number" min="0" step="0.01" inputmode="decimal" value="${v('basic','')}" required></label><label class="f"><span>Allowance</span><input name="allowance" type="number" min="0" step="0.01" inputmode="decimal" value="${v('allowance',0)}"></label><label class="f"><span>Deductions</span><input name="deductions" type="number" min="0" step="0.01" inputmode="decimal" value="${s.deductions!=null?s.deductions:0}"></label><label class="f"><span>Paid on</span><input name="paid_on" type="date" max="${today()}" value="${s.paid_on||''}"></label></div>
<label class="f"><span>Note</span><input name="note" dir="auto" maxlength="300" value="${esc(s.note||'')}"></label>
<p class="xs mut" style="margin:-4px 0 12px">Leave “Paid on” empty if not paid yet. Only you and this teacher can see these figures.</p>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="sal-paid">Mark paid today</button></div>${s.id?`<button type="button" class="btn d blk mt2" style="min-height:40px;font-size:14px" data-a="sal-del" data-id="${s.id}">Remove this month</button>`:''}<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button></form>`)}
function vSalMine(){
const l=S.sal.filter(x=>x.teacher_user===me.user_id).sort((a,b)=>a.month<b.month?1:-1),cur=l[0],yr=today().slice(0,4);
const ytd=l.filter(x=>x.paid_on&&x.month.slice(0,4)===yr).reduce((a,x)=>a+net(x),0);
return head('My salary','Only you and the office can see this')+
(cur?`<div class="grid">${kpi('wallet',monthName(cur.month),money(net(cur)),cur.paid_on?'ok':'warn',cur.paid_on?'Paid '+fdate(cur.paid_on):'Not paid yet')}${kpi('check','Paid in '+yr,money(ytd),'info')}</div>`:'')+
`<div class="card pad0">${l.length?l.map(x=>`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="sal-slip" data-id="${x.id}"><div class="chip ${x.paid_on?'ok':'warn'}">${ic('wallet',20)}</div><div class="fl"><b>${monthName(x.month)}</b><div class="mut xs">${x.paid_on?'Paid '+fdate(x.paid_on):'Not paid yet'}</div></div><div style="text-align:end"><b>${money(net(x))}</b></div>${ic('chev',18)}</button>`).join(''):empty('wallet','No salary records yet','The office will add them here.')}</div>`}
function slipRows(x){return`<dt>Basic</dt><dd>MVR ${money(x.basic)}</dd><dt>Allowance</dt><dd>MVR ${money(x.allowance)}</dd><dt>Deductions</dt><dd>− MVR ${money(x.deductions)}</dd><dt><b>Net salary</b></dt><dd><b>MVR ${money(net(x))}</b></dd><dt>Status</dt><dd>${x.paid_on?'Paid on '+esc(fdate(x.paid_on)):'Not paid yet'}</dd>${x.note?`<dt>Note</dt><dd dir="auto">${esc(x.note)}</dd>`:''}`}
function slipSheet(id){const x=S.sal.find(r=>r.id===id);if(!x)return;
return openSheet(`<h2>${monthName(x.month)}</h2><p class="mut sm">${esc(me.full_name||me.email)}</p><dl class="dl mt">${slipRows(x)}</dl><div class="row"><button class="btn p fl" data-a="sal-print" data-id="${id}">${ic('file',16)} Print payslip</button><button class="btn fl" data-a="close">Close</button></div>`)}
function slipHtml(x,name){return`<section class="rb-page"><header><img src="${LOGO}" alt=""><div><h1>Shining Stars Pre-school</h1><p>Payslip · ${esc(monthName(x.month))}</p></div></header><table class="rbt"><tr><th>Name</th><td>${esc(name)}</td></tr><tr><th>Basic</th><td>MVR ${money(x.basic)}</td></tr><tr><th>Allowance</th><td>MVR ${money(x.allowance)}</td></tr><tr><th>Deductions</th><td>MVR ${money(x.deductions)}</td></tr><tr><th>Net salary</th><td><b>MVR ${money(net(x))}</b></td></tr><tr><th>Status</th><td>${x.paid_on?'Paid on '+esc(fdate(x.paid_on)):'Not paid yet'}</td></tr></table><footer><div><i></i>Authorised signature</div><div><i></i>Received by</div></footer></section>`}

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id;
if(a==='rb-open')return guard(async()=>{const s=stu(id),T=ui.rb,r=repOf(id,T.term);
ui.rbd=r?{sid:id,id:r.id,term:r.term,from:r.from_date,to:r.to_date,snap:r.snapshot&&r.snapshot.att?r.snapshot:mkSnap(s,await attOf(id,r.from_date,r.to_date)),effort:r.effort,comment:r.comment||'',next_steps:r.next_steps||''}:{sid:id,id:null,term:T.term,from:T.from,to:T.to,snap:mkSnap(s,await attOf(id,T.from,T.to)),effort:null,comment:'',next_steps:''};
rbSheet()});
if(a==='rb-refresh')return guard(async()=>{rbKeep();const d=ui.rbd;d.snap=mkSnap(stu(d.sid),await attOf(d.sid,d.from,d.to));rbSheet();toast('Data refreshed. Press Save to keep it.')});
if(a==='rb-print'){rbKeep();const d=ui.rbd;return printHtml(rbHtml({snap:Object.assign({teacher:me.full_name},d.snap),term:d.term,from_date:d.from,to_date:d.to,effort:d.effort,comment:d.comment,next_steps:d.next_steps}))}
if(a==='rb-printall'){const T=ui.rb,l=rbClass().map(s=>repOf(s.id,T.term)).filter(Boolean);if(!l.length)return toast('No saved report books for this term',true);return printHtml(l.map(r=>rbHtml(rbFrom(r))).join(''))}
if(a==='rb-del')return ask('Delete report book?','This removes the saved report book for this term.','Delete',true).then(ok=>ok&&guard(async()=>{await must(sb.from('report_books').delete().eq('id',ui.rbd.id));await reload('reports');S.audit=null;closeSheet();redraw();toast('Deleted')}));
if(a==='sal')return salSheet(id);
if(a==='sal-paid'){const f=document.querySelector('#ov form[data-s=sal-save]');if(f){f.elements.paid_on.value=today();f.requestSubmit()}return}
if(a==='sal-del')return ask('Remove salary record?','Removes this month’s salary record for the teacher.','Remove',true).then(ok=>ok&&guard(async()=>{await must(sb.from('salaries').delete().eq('id',id));await reload('sal');S.audit=null;closeSheet();redraw();toast('Removed')}));
if(a==='sal-slip')return slipSheet(id);
if(a==='sal-print'){const x=S.sal.find(r=>r.id===id);if(x)printHtml(slipHtml(x,me.full_name||me.email));return}
if(a==='exp-sal'){const m=ui.month;return download(`salaries-${m}.csv`,csv([['Teacher','Email','Basic','Allowance','Deductions','Net','Paid on','Note']].concat(S.profiles.filter(p=>p.role==='teacher'&&p.active).map(p=>{const s=salOf(p.user_id,m);return[p.full_name,p.email,s?s.basic:'',s?s.allowance:'',s?s.deductions:'',s?net(s):'',s?s.paid_on:'',s?s.note:'']}))))}
});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.i==='rbq'){ui.rbq=t.value;const l=$('rblist');if(l)l.innerHTML=rbList()}});
document.addEventListener('change',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(!i||i.slice(0,2)!=='rb')return;
if(i==='rbpre'){const [,k,y]=t.value.match(/^Term (\d) (\d{4})$/)||[];if(k)ui.rb=rbTerm(+y,+k)}
if(i==='rbfrom'||i==='rbto'){const f=i==='rbfrom'?t.value:ui.rb.from,to=i==='rbto'?t.value:ui.rb.to;if(!f||!to)return;if(f>to){toast('The start date must be before the end date',true);return redraw()}ui.rb=Object.assign({},ui.rb,{from:f,to})}
if(i==='rbc')ui.rbc=t.value;
redraw()});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(s!=='rb-save'&&s!=='sal-save')return;e.preventDefault();const d=fm(f),id=f.dataset.id;
if(s==='rb-save')return guard(async()=>{const r=ui.rbd,row={student_id:r.sid,term:r.term,from_date:r.from,to_date:r.to,effort:nul(d.effort),comment:nul(d.comment),next_steps:nul(d.next_steps),snapshot:Object.assign({},r.snap,{teacher:me.full_name})};
await must(sb.from('report_books').upsert(row,{onConflict:'student_id,term'}));await reload('reports');S.audit=null;const n=repOf(r.sid,r.term);Object.assign(r,{id:n&&n.id,effort:row.effort,comment:row.comment||'',next_steps:row.next_steps||'',snap:row.snapshot});redraw();rbSheet();toast('Report book saved')});
if(s==='sal-save')return guard(async()=>{const b=Number(d.basic),al=d.allowance===''?0:Number(d.allowance),de=d.deductions===''?0:Number(d.deductions);
if(d.basic===''||!(b>=0)||!(al>=0)||!(de>=0))return toast('Enter valid amounts',true);
await must(sb.from('salaries').upsert({teacher_user:id,month:ui.month,basic:b,allowance:al,deductions:de,paid_on:nul(d.paid_on),note:nul(d.note)},{onConflict:'teacher_user,month'}));await reload('sal');S.audit=null;closeSheet();redraw();toast('Saved')})});
if(me)loadBooks().then(()=>draw()).catch(x=>toast(errText(x),true));
})();
