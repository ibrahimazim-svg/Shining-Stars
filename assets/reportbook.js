/* Report book v2: 2-page report (cover + progress), class teacher fields, signature, header/footer, PDF download (single and all). Loaded after books.js. */
(function(){
const SCHOOL='Shining Stars Pre-school',TEACHER='Aminath Wasma',SIG='assets/sig.png';
const st=document.createElement('style');
st.textContent=`.rb2{box-sizing:border-box;width:182mm;height:268mm;margin:0 auto;background:#fff;color:#1a1a1a;font:12px/1.45 'Public Sans','Noto Sans Thaana',system-ui,sans-serif;display:flex;flex-direction:column;position:relative;overflow:hidden;border:2px solid #D6191F;border-radius:10px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.rb2 *{box-sizing:border-box}
.rb2-h{display:flex;align-items:center;gap:12px;padding:12px 18px;background:#D6191F;color:#fff}
.rb2-h img{width:42px;height:42px;border-radius:10px;background:#fff;object-fit:cover}
.rb2-h b{font-size:17px;display:block;line-height:1.2}.rb2-h span{font-size:11.5px}
.rb2-h .r{margin-inline-start:auto;text-align:end;font-size:11.5px}
.rb2-b{flex:1;min-height:0;padding:14px 20px;display:flex;flex-direction:column;gap:9px}
.rb2-f{display:flex;justify-content:space-between;gap:10px;padding:8px 18px;border-top:2px solid #D6191F;font-size:10.5px;color:#555}
.rb2-cov{align-items:center;text-align:center;justify-content:center;gap:14px}
.rb2-cov .lg{width:140px;height:140px;border-radius:28px;object-fit:cover;border:3px solid #D6191F}
.rb2-cov h1{margin:0;font-size:27px;letter-spacing:.04em;color:#D6191F}
.rb2-cov .tm{font-size:15px;font-weight:600;margin:0}.rb2-cov .dt{margin:0;color:#555}
.rb2-dl{display:grid;grid-template-columns:150px 1fr;width:100%;text-align:start;border:1px solid #e3e3e3;border-radius:10px;overflow:hidden;margin:6px 0 0}
.rb2-dl b{background:#fdf0f0;padding:7px 12px;border-bottom:1px solid #eee;font-weight:600}
.rb2-dl span{padding:7px 12px;border-bottom:1px solid #eee;overflow-wrap:anywhere}
.rb2 h3{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#D6191F;margin:0 0 4px}
.rb2-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.rb2-stats div{border:1px solid #e3e3e3;border-radius:8px;padding:4px 6px;text-align:center}
.rb2-stats b{display:block;font-size:18px}.rb2-stats span{font-size:10.5px;color:#666}
.rb2-sk{display:grid;grid-template-columns:1fr 1fr;column-gap:14px;list-style:none;margin:0;padding:0;font-size:11px}
.rb2-sk li{padding:1px 0}.rb2-sk .y{color:#1a7f37}
.rb2-box{border:1px solid #ddd;border-radius:8px;padding:6px 10px;min-height:48px;font-size:11.5px;line-height:1.4;white-space:pre-wrap;overflow-wrap:anywhere}
.rb2-g{flex:1 1 auto;display:flex;flex-direction:column;min-height:0}.rb2-g .rb2-box{flex:1}
.rb2-sg{display:flex;gap:18px;margin-top:auto;align-items:flex-end}
.rb2-sg>div{flex:1;text-align:center;font-size:11px}
.rb2-sl{height:48px;border-bottom:1px solid #111;display:flex;align-items:flex-end;justify-content:center;margin-bottom:3px}
.rb2-sl img{height:46px;max-width:100%;object-fit:contain}
#rbx{position:fixed;left:-10000px;top:0;width:182mm}
@media print{.rb2{break-after:page;page-break-after:always;border-radius:0}.rb2:last-child{break-after:auto;page-break-after:auto}}`;
document.head.appendChild(st);

const sigOn=d=>{const s=d.snap||{};return s.sig===undefined?!d.id:!!s.sig};
const tnameOf=d=>((d.snap||{}).teacher||TEACHER);
const fromRow=r=>({sid:r.student_id,id:r.id,term:r.term,from:r.from_date,to:r.to_date,snap:r.snapshot||{},effort:r.effort,comment:r.comment||'',next_steps:r.next_steps||''});

function pages(d){
const sn=d.snap||{},s=Object.assign({},sn,stu(d.sid)||{}),a=sn.att||{},its=sn.items||[],done=its.filter(i=>i.done).length;
const to=d.to<today()?d.to:today(),days=CAL.count(d.from,to),pct=a.marked?Math.round(((a.present||0)+(a.late||0))/a.marked*100):null;
const head=p=>`<div class="rb2-h"><img src="${LOGO}" alt=""><div><b>${SCHOOL}</b><span>Student Report Book</span></div><div class="r">${esc(d.term)}<br>${esc(fdate(d.from))} – ${esc(fdate(d.to))}</div></div>`;
const foot=p=>`<div class="rb2-f"><span>${SCHOOL} · Report Book</span><span dir="auto">${esc(s.name||'')}</span><span>Page ${p} of 2</span></div>`;
const row=(k,v)=>`<b>${k}</b><span dir="auto">${v==null||v===''?'–':esc(v)}</span>`;
const place=[s.address,s.island].filter(Boolean).join(', ');
const p1=`<section class="rb2">${head()}<div class="rb2-b rb2-cov"><img class="lg" src="${LOGO}" alt=""><h1>STUDENT REPORT BOOK</h1><p class="tm">${esc(d.term)}</p><p class="dt">${esc(fdate(d.from))} – ${esc(fdate(d.to))}</p>
<div class="rb2-dl">${row('Student name',s.name)}${row('ID card number',s.id_card)}${row('Registration no.',s.reg_no)}${row('Class',s.class_name)}${row('Date of birth',s.dob?fdate(s.dob)+' ('+ageOf(s.dob)+')':'')}${row('Gender',s.gender)}${row('Mother',[s.mother_name,s.mother_phone].filter(Boolean).join(' · '))}${row('Father',[s.father_name,s.father_phone].filter(Boolean).join(' · '))}${row('Address',place)}${row('Class teacher',tnameOf(d))}</div></div>${foot(1)}</section>`;
const box=(t,v)=>`<div class="rb2-g"><h3>${t}</h3><div class="rb2-box" dir="auto">${esc(v||'')}</div></div>`;
const shown=its.slice(0,20);
const p2=`<section class="rb2">${head()}<div class="rb2-b"><div><h3>Attendance</h3><div class="rb2-stats"><div><b>${a.present||0}</b><span>Present</span></div><div><b>${a.late||0}</b><span>Late</span></div><div><b>${a.absent||0}</b><span>Absent</span></div><div><b>${pct==null?'–':pct+'%'}</b><span>Attendance (${days} school days)</span></div></div></div>
<div><h3>Learning progress · ${done} of ${its.length} skills</h3><ul class="rb2-sk">${shown.map(i=>`<li class="${i.done?'y':''}">${i.done?'✓':'○'} ${esc(i.title)}</li>`).join('')||'<li>No checklist items</li>'}${its.length>shown.length?`<li>+ ${its.length-shown.length} more</li>`:''}</ul></div>
${d.effort?`<div><h3>Effort</h3><div>${esc(d.effort)}</div></div>`:''}
${box('Need to improve',d.next_steps)}${box('Student improvements',sn.improve)}${box('Class teacher comment',d.comment)}
<div class="rb2-sg"><div><div class="rb2-sl">${sigOn(d)?`<img src="${SIG}" alt="">`:''}</div><b dir="auto">${esc(tnameOf(d))}</b><br>Class teacher</div><div><div class="rb2-sl"></div>Principal</div><div><div class="rb2-sl"></div>Parent</div></div></div>${foot(2)}</section>`;
return p1+p2}

function printHtml(h){const o=document.getElementById('pb');if(o)o.remove();const x=document.createElement('div');x.id='pb';x.innerHTML=h;document.body.appendChild(x);
Promise.all([...x.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0)).then(()=>setTimeout(()=>window.print(),80))}

const lib=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load the PDF tools. Check your internet connection and try again.'));document.head.appendChild(s)});
async function libs(){if(!window.html2canvas)await lib('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');if(!window.jspdf)await lib('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}
const fname=s=>String(s||'').replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,'-').slice(0,60)||'report';
let working=false;
async function makePdf(list,file){if(working)return;working=true;let host;
try{toast('Preparing PDF…');await libs();
host=document.createElement('div');host.id='rbx';host.innerHTML=list.map(pages).join('');document.body.appendChild(host);
if(document.fonts&&document.fonts.ready)await document.fonts.ready;
await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));
const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true}),secs=[...host.querySelectorAll('.rb2')];
for(let i=0;i<secs.length;i++){if(secs.length>2&&i%2===0)toast('Preparing report '+(i/2+1)+' of '+secs.length/2+'…');
const c=await window.html2canvas(secs[i],{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false});
if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',0.9),'JPEG',14,14,182,268,undefined,'FAST')}
pdf.save(file);toast('Downloaded '+file)}
catch(e){console.error(e);if(host)host.remove();host=null;if(/PDF tools/.test(String(e&&e.message))){toast('PDF download is not available right now. Opening the print view: choose Save as PDF.',true);printHtml(list.map(pages).join(''))}else toast(errText(e),true)}
finally{if(host)host.remove();working=false}}

