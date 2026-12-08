/* Parent portal: learning progress shown per semester (Semester 1 and Semester 2 separately), using the goals of the child's own class group. Loaded after parenthome.js. */
(function(){
if(typeof P==='undefined'||typeof vHome!=='function')return;
const grpOf=k=>/^\s*baby/i.test((k&&k.class_name)||'')?'baby':'nursery';
const gi=i=>i.grp||'baby',si=i=>Number(i.semester)||1;
const itemsOf=(k,sem)=>P.items.filter(i=>gi(i)===grpOf(k)&&si(i)===sem);
const isDone=(k,i)=>P.marks.find(x=>x.student_id===k.id&&x.item_id===i.id&&x.done);
const stat=(k,sem)=>{const l=itemsOf(k,sem),d=l.filter(i=>isDone(k,i)).length;return{l,d,t:l.length,pct:l.length?Math.round(d/l.length*100):0}};
if(typeof pui==='object'&&!pui.sem)pui.sem=1;
const CARD='display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;align-items:center;gap:12px';
const _vh=vHome;
vHome=function(){const h=_vh(),k=kid();if(!k)return h;
 const a=stat(k,1),b=stat(k,2),t=a.t+b.t,d=a.d+b.d,pct=t?Math.round(d/t*100):0;
 const bar=`<button class="card" style="${CARD};margin-bottom:12px" data-a="tab" data-t="learn"><div class="chip info" style="flex:none">${ic('list',22)}</div><div class="fl" style="min-width:0"><div class="v" style="font-size:20px;font-weight:700">${pct}%</div><div class="l mut sm wrap"><b>Learning progress</b> · Semester 1: ${a.d}/${a.t} · Semester 2: ${b.d}/${b.t}</div><div class="bar2" style="margin-top:8px"><i style="width:${pct}%"></i></div></div><span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
 return h.replace(/<button class="card"[^>]*data-t="learn">[\s\S]*?<\/button>/,bar)};
function vLearn2(){
 const k=kid(),sem=pui.sem||1,x=stat(k,sem),dn=x.l.filter(i=>isDone(k,i)),todo=x.l.filter(i=>!isDone(k,i)),s1=stat(k,1),s2=stat(k,2);
 const seg=`<div class="seg">${[[1,s1],[2,s2]].map(([n,s])=>`<button type="button" data-a="cl-psem" data-v="${n}" aria-pressed="${sem===n}">Semester ${n} · ${s.d}/${s.t}</button>`).join('')}</div>`;
 return switcher()+`<div class="head"><div><h1>Learning progress</h1><p>${esc(k.name)} · ${/^\s*baby/i.test(k.class_name||'')?'Baby Nursery':'Nursery'}</p></div></div>${seg}
 <div class="card"><div class="kpi"><div class="ring" style="--p:${x.pct}" data-v="${x.pct}%" role="img" aria-label="${x.pct}% of semester ${sem} goals"></div><div class="fl"><div class="v" style="font-size:18px">${x.d} of ${x.t} goals complete</div><div class="l">${x.t?(todo.length?todo.length+' still to learn':'All goals complete'):'No goals added for this semester yet'}</div></div></div></div>
 <div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('check',18)} Completed</h2>${badge(String(dn.length),'ok')}</div>${dn.length?dn.map(i=>{const m=isDone(k,i);return`<div class="li"><div class="chip ok" style="width:38px;height:38px">${ic('check',18)}</div><div class="fl"><b class="wrap" dir="auto">${esc(i.title)}</b>${m&&m.marked_at?`<div class="xs mut">Completed ${esc(fdate(String(m.marked_at).slice(0,10)))}</div>`:''}</div>${badge('Done','ok')}</div>`}).join(''):empty('list','Nothing completed yet','Goals your teacher marks as done appear here.')}</div>
 <div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('clock',18)} Still to learn</h2>${badge(String(todo.length),'warn')}</div>${todo.length?todo.map(i=>`<div class="li"><div class="chip" style="width:38px;height:38px">${ic('clock',18)}</div><div class="fl"><b class="wrap" dir="auto">${esc(i.title)}</b><div class="xs mut">In progress</div></div>${badge('To do','warn')}</div>`).join(''):empty('check',x.t?'All goals complete':'Nothing to learn yet')}</div>
 <p class="xs mut" style="text-align:center">Your child's teacher updates these goals as they are learned.</p>`}
const _pg=page;page=function(){return tab==='learn'&&P.kids.length?vLearn2():_pg()};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a="cl-psem"]');if(!t)return;e.stopImmediatePropagation();e.preventDefault();pui.sem=+t.dataset.v;redraw()},true);
})();
