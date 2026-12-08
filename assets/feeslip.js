/* Parent portal: upload a fee payment slip (photo or PDF) for a month; shows the review status. Loaded after parent.js / parent2.js. */
(function(){
P.slips=[];P.pay='';
const MAX=5*1024*1024;
const _load=load;
load=async function(){await _load();
  try{const [sl,st]=await Promise.all([all(()=>sb.from('fee_slips').select('*').order('created_at',{ascending:false}).order('id')),sb.from('school_settings').select('pay_info').eq('id',1).maybeSingle()]);P.slips=sl;P.pay=(st&&st.data&&st.data.pay_info)||''}catch(e){console.error(e)}};
const slipsOf=(sid,m)=>P.slips.filter(x=>x.student_id===sid&&(!m||x.month===m));
const st=x=>x.status==='approved'?['Slip approved','ok']:x.status==='rejected'?['Slip rejected','bad']:['Slip sent · waiting','warn'];

function vFees(){
  const k=kid(),l=feesOf(k.id),unp=l.filter(f=>!f.paid_on),sum=unp.reduce((s,f)=>s+Number(f.amount||0),0),od=unp.filter(f=>f.due_date&&f.due_date<today());
  return switcher()+`<div class="head"><div><h1>Fees</h1><p>${esc(k.name)}</p></div><button class="btn s p" data-a="fsu" data-id="">${ic('upload',16)} Upload slip</button></div>
  <div class="card ${unp.length?'':'flat'}"><div class="kpi"><div class="chip ${unp.length?(od.length?'bad':'warn'):'ok'}">${ic(unp.length?'alert':'ok',22)}</div><div class="fl"><div class="v">MVR ${money(sum)}</div><div class="l">${unp.length?`${unp.length} unpaid${od.length?` · ${od.length} overdue`:''}`:'All fees are paid'}</div></div></div></div>
  <div class="card pad0">${l.length?l.map(f=>{const s=feeState(f),sl=slipsOf(k.id,f.month),last=sl[0];return`<div class="li" style="align-items:flex-start"><div class="chip ${s.k}" style="width:38px;height:38px">${ic(f.paid_on?'ok':'wallet',18)}</div><div class="fl"><b>${monthName(f.month)}</b><div class="xs mut">${f.paid_on?'Paid '+fdate(f.paid_on):f.due_date?'Due '+fdate(f.due_date):''}${f.note?' · '+esc(f.note):''}</div>${last?`<div class="mt2">${badge(st(last)[0],st(last)[1])}${last.status==='rejected'&&last.admin_note?`<div class="xs mut mt2" dir="auto">${esc(last.admin_note)}</div>`:''}</div>`:''}${!f.paid_on&&!(last&&last.status==='pending')?`<button class="btn s mt2" data-a="fsu" data-id="${f.month}">${ic('upload',14)} Upload slip</button>`:''}</div><div style="text-align:end"><b>MVR ${money(f.amount)}</b><div>${badge(s.t,s.k)}</div></div></div>`}).join(''):empty('wallet','No fees recorded yet')}</div>
  <p class="xs mut" style="text-align:center">Pay at the school office or by transfer, then upload the slip here. The school will confirm it.</p>${P.pay?`<div class="card flat"><b>How to pay</b><div class="sm mt2" style="white-space:pre-line" dir="auto">${esc(P.pay)}</div></div>`:''}`}
window.vFees=vFees;

function slipSheet(month){
  const k=kid(),unp=feesOf(k.id).filter(f=>!f.paid_on),months=[...new Set([...unp.map(f=>f.month),today().slice(0,7)])].sort().reverse(),pick=month||months[0],fe=feesOf(k.id).find(f=>f.month===pick);
  openSheet(`<h2>Upload payment slip</h2><p class="mut sm mt2 wrap" dir="auto">For ${esc(k.name)}. A photo or PDF, up to 5 MB.</p><form data-s="fsup" class="mt" novalidate>
  <label class="f"><span>Month</span><select name="month">${months.map(m=>`<option value="${m}" ${m===pick?'selected':''}>${monthName(m)}</option>`).join('')}</select></label>
  <label class="f"><span>Monthly fee (MVR)</span><input name="amount" type="number" inputmode="decimal" value="${esc(Number(k.monthly_fee)||500)}" readonly required style="background:var(--sf2)"></label>
  <label class="f"><span>Payment slip</span><input name="file" type="file" accept="image/*,application/pdf" required></label>
  <label class="f"><span>Note (optional)</span><input name="note" maxlength="300" dir="auto"></label>
  <button class="btn p blk">Send slip</button></form><button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Cancel</button>`)}

document.addEventListener('click',e=>{const t=e.target.closest('[data-a="fsu"]');if(!t)return;e.stopImmediatePropagation();slipSheet(t.dataset.id||'')},true);

document.addEventListener('submit',e=>{const f=e.target;if(!f||!f.dataset||f.dataset.s!=='fsup')return;e.preventDefault();e.stopImmediatePropagation();
  const d=fm(f),file=f.elements.file.files[0],k=kid(),amt=Number(d.amount);
  if(!file)return toast('Choose the slip photo or PDF',true);
  if(file.size>MAX)return toast('The file is larger than 5 MB',true);
  if(!/^image\//.test(file.type)&&file.type!=='application/pdf')return toast('Only a photo or PDF can be uploaded',true);
  if(!isFinite(amt)||amt<=0)return toast('Enter the amount paid',true);
  return guard(async()=>{
    const ext=(file.name.split('.').pop()||'jpg').replace(/[^a-z0-9]/gi,'').toLowerCase().slice(0,5)||'jpg',
      path=k.id+'/'+(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(16).slice(2))+'.'+ext;
    const up=await sb.storage.from('fee-slips').upload(path,file,{contentType:file.type,upsert:false});if(up.error)throw up.error;
    const r=await sb.from('fee_slips').insert({student_id:k.id,month:d.month,amount:amt,status:'pending',slip_path:path,note:(d.note||'').trim()||null});
    if(r.error){await sb.storage.from('fee-slips').remove([path]);throw r.error}
    P.slips=await all(()=>sb.from('fee_slips').select('*').order('created_at',{ascending:false}).order('id'));
    closeSheet();redraw();toast('Slip sent. The school will confirm it.')})
},true);
})();