const attOf=(sid,from,to)=>all(()=>sb.from('attendance').select('*').eq('student_id',sid).gte('day',from).lte('day',to).order('day'));
const snapOf=(s,att)=>{const c=k=>att.filter(a=>a.status===k).length;return{att:{present:c('present'),absent:c('absent'),late:c('late'),marked:att.length},items:S.items.filter(i=>i.active).map(i=>({title:i.title,done:S.marks.some(m=>m.student_id===s.id&&m.item_id===i.id&&m.done)}))}};

function keep(){const d=ui.rbd,f=document.querySelector('#ov form[data-s=rb-save]');if(!d||!f)return;const v=fm(f);
d.effort=nul(v.effort);d.next_steps=v.next_steps||'';d.comment=v.comment||'';d.snap=Object.assign({},d.snap,{improve:v.improve||'',teacher:(v.tname||'').trim()||TEACHER,sig:v.sig?1:0})}
function sheetHtml(d){const s=stu(d.sid)||{},a=(d.snap||{}).att||{present:0,late:0,absent:0},its=(d.snap||{}).items||[],done=its.filter(i=>i.done).length,sn=d.snap||{};
return`<div class="row nw">${av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm">${esc(d.term)} · ${esc(fdate(d.from))} – ${esc(fdate(d.to))}</div><div class="mt2">${d.id?badge('Saved','ok'):badge('Not saved yet','warn')}</div></div></div>
<div class="grid mt">${kpi('check','Present',(a.present||0)+(a.late||0),'ok',(a.late||0)+' late · '+(a.absent||0)+' absent')}${kpi('list','Skills learned',done+'/'+its.length,'info')}</div>
<form data-s="rb-save" class="mt" novalidate><label class="f"><span>Effort</span><select name="effort"><option value="">–</option>${['Excellent','Very good','Good','Needs support'].map(e=>`<option ${d.effort===e?'selected':''}>${e}</option>`).join('')}</select></label>
<label class="f"><span>Need to improve</span><textarea name="next_steps" dir="auto" maxlength="450" rows="3">${esc(d.next_steps||'')}</textarea></label>
<label class="f"><span>Student improvements</span><textarea name="improve" dir="auto" maxlength="450" rows="3">${esc(sn.improve||'')}</textarea></label>
<label class="f"><span>Class teacher comment</span><textarea name="comment" dir="auto" maxlength="600" rows="4">${esc(d.comment||'')}</textarea></label>
<label class="f"><span>Class teacher</span><input name="tname" dir="auto" maxlength="80" value="${esc(tnameOf(d))}"></label>
<label class="row nw" style="gap:10px;margin-bottom:14px"><input type="checkbox" name="sig" value="1" ${sigOn(d)?'checked':''} style="width:auto;min-height:0"><span>Add teacher signature (${TEACHER})</span></label>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="rb2-dl">${ic('download',16)} Download PDF</button></div>
<div class="row mt2"><button type="button" class="btn fl" data-a="rb2-print">${ic('file',16)} Print</button><button type="button" class="btn fl" data-a="rb2-refresh">Refresh data</button>${isAdmin()&&d.id?`<button type="button" class="btn d fl" data-a="rb-del">Delete</button>`:''}</div>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button></form>`}

