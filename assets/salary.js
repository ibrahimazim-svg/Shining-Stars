/* Salaries v3: fixed monthly amount per teacher, paid for working days only (Sun-Thu, no public holidays), late days paid in full, only absent days deducted. Overrides the salary views from books.js. Loaded after tatt.js. */
(function(){
const gross=x=>Number(x.basic||0)+Number(x.allowance||0)+Number(x.bonus||0);
const net=x=>Math.max(0,gross(x)-Number(x.att_deduction||0)-Number(x.deductions||0));
const r2=n=>Math.round(n*100)/100;
const salOf=(u,m)=>S.sal.find(x=>x.teacher_user===u&&x.month===m);
const nameOf=p=>(p&&(p.full_name||p.email))||'Teacher';
S.pay=[];
const payOf=uid=>S.pay.find(x=>x.teacher_user===uid);
const loadPay=async()=>{S.pay=await all(()=>sb.from('teacher_pay').select('*').order('teacher_user'))};
const _load=load;load=async function(){await _load();await loadPay()};
const _reload=reload;reload=function(k){const ks=[].concat(k),m=ks.includes('pay'),rest=ks.filter(x=>x!=='pay'),p=[];if(rest.length)p.push(_reload(rest));if(m)p.push(loadPay());return Promise.all(p)};
const monthlyOf=(uid)=>{const p=payOf(uid);if(p)return Number(p.amount);const l=S.sal.filter(x=>x.teacher_user===uid).sort((a,b)=>a.month<b.month?1:-1)[0];return l?Number(l.basic):null};
const RULE='Paid for working days only: Sunday to Thursday, not Friday, Saturday or public holidays. Late days are paid in full. Only absent days are deducted.';
function calc(uid,m,basic){const st=TA.stats(uid,m),rate=st.total?basic/st.total:0;return{st,rate:r2(rate),amount:r2(st.absent*rate)}}
function earned(x,uid){const st=TA.stats(uid,x.month),per=st.total?gross(x)/st.total:0;return{st,per,v:Math.max(0,r2(per*(st.present+st.late+st.leave)))}}
const mnav=m=>{const [y,n]=m.split('-').map(Number),mv=d=>{const x=new Date(y,n-1+d,1);return x.getFullYear()+'-'+pad(x.getMonth()+1)};
return`<div class="card"><div class="row sp nw"><button class="btn s" data-a="month" data-v="${mv(-1)}" aria-label="Previous month">${ic('back',16)}</button><b>${monthName(m)}</b><button class="btn s" data-a="month" data-v="${mv(1)}" aria-label="Next month">${ic('chev',16)}</button></div></div>`};
function printHtml(h){const o=$('pb');if(o)o.remove();const d=document.createElement('div');d.id='pb';d.innerHTML=h;document.body.appendChild(d);setTimeout(()=>window.print(),80)}
const chips=st=>`${badge('P '+st.present,'ok')} ${badge('L '+st.late,st.late?'warn':'')} ${badge('A '+st.absent,st.absent?'bad':'')}${st.leave?' '+badge('Lv '+st.leave,'info'):''}`;

function vSalA(){const m=ui.month;TA.need(m);const ts=TA.teachers(),rows=ts.map(t=>({t,s:salOf(t.user_id,m),a:TA.stats(t.user_id,m)}));
const set=rows.filter(r=>r.s),paid=set.filter(r=>r.s.paid_on),unp=set.filter(r=>!r.s.paid_on),sum=l=>l.reduce((a,r)=>a+net(r.s),0);
return head('Salaries',ts.length+' active teacher'+(ts.length===1?'':'s'),`<button class="btn" data-a="sal2-exp">${ic('download',16)} Export</button>`)+mnav(m)+(rows.some(r=>!r.s&&payOf(r.t.user_id))?`<button class="btn p blk" style="margin-bottom:12px" data-a="sal2-gen">${ic('plus',16)} Create ${esc(monthName(m))} salaries for all</button>`:'')+
`<div class="grid">${kpi('wallet','Payroll',money(sum(set)),'info',set.length+' set')}${kpi('ok','Paid',money(sum(paid)),'ok',paid.length+' teachers')}${kpi('alert','To pay',money(sum(unp)),unp.length?'warn':'ok',unp.length+' teachers')}${kpi('users','Not set',rows.length-set.length,rows.length-set.length?'warn':'ok')}</div>
<div class="card pad0">${rows.length?rows.map(({t,s,a})=>`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="sal2" data-id="${t.user_id}">${av(nameOf(t))}<div class="fl"><b class="ell" style="display:block">${esc(nameOf(t))}</b><span class="mut xs">${s?(s.paid_on?'Paid '+esc(fdate(s.paid_on)):'Not paid yet'):(payOf(t.user_id)?'Monthly MVR '+money(payOf(t.user_id).amount)+' · not created for this month':'No salary set')} · A ${a.absent} · L ${a.late}</span></div><div style="text-align:end"><b>${s?money(net(s)):'–'}</b><div>${s?(s.paid_on?badge('Paid','ok'):badge('Unpaid','warn')):badge('—')}</div></div></button>`).join(''):empty('users','No teachers yet','Add teachers in the Teachers tab.')}</div>`}

function salSheet(uid){const t=profOf(uid),m=ui.month,s=salOf(uid,m)||{};
const prev=S.sal.filter(x=>x.teacher_user===uid&&x.month<m).sort((a,b)=>a.month<b.month?1:-1)[0]||{};
const v=(k,d)=>s[k]!=null?s[k]:(prev[k]!=null?prev[k]:d),basic=Number(s.basic!=null?s.basic:(payOf(uid)?payOf(uid).amount:v('basic',0))),c=calc(uid,m,basic),att=s.id?s.att_deduction:c.amount,st=c.st;
const n0=Math.max(0,basic+Number(v('allowance',0))+Number(s.bonus||0)-Number(att||0)-Number(s.deductions||0));
return openSheet(`<h2 class="wrap">${esc(nameOf(t))}</h2><p class="mut sm">${esc(monthName(m))}${!s.id&&prev.id?' · basic and allowance copied from '+esc(monthName(prev.month)):''}</p>
<div class="card flat mt2"><div class="ch"><h2>${ic('clock',16)} Attendance</h2></div><div class="row" style="flex-wrap:wrap;gap:6px">${chips(st)}${badge(st.total+' school days','')}</div><p class="xs mut mt2">Daily rate = monthly salary ÷ ${st.total} working days = <b>MVR ${money(c.rate)}</b>. ${RULE} Days on leave are not deducted.</p></div>
<form data-s="sal2-save" data-id="${uid}" class="mt" novalidate><div class="g2"><label class="f"><span>Monthly salary (MVR)</span><input name="basic" type="number" min="0" step="0.01" inputmode="decimal" value="${s.basic!=null?s.basic:(payOf(uid)?payOf(uid).amount:v('basic',''))}" required></label><label class="f"><span>Allowance</span><input name="allowance" type="number" min="0" step="0.01" inputmode="decimal" value="${v('allowance',0)}"></label><label class="f"><span>Bonus / extra</span><input name="bonus" type="number" min="0" step="0.01" inputmode="decimal" value="${s.bonus!=null?s.bonus:0}"></label><label class="f"><span>Attendance deduction</span><input name="att" type="number" min="0" step="0.01" inputmode="decimal" value="${att}"></label><label class="f"><span>Other deductions</span><input name="deductions" type="number" min="0" step="0.01" inputmode="decimal" value="${s.deductions!=null?s.deductions:0}"></label><label class="f"><span>Paid on</span><input name="paid_on" type="date" max="${today()}" value="${s.paid_on||''}"></label></div>
<button type="button" class="btn s g" data-a="sal2-calc">${ic('clock',14)} Recalculate attendance deduction</button>
<label class="f mt2"><span>Note</span><input name="note" dir="auto" maxlength="300" value="${esc(s.note||'')}"></label>
<div class="row sp nw card flat" style="margin:0 0 12px"><b>Net salary</b><b id="net2">MVR ${money(n0)}</b></div>
<p class="xs mut" style="margin:-4px 0 12px">You can change every amount. Leave “Paid on” empty if not paid yet. Only you and this teacher can see these figures.</p>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="sal2-paid">Mark paid today</button></div>${s.id?`<button type="button" class="btn d blk mt2" style="min-height:40px;font-size:14px" data-a="sal2-del" data-id="${s.id}">Remove this month</button>`:''}<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button></form>`)}

function lines(x,uid){const st=TA.stats(uid,x.month);
return`<dt>Basic</dt><dd>MVR ${money(x.basic)}</dd><dt>Allowance</dt><dd>MVR ${money(x.allowance)}</dd>${Number(x.bonus)?`<dt>Bonus</dt><dd>MVR ${money(x.bonus)}</dd>`:''}<dt>Attendance deduction</dt><dd>− MVR ${money(x.att_deduction)}</dd><dt>Other deductions</dt><dd>− MVR ${money(x.deductions)}</dd><dt><b>Net salary</b></dt><dd><b>MVR ${money(net(x))}</b></dd><dt>Attendance</dt><dd>${st.present} present · ${st.late} late · ${st.absent} absent</dd><dt>Status</dt><dd>${x.paid_on?'Paid on '+esc(fdate(x.paid_on)):'Not paid yet'}</dd>${x.note?`<dt>Note</dt><dd dir="auto">${esc(x.note)}</dd>`:''}`}
function vSalT(){const l=S.sal.filter(x=>x.teacher_user===me.user_id).sort((a,b)=>a.month<b.month?1:-1),cm=today().slice(0,7),cur=l.find(x=>x.month===cm)||l[0],yr=cm.slice(0,4);
const ytd=l.filter(x=>x.paid_on&&x.month.slice(0,4)===yr).reduce((a,x)=>a+net(x),0);if(cur)TA.need(cur.month);
const e=cur&&cur.month===cm?earned(cur,me.user_id):null;
const mon=monthlyOf(me.user_id);
return head('My salary','Only you and the office can see this')+
`<div class="card"><div class="row sp nw"><div><div class="xs mut">Monthly salary</div><b style="font-size:26px">${mon==null?'Not set yet':'MVR '+money(mon)}</b></div>${mon==null?'':badge('Per month','info')}</div><p class="xs mut mt2" style="margin-bottom:0">${mon==null?'The office has not set your monthly salary yet.':RULE}</p></div>`+
(cur?`<div class="grid">${kpi('wallet',monthName(cur.month),money(net(cur)),cur.paid_on?'ok':'warn',cur.paid_on?'Paid '+fdate(cur.paid_on):'Not paid yet')}${kpi('check','Paid in '+yr,money(ytd),'info')}</div>
${e?`<div class="card"><div class="ch"><h2>${ic('clock',18)} Earned so far</h2><b>MVR ${money(e.v)}</b></div><p class="xs mut">Estimate: MVR ${money(e.per)} per school day × ${e.st.present+e.st.late+e.st.leave} days worked. ${e.st.absent} absent day${e.st.absent===1?'':'s'} so far. The final amount is set by the office.</p><div class="bar2 mt2"><i style="width:${e.st.total?Math.min(100,Math.round(e.st.elapsed/e.st.total*100)):0}%"></i></div></div>`:''}
<div class="card"><div class="ch"><h2>${esc(monthName(cur.month))} breakdown</h2></div><dl class="dl">${lines(cur,me.user_id)}</dl></div>`:'')+
`<h2 class="mt">History</h2><div class="card pad0">${l.length?l.map(x=>`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="sal2-slip" data-id="${x.id}"><div class="chip ${x.paid_on?'ok':'warn'}">${ic('wallet',20)}</div><div class="fl"><b>${esc(monthName(x.month))}</b><div class="mut xs">${x.paid_on?'Paid '+esc(fdate(x.paid_on)):'Not paid yet'}</div></div><div style="text-align:end"><b>${money(net(x))}</b></div>${ic('chev',18)}</button>`).join(''):empty('wallet','No salary records yet','The office will add them here.')}</div>`}
function slipSheet(id){const x=S.sal.find(r=>r.id===id);if(!x)return;
return openSheet(`<h2>${esc(monthName(x.month))}</h2><p class="mut sm">${esc(me.full_name||me.email)}</p><dl class="dl mt">${lines(x,x.teacher_user)}</dl><div class="row"><button class="btn p fl" data-a="sal2-print" data-id="${id}">${ic('file',16)} Print payslip</button><button class="btn fl" data-a="close">Close</button></div>`)}
function slipHtml(x,name){const st=TA.stats(x.teacher_user,x.month),row=(k,v)=>`<tr><th>${k}</th><td>${v}</td></tr>`;
return`<section class="rb-page"><header><img src="${LOGO}" alt=""><div><h1>Shining Stars Pre-school</h1><p>Payslip · ${esc(monthName(x.month))}</p></div></header><table class="rbt">${row('Name',esc(name))}${row('Basic','MVR '+money(x.basic))}${row('Allowance','MVR '+money(x.allowance))}${Number(x.bonus)?row('Bonus','MVR '+money(x.bonus)):''}${row('Attendance deduction','MVR '+money(x.att_deduction))}${row('Other deductions','MVR '+money(x.deductions))}${row('Net salary','<b>MVR '+money(net(x))+'</b>')}${row('Attendance',st.present+' present, '+st.late+' late, '+st.absent+' absent')}${row('Status',x.paid_on?'Paid on '+esc(fdate(x.paid_on)):'Not paid yet')}</table><footer><div><i></i>Authorised signature</div><div><i></i>Received by</div></footer></section>`}

function homeCard(){const m=today().slice(0,7),x=salOf(me.user_id,m),btn='<button class="card" style="width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="tab" data-t="salary">';
if(!x)return`${btn}<div class="ch"><h2>${ic('wallet',18)} My salary</h2>${badge('Not set yet')}</div><p class="sm mut">${monthlyOf(me.user_id)!=null?'Monthly salary: <b>MVR '+money(monthlyOf(me.user_id))+'</b>. This month is not created yet.':'The office has not added your salary yet.'}</p></button>`;
const e=earned(x,me.user_id);
return`${btn}<div class="ch"><h2>${ic('wallet',18)} My salary · ${esc(monthName(m))}</h2>${x.paid_on?badge('Paid','ok'):badge('Not paid yet','warn')}</div><div class="row sp nw mt2"><div><div class="xs mut">Net this month</div><b style="font-size:22px">MVR ${money(net(x))}</b></div><div style="text-align:end"><div class="xs mut">Earned so far</div><b>MVR ${money(e.v)}</b></div></div><div class="bar2 mt2"><i style="width:${e.st.total?Math.min(100,Math.round(e.st.elapsed/e.st.total*100)):0}%"></i></div><p class="xs mut mt2">${e.st.absent} absent · ${e.st.late} late this month</p></button>`}

const _home=vHome,RE=/<button class="card"[^>]*data-t="salary">[\s\S]*?<\/button>/;
vHome=function(){const h=_home();if(isAdmin())return h;const c=homeCard();return RE.test(h)?h.replace(RE,()=>c):h};
const _page=page;
page=function(){return tab==='salary'?(isAdmin()?vSalA():vSalT()):_page()};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id;
if(a==='sal2')return salSheet(id);
if(a==='sal2-calc'){const f=document.querySelector('#ov form[data-s=sal2-save]');if(!f)return;const uid=f.dataset.id,b=Number(f.elements.basic.value);if(!(b>=0)||f.elements.basic.value==='')return toast('Enter the basic salary first',true);
f.elements.att.value=calc(uid,ui.month,b).amount;f.elements.att.dispatchEvent(new Event('input',{bubbles:true}));return toast('Attendance deduction recalculated')}
if(a==='sal2-paid'){const f=document.querySelector('#ov form[data-s=sal2-save]');if(f){f.elements.paid_on.value=today();f.requestSubmit()}return}
if(a==='sal2-del')return ask('Remove salary record?','Removes this month’s salary record for the teacher.','Remove',true).then(ok=>ok&&guard(async()=>{await must(sb.from('salaries').delete().eq('id',id));await reload('sal');S.audit=null;closeSheet();redraw();toast('Removed')}));
if(a==='sal2-gen')return guard(async()=>{const m=ui.month,[y,n]=m.split('-').map(Number),pm=y+'-'+pad(n-1<1?12:n-1);const rows=TA.teachers().filter(t=>!salOf(t.user_id,m)&&payOf(t.user_id)).map(t=>{const pv=S.sal.filter(x=>x.teacher_user===t.user_id&&x.month<m).sort((a,b)=>a.month<b.month?1:-1)[0]||{},b=Number(payOf(t.user_id).amount);return{teacher_user:t.user_id,month:m,basic:b,allowance:Number(pv.allowance||0),bonus:0,att_deduction:calc(t.user_id,m,b).amount,deductions:0}});
if(!rows.length)return toast('Nothing to create');await must(sb.from('salaries').insert(rows));await reload('sal');S.audit=null;redraw();toast(rows.length+' salar'+(rows.length===1?'y':'ies')+' created. Open one to adjust.')});
if(a==='sal2-slip')return slipSheet(id);
if(a==='sal2-print'){const x=S.sal.find(r=>r.id===id);if(x)printHtml(slipHtml(x,me.full_name||me.email));return}
if(a==='sal2-exp'){const m=ui.month;return download(`salaries-${m}.csv`,csv([['Teacher','Email','Basic','Allowance','Bonus','Attendance deduction','Other deductions','Net','Present','Late','Absent','Paid on','Note']].concat(TA.teachers().map(p=>{const s=salOf(p.user_id,m),a=TA.stats(p.user_id,m);return[p.full_name,p.email,s?s.basic:'',s?s.allowance:'',s?s.bonus:'',s?s.att_deduction:'',s?s.deductions:'',s?net(s):'',a.present,a.late,a.absent,s?s.paid_on:'',s?s.note:'']}))))}});
document.addEventListener('input',e=>{const f=e.target.form;if(!f||!f.dataset||f.dataset.s!=='sal2-save')return;const g=n=>Number(f.elements[n].value)||0,o=document.getElementById('net2');
if(o)o.textContent='MVR '+money(Math.max(0,g('basic')+g('allowance')+g('bonus')-g('att')-g('deductions')))});
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.s!=='sal2-save')return;e.preventDefault();const d=fm(f),id=f.dataset.id;
return guard(async()=>{const n=k=>d[k]===''||d[k]==null?0:Number(d[k]),b=Number(d.basic),al=n('allowance'),bo=n('bonus'),at=n('att'),de=n('deductions');
if(d.basic===''||![b,al,bo,at,de].every(x=>x>=0))return toast('Enter valid amounts',true);
if(at+de>b+al+bo)return toast('Deductions are more than the salary',true);
await must(sb.from('salaries').upsert({teacher_user:id,month:ui.month,basic:b,allowance:al,bonus:bo,att_deduction:at,deductions:de,paid_on:nul(d.paid_on),note:nul(d.note)},{onConflict:'teacher_user,month'}));await must(sb.from('teacher_pay').upsert({teacher_user:id,amount:b},{onConflict:'teacher_user'}));await reload(['sal','pay']);S.audit=null;closeSheet();redraw();toast('Saved')})});
window.SAL={sheet:salSheet,net,salOf};
})();
