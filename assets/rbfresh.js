/* Report books: admin (and teachers) see what others just saved, without reloading */
(function(){
let last='',prev='',busy=false,t0=0;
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
