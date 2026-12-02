/* Staff portal: classes (admin creates, everyone picks), class overview with attendance + payments, and a payments-by-month grid.
   Loaded after admission.js. */
(function(){
const SM=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],cur=()=>today().slice(0,7);
S.classes=[];S.attm={m:'',rows:[]};ui.cview=null;ui.payyr=cur().slice(0,4);ui.paycls='';
const _load=load;load=async function(){await _load();try{S.classes=await all(()=>sb.from('classes').select('*').order('name'))}catch(e){console.error(e)}};
const names=()=>{const set=new Map();S.classes.forEach(c=>set.set(c.name.trim().toLowerCase(),c.name.trim()));S.students.forEach(s=>{const n=(s.class_name||'').trim();if(n&&!set.has(n.toLowerCase()))set.set(n.toLowerCase(),n)});return[...set.values()].sort((a,b)=>a.localeCompare(b))};
const inCls=(s,n)=>n==='~none'?!(s.class_name||'').trim():(s.class_name||'').trim().toLowerCase()===n.toLowerCase();
const act=()=>S.students.filter(s=>s.status==='active');

/* tabs */
TABS.admin.splice(2,0,['classes','Classes','users']);
TABS.admin.splice(TABS.admin.findIndex(t=>t[0]==='fees')+1,0,['pay','Payments by month','wallet']);
TABS.teacher.splice(2,0,['classes','Classes','users']);
BN.admin=['home','classes','attendance','fees','more'];
BN.teacher=['home','students','attendance','classes','more'];
const _page=page;page=function(){return tab==='classes'?vClasses():tab==='pay'?vPay():_page()};

/* month attendance for every student (one query per month) */
let busy=false;
function needAtt(m){if(S.attm.m===m||busy)return;busy=true;
  all(()=>sb.from('attendance').select('student_id,day,status').gte('day',m+'-01').lte('day',m+'-31').order('student_id').order('day')).then(r=>{S.attm={m,rows:r}}).catch(console.error).finally(()=>{busy=false;if(tab==='classes')draw()})}
const attOf=(sid)=>S.attm.rows.filter(r=>r.student_id===sid);
const pct=l=>{const a=l.filter(x=>x.status==='present'||x.status==='late').length;return l.length?Math.round(a/l.length*100):null};
const todayRec=sid=>S.attm.rows.find(r=>r.student_id===sid&&r.day===today());

/* fees */
const slipWait=(sid,m)=>(S.slips||[]).some(x=>x.student_id===sid&&x.month===m&&x.status==='pending');
const fstate=(sid,m)=>{const f=S.fees.find(x=>x.student_id===sid&&x.month===m);if(f&&f.paid_on)return'paid';if(slipWait(sid,m))return'wait';if(f)return'due';return'none'};
const FB={paid:['Paid','ok'],wait:['Slip waiting','warn'],due:['Unpaid','bad'],none:['Not billed','']};

function classStats(n){const l=act().filter(s=>inCls(s,n)),m=cur();
  const marked=l.filter(s=>todayRec(s.id)),here=marked.filter(s=>todayRec(s.id).status!=='absent'),ab=marked.filter(s=>todayRec(s.id).status==='absent');
  const paid=l.filter(s=>fstate(s.id,m)==='paid').length,wait=l.filter(s=>fstate(s.id,m)==='wait').length;
  return{l,marked:marked.length,here:here.length,ab:ab.length,paid,wait,due:l.length-paid-wait}}

function vClasses(){
  needAtt(cur());
  const adm=isAdmin(),n=ui.cview;
  if(n!=null)return vClassOne(n);
  const all=names(),nocls=act().filter(s=>!(s.class_name||'').trim());
  const add=adm?`<form class="card" data-s="cls-add" novalidate><h2>${ic('users',18)} Create a class</h2><div class="row mt2 nw"><input name="name" class="fl" maxlength="60" dir="auto" placeholder="Class name, e.g. Nursery" aria-label="Class name" style="min-width:0;flex:1;height:48px;border-radius:12px;border:1px solid var(--line);padding:0 14px;font:inherit;background:var(--bg);color:inherit"><button class="btn p">Create</button></div></form>`:'';
  const card=n=>{const st=classStats(n),inTbl=S.classes.some(c=>c.name.trim().toLowerCase()===n.toLowerCase()),c=S.classes.find(c=>c.name.trim().toLowerCase()===n.toLowerCase());
    return`<div class="card"><div class="ch"><b class="wrap" dir="auto" style="font-size:17px">${esc(n)}</b>${badge(st.l.length+' student'+(st.l.length===1?'':'s'),'info')}</div>
    <dl class="dl"><dt>Today</dt><dd>${S.attm.m?`${st.here} present · ${st.ab} absent · ${st.l.length-st.marked} not marked`:'Loading…'}</dd>${adm?`<dt>${esc(monthName(cur()))} fees</dt><dd>${st.paid} paid · ${st.wait} slip waiting · ${st.due} unpaid</dd>`:''}</dl>
    <div class="row"><button class="btn s p" data-a="cls-open" data-v="${esc(n)}">Open class</button>${adm&&c?`<button class="btn s" data-a="cls-ren" data-id="${c.id}">${ic('edit',14)} Rename</button><button class="btn s d" data-a="cls-del" data-id="${c.id}" aria-label="Delete class">${ic('trash',14)}</button>`:''}</div></div>`};
  return head('Classes',`${all.length} class${all.length===1?'':'es'} · ${act().length} students`)+add+
  (all.length?all.map(card).join(''):`<div class="card">${empty('users','No classes yet',adm?'Create the first class above.':'The school has not created classes yet.')}</div>`)+
  (nocls.length?`<div class="card"><div class="ch"><b>No class yet</b>${badge(nocls.length+' student'+(nocls.length===1?'':'s'),'warn')}</div><p class="sm mut mt2">Choose a class for these students in their profile.</p><div class="row mt2"><button class="btn s" data-a="cls-open" data-v="~none">Open</button></div></div>`:'')+
  `<button class="btn blk mt2" data-a="tab" data-t="students">All students</button>`}

function vClassOne(n){
  const st=classStats(n),adm=isAdmin(),m=cur(),label=n==='~none'?'No class':n;
  const rows=st.l.map(s=>{const a=todayRec(s.id),p=pct(attOf(s.id)),f=fstate(s.id,m);
    return`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="stu" data-id="${s.id}">${av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="xs mut">${esc(s.reg_no||'')} · ${esc(monthName(m))} attendance ${p==null?'–':p+'%'}</span></div><div style="text-align:end">${a?badge(a.status[0].toUpperCase()+a.status.slice(1),a.status==='present'?'ok':a.status==='absent'?'bad':'warn'):badge('Not marked','')}${adm?`<div class="mt2">${badge(FB[f][0],FB[f][1])}</div>`:''}</div></button>`}).join('');
  return`<div class="head"><div><h1 class="wrap" dir="auto">${esc(label)}</h1><p>${st.l.length} student${st.l.length===1?'':'s'}</p></div><button class="btn s" data-a="cls-back">${ic('back',16)} Classes</button></div>
  <div class="grid"><div class="card"><div class="kpi"><div class="chip ok">${ic('check',22)}</div><div class="fl"><div class="v">${st.here}/${st.l.length}</div><div class="l">Present today</div></div></div><p class="sm mt2 mut">${st.ab} absent · ${st.l.length-st.marked} not marked</p></div>
  ${adm?`<div class="card"><div class="kpi"><div class="chip ${st.due?'warn':'ok'}">${ic('wallet',22)}</div><div class="fl"><div class="v">${st.paid}/${st.l.length}</div><div class="l">Paid for ${esc(monthName(m))}</div></div></div><p class="sm mt2 mut">${st.wait} slip waiting · ${st.due} unpaid</p></div>`:''}</div>
  <div class="card pad0">${rows||empty('users','No students in this class')}</div>
  ${adm?`<button class="btn blk" data-a="tab" data-t="pay">${ic('wallet',16)} Payments by month</button>`:''}`}

/* payments by month */
function vPay(){
  const y=ui.payyr,cl=ui.paycls,all=names(),l=act().filter(s=>!cl||inCls(s,cl)),years=['2026','2027'];
  const months=SM.map((_,i)=>y+'-'+String(i+1).padStart(2,'0')),tot=S.fees.filter(f=>f.paid_on&&f.month.startsWith(y)&&l.some(s=>s.id===f.student_id)).reduce((a,f)=>a+Number(f.amount||0),0);
  const css={paid:'ok',wait:'warn',due:'bad',none:''};
  const tile=(s,m,i)=>{const st=fstate(s.id,m);const nz=st==='none'?'background:var(--bg);color:var(--muted);border:1px solid var(--line);':'';return`<div class="chip ${css[st]}" style="${nz}display:flex;align-items:center;justify-content:center;flex-direction:column;border-radius:10px;min-height:44px;width:auto;height:auto;font-size:12px;font-weight:600;gap:0" title="${esc(monthName(m))}: ${FB[st][0]}">${SM[i]}<span style="font-size:10px;font-weight:500">${st==='paid'?'Paid':st==='wait'?'Waiting':st==='due'?'Unpaid':'–'}</span></div>`};
  return head('Payments by month',`${y} · ${l.length} students`)+
  `<div class="card"><div class="seg">${years.map(v=>`<button data-a="payyr" data-v="${v}" aria-pressed="${y===v}">${v}</button>`).join('')}</div><label class="f mt2" style="margin:0"><span>Class</span><select data-i="paycls"><option value="">All classes</option>${all.map(c=>`<option value="${esc(c)}" ${c===cl?'selected':''}>${esc(c)}</option>`).join('')}</select></label><p class="sm mt2">Paid in ${y}: <b>MVR ${money(tot)}</b></p><div class="row mt2">${badge('Paid','ok')}${badge('Slip waiting','warn')}${badge('Unpaid','bad')}${badge('Not billed','')}</div></div>`+
  (l.length?l.map(s=>`<div class="card"><div class="ch"><b class="wrap" dir="auto">${esc(s.name)}</b><span class="xs mut">${esc(s.class_name||'No class')}</span></div><div class="mt2" style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px">${months.map((m,i)=>tile(s,m,i)).join('')}</div></div>`).join(''):`<div class="card">${empty('wallet','No students here')}</div>`)}

/* class dropdown in student forms */
const sel=(nm,cur0)=>{const all=names(),v=(cur0||'').trim();if(v&&!all.some(c=>c.toLowerCase()===v.toLowerCase()))all.push(v);
  return`<select name="${nm}"><option value="">No class</option>${all.map(c=>`<option value="${esc(c)}" ${c.toLowerCase()===v.toLowerCase()?'selected':''}>${esc(c)}</option>`).join('')}</select>`};
const _os=openSheet;
openSheet=function(html){
  html=String(html).replace(/<input name="class_name"[^>]*>/,m0=>{const mv=m0.match(/value="([^"]*)"/);return sel('class_name',mv?mv[1].replace(/&quot;/g,'"').replace(/&amp;/g,'&'):'')})
    .replace(/<input name="cls" list="clsl"[^>]*><datalist id="clsl">[\s\S]*?<\/datalist>/,()=>sel('cls',''));
  return _os(html)};

/* events */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
  if(!/^(cls-|payyr$)/.test(a))return;e.stopImmediatePropagation();const id=t.dataset.id,v=t.dataset.v;
  if(a==='cls-open'){ui.cview=v;return draw()}
  if(a==='cls-back'){ui.cview=null;return draw()}
  if(a==='payyr'){ui.payyr=v;return draw()}
  if(a==='cls-ren'){const c=S.classes.find(x=>x.id===id);return openSheet(`<h2>Rename class</h2><form data-s="cls-ren" data-id="${id}" class="mt" novalidate><label class="f"><span>Class name</span><input name="name" maxlength="60" dir="auto" value="${esc(c.name)}" required></label><div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}
  if(a==='cls-del'){const c=S.classes.find(x=>x.id===id),n=act().filter(s=>inCls(s,c.name)).length;if(n)return toast('Move the '+n+' student'+(n===1?'':'s')+' to another class first',true);
    return ask('Delete class?',c.name+' will be removed.','Delete',true).then(ok=>ok&&guard(async()=>{await must(sb.from('classes').delete().eq('id',id));S.classes=S.classes.filter(x=>x.id!==id);draw();toast('Class deleted')}))}
},true);
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.i==='paycls'){ui.paycls=t.value;draw()}},true);
document.addEventListener('submit',e=>{const f=e.target,s=f&&f.dataset&&f.dataset.s;if(s!=='cls-add'&&s!=='cls-ren')return;e.preventDefault();e.stopImmediatePropagation();
  const d=fm(f),nm=(d.name||'').trim();
  if(!nm)return toast('Enter the class name',true);
  if(S.classes.some(c=>c.name.trim().toLowerCase()===nm.toLowerCase()&&c.id!==f.dataset.id))return toast('This class already exists',true);
  if(s==='cls-add')return guard(async()=>{const r=await must(sb.from('classes').insert({name:nm}).select());S.classes=await all(()=>sb.from('classes').select('*').order('name'));f.reset();draw();toast('Class created')});
  return guard(async()=>{const c=S.classes.find(x=>x.id===f.dataset.id),old=c.name;await must(sb.from('classes').update({name:nm}).eq('id',c.id));
    if(old!==nm)await must(sb.from('students').update({class_name:nm}).eq('class_name',old));
    S.classes=await all(()=>sb.from('classes').select('*').order('name'));await reload('students');closeSheet();draw();toast('Class renamed')})},true);
if(me&&typeof draw==='function')all(()=>sb.from('classes').select('*').order('name')).then(r=>{S.classes=r;if(tab==='classes'||tab==='pay')draw()}).catch(()=>{});
})();
