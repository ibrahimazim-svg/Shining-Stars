/* Certificates tab (admin): create a Certificate of Participation for an event, pick the students, download one or all as PDF,
   and send them to parents (parents see them under the event name). Needs certtpl.js. Tables: event_certs, event_cert_students. */
(function(){
if(typeof TABS==='undefined'||!TABS.admin)return;
const T='certs',T2='cocur',DEF_T='Aminath Wasma';
const on=()=>tab===T||tab===T2;
TABS.admin.splice(Math.max(0,TABS.admin.findIndex(t=>t[0]==='promote'))+1,0,[T2,'Co-curricular','file'],[T,'Certificates','file']);
S.ec=[];S.ecs=[];
ui.ec={sel:new Set(),cls:'',open:null,f:{name:'',date:'',teacher:DEF_T,share:false}};
async function ld(){try{[S.ec,S.ecs]=await Promise.all([all(()=>sb.from('event_certs').select('*').order('event_date',{ascending:false}).order('id')),all(()=>sb.from('event_cert_students').select('*').order('student_name').order('id'))])}catch(e){console.error(e);S.ec=[];S.ecs=[]}}
const _load=load;load=async function(){await _load();await ld()};
const mine=id=>S.ecs.filter(r=>r.cert_id===id);
const data=(r,c)=>({name:r.student_name,name_dv:r.student_name_dv,event:c.event_name,date:c.event_date,teacher:c.teacher_name});
const shown=()=>active().filter(s=>!ui.ec.cls||s.class_name===ui.ec.cls);
const picked=()=>[...ui.ec.sel].filter(id=>stu(id));
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
const BTN='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';

function stuRows(){const l=shown();return l.length?l.map(s=>`<label class="li" style="cursor:pointer"><input type="checkbox" data-ec="stu" value="${s.id}" ${ui.ec.sel.has(s.id)?'checked':''} style="width:20px;height:20px;flex:none">${s.photo?`<img alt="" src="${esc(s.photo)}" style="width:40px;height:40px;border-radius:50%;object-fit:cover">`:av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs">${esc(s.class_name||'')}</span></div></label>`).join(''):empty('users','No students')}
function form(){const E=ui.ec,f=E.f,cl=[...new Set(active().map(s=>s.class_name).filter(Boolean))].sort(),n=picked().length;
 return`<div class="card"><h2>${ic('plus',18)} ${tab===T2?'New co-curricular event':'New certificate'}</h2>
<label class="f"><span>Event name</span><input data-ec="name" dir="auto" maxlength="120" placeholder="e.g. Sports Day, Art Show, Field Trip" value="${esc(f.name)}"></label>
<div class="g2"><label class="f"><span>Date</span><input type="date" data-ec="date" value="${esc(f.date)}"></label><label class="f"><span>Teacher name</span><input data-ec="teacher" dir="auto" maxlength="60" value="${esc(f.teacher)}"></label></div>
<p class="xs mut">The certificate is signed with the school signature and carries the teacher’s name.</p>
<label class="li" style="cursor:pointer"><input type="checkbox" data-ec="share" ${f.share?'checked':''} style="width:20px;height:20px;flex:none"><div class="fl"><b>Give parents access now</b><span class="mut xs" style="display:block">Parents see the certificate in their Certificates tab. You can also send it later.</span></div></label>
<h3 class="mt">Choose students</h3>
<div class="seg" id="ecchips">${['',...cl].map(c=>`<button type="button" data-a="ec-cls" data-v="${esc(c)}" aria-pressed="${E.cls===c}">${esc(c||'All')}</button>`).join('')}</div>
<div class="row sp nw"><span class="sm mut" id="eccnt">${plural(n,'student')} selected</span><span class="row nw"><button type="button" class="btn s" data-a="ec-all">Select all</button><button type="button" class="btn s g" data-a="ec-clr">Clear</button></span></div>
<div class="card pad0 mt2" id="eclist">${stuRows()}</div>
<div class="row mt"><button type="button" class="btn fl" data-a="ec-prev">${ic('eye',16)} Preview</button><button type="button" class="btn p fl" id="ecgo" data-a="ec-make" ${n?'':'disabled'}>Create certificates</button></div></div>`}
function events(){const l=S.ec;
 return`<h2 class="mt">Events</h2>`+(l.length?l.map(c=>{const r=mine(c.id),sh=r.filter(x=>x.shared).length;
 return`<button class="card" style="${BTN};display:block" data-a="ec-open" data-id="${c.id}"><div class="ch"><b class="wrap" dir="auto">${esc(c.event_name)}</b>${sh?badge(sh===r.length?'Sent':sh+' sent','ok'):badge('Not sent','warn')}</div><p class="sm mut">${esc(fdate(c.event_date))} · ${plural(r.length,'certificate')} · ${esc(c.teacher_name)}</p></button>`}).join(''):`<div class="card">${empty('file','No certificates yet','Create one above for an event.')}</div>`)}
function detail(){const c=S.ec.find(x=>x.id===ui.ec.open),r=mine(c.id),sh=r.filter(x=>x.shared).length;
 return`<div class="head"><div><h1 class="wrap" dir="auto">${esc(c.event_name)}</h1><p>${esc(fdate(c.event_date))} · ${esc(c.teacher_name)}</p></div><button class="btn s" data-a="ec-back">Back</button></div>
<div class="card"><p class="sm">${plural(r.length,'certificate')} · ${sh} sent to parents</p>
<div class="row mt2"><button class="btn p fl" data-a="ec-dlall">${ic('download',16)} Download all PDF</button></div>
<div class="row mt2"><button class="btn fl" data-a="ec-share" ${sh===r.length?'disabled':''}>Send all to parents</button><button class="btn fl" data-a="ec-unshare" ${sh?'':'disabled'}>Stop sharing</button></div>
<div class="row mt2"><button class="btn fl" data-a="ec-view">${ic('eye',16)} Preview</button><button class="btn d fl" data-a="ec-delev">${ic('trash',16)} Delete event</button></div></div>
<div class="card pad0">${r.map(x=>`<div class="li"><div class="fl"><b class="ell" style="display:block" dir="auto">${esc(x.student_name||'Student')}</b><span class="mut xs">${esc(x.class_name||'')} ${x.shared?'· sent to parent':'· not sent'}</span></div><button class="btn s" data-a="ec-dl" data-id="${x.id}" aria-label="Download PDF">${ic('download',14)} PDF</button><button class="btn s ${x.shared?'g':''}" data-a="ec-one" data-id="${x.id}">${x.shared?'Unsend':'Send'}</button><button class="btn s d" data-a="ec-rm" data-id="${x.id}" aria-label="Remove">${ic('trash',14)}</button></div>`).join('')||empty('users','No students')}</div>`}
function vCerts(){const E=ui.ec;if(!E.f.date)E.f.date=today();
 if(E.open&&S.ec.some(c=>c.id===E.open))return detail();E.open=null;
 return(tab===T2?head('Co-curricular','Choose the date, write the event name and pick the students. Certificates are made automatically.'):head('Certificates','Certificates of participation for school events'))+form()+events()}
const _page=page;page=function(){return on()?vCerts():_page()};
function count(){const n=picked().length,c=document.getElementById('eccnt'),g=document.getElementById('ecgo');if(c)c.textContent=plural(n,'student')+' selected';if(g)g.disabled=!n}
function pv(c){openSheet(`<h2>Preview</h2><div class="mt" id="ecpv" style="overflow:hidden;border:1px solid var(--line);border-radius:10px;background:#eee"></div><button class="btn g blk mt" data-a="close">Close</button>`);setTimeout(()=>{const b=document.getElementById('ecpv');if(b)ECERT.preview(c,b)},30)}
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.ec||!on())return;const k=t.dataset.ec;if(k==='name'||k==='date'||k==='teacher'){ui.ec.f[k]=t.value}},true);
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.ec==='share'&&on()){e.stopImmediatePropagation();ui.ec.f.share=t.checked;return}if(!t.dataset||t.dataset.ec!=='stu'||!on())return;e.stopImmediatePropagation();if(t.checked)ui.ec.sel.add(t.value);else ui.ec.sel.delete(t.value);count()},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='ec-')return;e.stopImmediatePropagation();
 const E=ui.ec,id=t.dataset.id,cur=()=>S.ec.find(c=>c.id===E.open);
 if(a==='ec-cls'){E.cls=t.dataset.v||'';return redraw()}
 if(a==='ec-all'){shown().forEach(s=>E.sel.add(s.id));return redraw()}
 if(a==='ec-clr'){shown().forEach(s=>E.sel.delete(s.id));return redraw()}
 if(a==='ec-prev'){const f=E.f,s=stu(picked()[0])||active()[0]||{name:'Student Name'};return pv({name:s.name,name_dv:s.name_dv,event:f.name.trim()||'Event name',date:f.date||today(),teacher:f.teacher.trim()||DEF_T})}
 if(a==='ec-make')return guard(async()=>{const f=E.f,name=f.name.trim(),ids=picked();
  if(!name)return toast('Write the event name',true);if(!f.date)return toast('Select the date',true);if(!ids.length)return toast('Choose at least one student',true);
  const c=(await must(sb.from('event_certs').insert({event_name:name,event_date:f.date,teacher_name:f.teacher.trim()||DEF_T}).select().single())).data;
  try{await must(sb.from('event_cert_students').insert(ids.map(sid=>({cert_id:c.id,student_id:sid,shared:!!f.share,shared_at:f.share?new Date().toISOString():null}))))}catch(err){await sb.from('event_certs').delete().eq('id',c.id);throw err}
  await ld();E.open=c.id;E.sel=new Set();E.f.name='';E.f.share=false;redraw();window.scrollTo(0,0);toast('Created '+plural(ids.length,'certificate')+(f.share?' and sent to parents':''))});
 if(a==='ec-open'){E.open=id;redraw();return window.scrollTo(0,0)}
 if(a==='ec-back'){E.open=null;return redraw()}
 const c=cur();
 if(a==='ec-view'&&c){const r=mine(c.id)[0];return r&&pv(data(r,c))}
 if(a==='ec-dl'&&c){const r=S.ecs.find(x=>x.id===id);return r&&ECERT.makePdf([data(r,c)],'Certificate-'+ECERT.fname(r.student_name)+'-'+ECERT.fname(c.event_name)+'.pdf')}
 if(a==='ec-dlall'&&c){const r=mine(c.id);return r.length&&ECERT.makePdf(r.map(x=>data(x,c)),'Certificates-'+ECERT.fname(c.event_name)+'.pdf')}
 const set=(ids,v)=>guard(async()=>{if(!ids.length)return;await must(sb.from('event_cert_students').update({shared:v,shared_at:v?new Date().toISOString():null}).in('id',ids));await ld();redraw();toast(v?'Sent to parents':'Sharing stopped')});
 if(a==='ec-share'&&c)return set(mine(c.id).filter(x=>!x.shared).map(x=>x.id),true);
 if(a==='ec-unshare'&&c)return set(mine(c.id).filter(x=>x.shared).map(x=>x.id),false);
 if(a==='ec-one'){const r=S.ecs.find(x=>x.id===id);return r&&set([id],!r.shared)}
 if(a==='ec-rm')return ask('Remove certificate?','This removes this student’s certificate. Parents will no longer see it.','Remove',true).then(ok=>ok&&guard(async()=>{await must(sb.from('event_cert_students').delete().eq('id',id));await ld();redraw()}));
 if(a==='ec-delev'&&c)return ask('Delete event?','This deletes the event and all its certificates. Parents will no longer see them.','Delete',true).then(ok=>ok&&guard(async()=>{await must(sb.from('event_certs').delete().eq('id',c.id));await ld();E.open=null;redraw()}))
},true);
})();
