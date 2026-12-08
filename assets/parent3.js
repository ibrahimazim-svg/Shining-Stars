/* Parent portal: attendance percentage + monthly summary, 2027 fee months with payment history, copy account number.
   Loaded after parent.js / feeslip.js. */
(function(){
const YEAR='2027',SM=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const tile='display:flex;align-items:center;justify-content:center;flex-direction:column;border-radius:12px;padding:8px 2px;min-height:58px;font-size:13px;font-weight:600;text-align:center;width:auto;height:auto;gap:2px';
const grid='display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px';

/* ---------- attendance ---------- */
const pctOf=l=>{const n=cnt(l,'present')+cnt(l,'absent')+cnt(l,'late');return n?Math.round((cnt(l,'present')+cnt(l,'late'))/n*100):null};
const _att=vAtt;
function vAtt2(){
  const k=kid(),m=pui.month,at=attOf(k.id,m),p=pctOf(at),all=P.att.filter(a=>a.student_id===k.id),tp=pctOf(all);
  const card=`<div class="card"><div class="kpi"><div class="chip ${p==null?'':p>=90?'ok':p>=75?'warn':'bad'}">${ic('check',22)}</div><div class="fl"><div class="v">${p==null?'–':p+'%'}</div><div class="l">Attendance in ${esc(monthName(m))}</div></div></div><p class="sm mt2 mut">${cnt(at,'present')} present · ${cnt(at,'absent')} absent · ${cnt(at,'late')} late · ${at.length} school day${at.length===1?'':'s'} marked</p></div>`;
  let h=_att();const key='<div class="card"><div class="row sp nw">',i=h.indexOf(key);
  h=i<0?h+card:h.slice(0,i)+card+h.slice(i);
  const months=[...new Set(all.map(a=>a.day.slice(0,7)))].sort().reverse();
  const sum=`<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('list',18)} Monthly summary</h2>${tp==null?'':badge('Overall '+tp+'%',tp>=90?'ok':tp>=75?'warn':'bad')}</div>${months.length?months.map(mm=>{const l=attOf(k.id,mm),q=pctOf(l);return`<div class="li"><div class="fl"><b>${esc(monthName(mm))}</b><div class="xs mut">${cnt(l,'present')} present · ${cnt(l,'absent')} absent · ${cnt(l,'late')} late</div></div><div style="text-align:end"><b>${q==null?'–':q+'%'}</b></div></div>`}).join(''):empty('check','No attendance recorded yet')}</div><p class="xs mut" style="text-align:center">Late counts as attended. Attendance appears here after the teacher marks it.</p>`;
  return h+sum}
window.vAtt=vAtt2;

/* ---------- fees ---------- */
const slipsOf=(sid,m)=>(P.slips||[]).filter(x=>x.student_id===sid&&x.month===m);
const monthState=(sid,m)=>{const f=feesOf(sid).find(x=>x.month===m);
  if(f&&f.paid_on)return'paid';
  const s=slipsOf(sid,m);if(s.some(x=>x.status==='approved'))return'paid';if(s.some(x=>x.status==='pending'))return'wait';
  return'open'};
const acctNo=()=>{const t=P.pay||'',m=t.match(/\d[\d \-]{5,}\d/);return m?m[0].replace(/[\s-]/g,''):''};
const SLS=x=>x.status==='approved'?['Slip approved','ok']:x.status==='rejected'?['Slip rejected','bad']:['Slip sent · waiting','warn'];

function vFees2(){
  const k=kid(),l=feesOf(k.id),unp=l.filter(f=>!f.paid_on),sum=unp.reduce((s,f)=>s+Number(f.amount||0),0),od=unp.filter(f=>f.due_date&&f.due_date<today());
  const months=Array.from({length:12},(_,i)=>YEAR+'-'+pad(i+1));
  const tiles=months.map((m,i)=>{const s=monthState(k.id,m);
    if(s==='paid')return`<div class="chip ok" style="${tile}" aria-label="${SM[i]} paid">${SM[i]}<span class="xs">Paid</span></div>`;
    if(s==='wait')return`<div class="chip warn" style="${tile}" aria-label="${SM[i]} waiting">${SM[i]}<span class="xs">Waiting</span></div>`;
    return`<button class="btn s" style="${tile};border:1px solid var(--line)" data-a="fsu3" data-id="${m}" aria-label="Pay ${SM[i]}">${SM[i]}<span class="xs mut">Pay</span></button>`}).join('');
  const paid=l.filter(f=>f.paid_on).sort((a,b)=>b.month.localeCompare(a.month));
  const paidMonths=new Set(paid.map(f=>f.month));
  const hist=[...paid.map(f=>({m:f.month,t:'Paid '+fdate(f.paid_on),a:f.amount,b:['Paid','ok'],k:f.paid_on})),
    ...(P.slips||[]).filter(x=>x.student_id===k.id&&x.status!=='approved'||x.student_id===k.id&&x.status==='approved'&&!paidMonths.has(x.month)).map(x=>({m:x.month,t:'Slip sent '+ago(x.created_at)+(x.status==='rejected'&&x.admin_note?' · '+x.admin_note:''),a:x.amount,b:SLS(x),k:x.created_at}))]
    .sort((a,b)=>String(b.k).localeCompare(String(a.k)));
  const unpaidRows=unp.filter(f=>monthState(k.id,f.month)==='open').map(f=>`<div class="li"><div class="chip ${feeState(f).k}" style="width:38px;height:38px">${ic('wallet',18)}</div><div class="fl"><b>${monthName(f.month)}</b><div class="xs mut">${f.due_date?'Due '+fdate(f.due_date):''}${f.note?' · '+esc(f.note):''}</div></div><div style="text-align:end"><b>MVR ${money(f.amount)}</b><div><button class="btn s mt2" data-a="fsu3" data-id="${f.month}">${ic('upload',14)} Upload slip</button></div></div></div>`).join('');
  const no=acctNo();
  return switcher()+`<div class="head"><div><h1>Fees</h1><p>${esc(k.name)}</p></div><button class="btn s p" data-a="fsu3" data-id="">${ic('upload',16)} Upload slip</button></div>
  <div class="card ${unp.length?'':'flat'}"><div class="kpi"><div class="chip ${unp.length?(od.length?'bad':'warn'):'ok'}">${ic(unp.length?'alert':'ok',22)}</div><div class="fl"><div class="v">MVR ${money(sum)}</div><div class="l">${unp.length?`${unp.length} unpaid${od.length?` · ${od.length} overdue`:''}`:'All billed fees are paid'}</div></div></div></div>
  ${P.pay?`<div class="card"><div class="ch"><h2>${ic('wallet',18)} How to pay</h2></div><div class="sm mt2" style="white-space:pre-line" dir="auto">${esc(P.pay)}</div><div class="row mt2"><button class="btn s p" data-a="fcopy">Copy account number</button></div><p class="xs mut mt2">Pay by transfer or at the school office, then upload the slip below.</p></div>`:''}
  ${unpaidRows?`<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>Unpaid months</h2></div>${unpaidRows}</div>`:''}
  <div class="card"><div class="ch"><h2>${ic('calendar',18)} Pay for ${YEAR}</h2></div><p class="sm mut mt2">Choose a month to pay. A month that is paid, or has a slip waiting, cannot be chosen again.</p><div class="mt" style="${grid}">${tiles}</div></div>
  <div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('list',18)} Payment history</h2></div>${hist.length?hist.map(h=>`<div class="li"><div class="chip ${h.b[1]}" style="width:38px;height:38px">${ic(h.b[1]==='ok'?'ok':'wallet',18)}</div><div class="fl"><b>${monthName(h.m)}</b><div class="xs mut wrap" dir="auto">${esc(h.t)}</div></div><div style="text-align:end"><b>${h.a!=null?'MVR '+money(h.a):''}</b><div>${badge(h.b[0],h.b[1])}</div></div></div>`).join(''):empty('wallet','No payments yet','Paid months will appear here.')}</div>`}
window.vFees=vFees2;

function slipSheet3(month){
  const k=kid(),all=feesOf(k.id).filter(f=>!f.paid_on).map(f=>f.month),y=Array.from({length:12},(_,i)=>YEAR+'-'+pad(i+1)),
    months=[...new Set([...all,...y])].filter(m=>monthState(k.id,m)==='open').sort();
  if(!months.length)return toast('All months are paid or waiting for approval');
  const pick=months.includes(month)?month:months.find(m=>m>=today().slice(0,7))||months[0],fe=feesOf(k.id).find(f=>f.month===pick);
  openSheet(`<h2>Upload payment slip</h2><p class="mut sm mt2 wrap" dir="auto">For ${esc(k.name)}. A photo or PDF, up to 5 MB.</p><form data-s="fsup" class="mt" novalidate>
  <label class="f"><span>Month</span><select name="month" data-i="fsm">${months.map(m=>`<option value="${m}" ${m===pick?'selected':''}>${monthName(m)}</option>`).join('')}</select></label>
  <label class="f"><span>Monthly fee (MVR)</span><input name="amount" type="number" inputmode="decimal" value="${esc(Number(k.monthly_fee)||500)}" readonly required style="background:var(--sf2)"></label>
  <label class="f"><span>Payment slip</span><input name="file" type="file" accept="image/*,application/pdf" required></label>
  <label class="f"><span>Note (optional)</span><input name="note" maxlength="300" dir="auto"></label>
  <button class="btn p blk">Send slip</button></form><button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Cancel</button>`)}

document.addEventListener('click',e=>{const t=e.target.closest('[data-a="fsu3"],[data-a="fcopy"]');if(!t)return;e.stopImmediatePropagation();
  if(t.dataset.a==='fsu3')return slipSheet3(t.dataset.id||'');
  const n=acctNo()||P.pay||'';(navigator.clipboard?navigator.clipboard.writeText(n):Promise.reject()).then(()=>toast('Account number copied'),()=>toast(n))},true);
})();
