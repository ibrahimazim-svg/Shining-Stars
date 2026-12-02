/* Parent portal home: Fees / Attendance / Learning progress cards under the student name; learning progress detail page.
   Loaded after parent3.js. */
(function(){
['att','fees'].forEach(k=>{const i=NAV.findIndex(n=>n[0]===k);if(i>=0)NAV.splice(i,1)});
const CARD='display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;border:1px solid var(--line);align-items:center;gap:12px';
const go=(t,icon,cls,big,small,extra)=>`<button class="card" style="${CARD};margin-bottom:12px" data-a="tab" data-t="${t}"><div class="chip ${cls||''}" style="flex:none">${icon}</div><div class="fl" style="min-width:0"><div class="v" style="font-size:20px;font-weight:700">${big}</div><div class="l mut sm wrap">${small}</div></div>${extra||''}<span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
const doneOf=k=>P.items.filter(i=>P.marks.some(x=>x.student_id===k.id&&x.item_id===i.id&&x.done));

const _vh=vHome;
vHome=function(){const h=_vh(),k=kid();if(!k)return h;
  const a=h.indexOf('<div class="grid">');if(a<0)return h;
  const endKey='<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>',b=h.indexOf(endKey,a);if(b<0)return h;
  const m=today().slice(0,7),f=feesOf(k.id).find(x=>x.month===m)||null,st=feeState(f),owed=feesOf(k.id).filter(x=>!x.paid_on),sum=owed.reduce((s,x)=>s+Number(x.amount||0),0);
  const at=attOf(k.id,m),marked=at.length,here=cnt(at,'present')+cnt(at,'late'),done=doneOf(k).length,pct=P.items.length?Math.round(done/P.items.length*100):0;
  const cards=`<div class="mt2">`+
    go('fees',ic('wallet',22),st.k,f?'MVR '+money(f.amount):(sum?'MVR '+money(sum):'Fees'),`<b>Fees</b> · ${esc(monthName(m))} · ${esc(st.t)}${sum&&(!f||f.paid_on)?' · balance MVR '+money(sum):''}`)+
    go('att',ic('check',22),'ok',marked?Math.round(here/marked*100)+'%':'–',`<b>Attendance</b> · this month · ${cnt(at,'present')} present · ${cnt(at,'absent')} absent · ${cnt(at,'late')} late`)+
    go('learn',ic('list',22),'info',pct+'%',`<b>Learning progress</b> · ${done} of ${P.items.length} goals complete`)+`</div>`;
  return h.slice(0,a)+cards+h.slice(b)};

function vLearn(){
  const k=kid(),dn=doneOf(k),todo=P.items.filter(i=>!dn.includes(i)),pct=P.items.length?Math.round(dn.length/P.items.length*100):0;
  const mk=i=>P.marks.find(x=>x.student_id===k.id&&x.item_id===i.id&&x.done);
  return switcher()+`<div class="head"><div><h1>Learning progress</h1><p>${esc(k.name)}</p></div></div>
  <div class="card"><div class="kpi"><div class="ring" style="--p:${pct}" data-v="${pct}%" role="img" aria-label="${pct}% of learning goals"></div><div class="fl"><div class="v" style="font-size:18px">${dn.length} of ${P.items.length} goals complete</div><div class="l">${todo.length?todo.length+' still to learn':'All goals complete'}</div></div></div></div>
  <div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('check',18)} Completed</h2>${badge(String(dn.length),'ok')}</div>${dn.length?dn.map(i=>{const m=mk(i);return`<div class="li"><div class="chip ok" style="width:38px;height:38px">${ic('check',18)}</div><div class="fl"><b class="wrap" dir="auto">${esc(i.title)}</b>${m&&m.marked_at?`<div class="xs mut">Completed ${esc(fdate(String(m.marked_at).slice(0,10)))}</div>`:''}</div>${badge('Done','ok')}</div>`}).join(''):empty('list','Nothing completed yet','Goals your teacher marks as done appear here.')}</div>
  <div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('clock',18)} Still to learn</h2>${badge(String(todo.length),'warn')}</div>${todo.length?todo.map(i=>`<div class="li"><div class="chip" style="width:38px;height:38px">${ic('clock',18)}</div><div class="fl"><b class="wrap" dir="auto">${esc(i.title)}</b><div class="xs mut">In progress</div></div>${badge('To do','warn')}</div>`).join(''):empty('check','All goals complete')}</div>
  <p class="xs mut" style="text-align:center">Your child's teacher updates these goals as they are learned.</p>`}

const _pg=page;page=function(){return tab==='learn'&&P.kids.length?vLearn():_pg()};
const _dr=draw;draw=function(){_dr();if(['att','fees','learn'].includes(tab)){const b=document.querySelector('.bnav [data-t="home"]');if(b)b.setAttribute('aria-current','page')}};
})();
