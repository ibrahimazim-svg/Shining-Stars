/* Report books: admin (and teachers) see what others just saved, without reloading */
(function(){
let prev='',busy=false,t0=0;
/* A report saved for a child in another school year (e.g. teacher in 2026, admin in 2027) is shown for the same child (same ID card / reg no) in the year being viewed. */
let raw=null,rawAt=0;
const norm=v=>String(v||'').replace(/\s+/g,'').toUpperCase();
async function rawStudents(){
  if(raw&&Date.now()-rawAt<60000)return raw;
  if(!(typeof sb!=='undefined'&&sb.rest&&typeof all==='function'))return raw||[];
  raw=await all(()=>sb.rest.from('students').select('id,id_card,reg_no,year').order('id'));rawAt=Date.now();return raw}
async function alias(){
  try{
    if(!S||!S.reports||!S.students)return;
    S.reports=S.reports.filter(r=>!r._alias);
    const cur=new Set(S.students.map(s=>s.id));
    if(!S.reports.some(r=>!cur.has(r.student_id)))return;
    const rs=await rawStudents(),byId=new Map(rs.map(x=>[x.id,x])),byKey=new Map();
    S.students.forEach(s=>{[norm(s.id_card),norm(s.reg_no)].filter(Boolean).forEach(k=>byKey.set(k,s))});
    const have=new Set(S.reports.map(r=>r.student_id+'|'+r.term)),add=[];
    S.reports.forEach(r=>{if(cur.has(r.student_id))return;const w=byId.get(r.student_id);if(!w)return;
      const c=byKey.get(norm(w.id_card))||byKey.get(norm(w.reg_no));
      if(!c||have.has(c.id+'|'+r.term))return;have.add(c.id+'|'+r.term);add.push(Object.assign({},r,{student_id:c.id,_alias:true}))});
    S.reports=S.reports.concat(add)
  }catch(e){console.error(e)}}
const _load=load,_reload=reload;
load=async function(){const r=await _load.apply(this,arguments);await alias();return r};
reload=async function(k){const r=await _reload.apply(this,arguments);if([].concat(k).includes('reports')||[].concat(k).includes('students'))await alias();return r};

const sig=()=>JSON.stringify((S.reports||[]).map(r=>[r.id,r.student_id,r.term,r.effort,r.comment,r.next_steps,r.shared]));
async function tick(force){
  try{
    if(busy||typeof me==='undefined'||!me||typeof tab==='undefined'||tab!=='reports'||document.hidden)return;
    if(document.getElementById('ov'))return;
    const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;
    if(!force&&Date.now()-t0<12000)return;
    busy=true;t0=Date.now();
    const before=sig();
    await reload('reports');
    if(sig()!==before&&tab==='reports'&&!document.getElementById('ov'))redraw();
  }catch(e){}finally{busy=false}
}
setInterval(()=>{const cur=typeof tab==='undefined'?'':tab;const entered=cur==='reports'&&prev!=='reports';prev=cur;tick(entered)},2000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick(true)});
window.addEventListener('focus',()=>tick(true));
})();