const _os=openSheet;
openSheet=function(h){if(typeof h==='string'&&h.indexOf('data-s="rb-save"')>=0&&ui.rbd)h=sheetHtml(ui.rbd);return _os(h)};
const _page=page;
page=function(){const h=_page();return tab!=='reports'?h:h.replace(/<button class="btn" data-a="rb-printall"[^>]*>[\s\S]*?<\/button>/,m=>{const n=Number((m.match(/\((\d+)\)/)||[])[1]||0);return`<button class="btn p" data-a="rb2-dlall" ${n?'':'disabled'}>${ic('download',16)} Download all (${n})</button>`})};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='rb2')return;e.stopImmediatePropagation();
if(a==='rb2-dl'){keep();const d=ui.rbd,s=stu(d.sid)||{};return makePdf([d],'Report-Book-'+fname(s.name)+'-'+fname(d.term)+'.pdf')}
if(a==='rb2-print'){keep();return printHtml(pages(ui.rbd))}
if(a==='rb2-refresh')return guard(async()=>{keep();const d=ui.rbd;d.snap=Object.assign({},d.snap,snapOf(stu(d.sid),await attOf(d.sid,d.from,d.to)));closeSheet();_os(sheetHtml(d));toast('Data refreshed. Press Save to keep it.')});
if(a==='rb2-dlall')return guard(async()=>{const T=ui.rb,ss=active().filter(s=>!ui.rbc||s.class_name===ui.rbc),l=[];
ss.forEach(s=>{const r=S.reports.find(x=>x.student_id===s.id&&x.term===T.term);if(r)l.push(fromRow(r))});
if(!l.length)return toast('No saved report books for this term',true);
for(const d of l)if(!d.snap.att)d.snap=Object.assign({},d.snap,snapOf(stu(d.sid),await attOf(d.sid,d.from,d.to)));
await makePdf(l,'Report-Books-'+fname(ui.rbc||'All-classes')+'-'+fname(T.term)+'.pdf')})},true);

window.RB2={pages,fromRow};
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.s!=='rb-save')return;e.preventDefault();e.stopImmediatePropagation();
guard(async()=>{keep();const r=ui.rbd,sn=Object.assign({},r.snap);
await must(sb.from('report_books').upsert({student_id:r.sid,term:r.term,from_date:r.from,to_date:r.to,effort:nul(r.effort),comment:nul(r.comment),next_steps:nul(r.next_steps),snapshot:sn},{onConflict:'student_id,term'}));
await reload('reports');S.audit=null;const n=S.reports.find(x=>x.student_id===r.sid&&x.term===r.term);r.id=n&&n.id;r.snap=sn;redraw();closeSheet();_os(sheetHtml(r));toast('Report book saved')})},true);
})();
