/* Leaving tab: students who have left school, with the leave date and reason, and a school leaving certificate (A4 PDF)
   signed by Aminath Wasma. Loaded after library.js. Uses students.left_on and students.left_reason. */
(function(){
const SCH='Shining Stars Pre-school',SIGNER='Aminath Wasma',SIGNER_DV='އާމިނަތު ވަސްމާ',SIG='assets/sig.png',TT='ދޫކުރުން';
TABS.admin.splice(Math.max(0,TABS.admin.findIndex(t=>t[0]==='library'))+1,0,['leaving','Leaving · '+TT,'file']);
TABS.teacher.splice(Math.max(0,TABS.teacher.findIndex(t=>t[0]==='library'))+1,0,['leaving','Leaving · '+TT,'file']);
ui.lvq='';ui.lvid=null;
const PX=794,PH=1123;
const st=document.createElement('style');
st.textContent=`.lc{position:relative;box-sizing:border-box;background:#fff;color:#1a1a1a;width:${PX}px;height:${PH}px;padding:3.2u;font-family:'Public Sans',system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;--u:${PX/100}px;font-size:calc(var(--u)*2.2);overflow:hidden}
.lc *{box-sizing:border-box}
.lc-b{position:relative;width:100%;height:100%;border:.9u solid #D6191F;border-radius:1.6u;padding:.9u;display:flex;flex-direction:column}
.lc-i{flex:1;border:.3u solid #D6191F;border-radius:1u;padding:2.4u 5.5u 2.2u;display:flex;flex-direction:column;align-items:center;text-align:center;min-height:0}
.lc-lg{width:9u;height:8.5u;flex:none}.lc-lg img{width:100%;height:100%;object-fit:contain;display:block}
.lc-sc{margin-top:1u;font-size:3.1u;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#D6191F}
.lc-sd{font:400 3.6u/1.15 'MV Waheed','Faruma',sans-serif;color:#444;direction:rtl;margin-top:.4u}
.lc-ti{margin-top:1.6u;font-size:4.5u;font-weight:800;letter-spacing:.04em;white-space:nowrap;text-transform:uppercase;color:#1a1a1a;line-height:1.1}
.lc-tv{font:400 4.6u/1.25 'MV Waheed','Faruma',sans-serif;direction:rtl;margin-top:.4u;color:#D6191F}
.lc-ln{width:22u;height:.6u;border-radius:1u;background:#D6191F;margin:1.2u auto 0;flex:none}
.lc-p{margin:1.6u 0 0;font-size:2.4u;line-height:1.6;text-align:center;max-width:78u}
.lc-p b{font-weight:800}.lc-nm{display:block;font-size:3.7u;font-weight:800;margin:.3u 0;line-height:1.25;color:#D6191F;overflow-wrap:anywhere}
.lc-nd{display:block;font:400 5u/1.3 'MV Waheed','Faruma',sans-serif;direction:rtl;margin:0 0 .3u;color:#1a1a1a}
.lc-t{width:100%;margin-top:2.2u;border-collapse:collapse;text-align:start;font-size:2.05u;table-layout:fixed}
.lc-t th,.lc-t td{padding:.6u 1.2u;border-bottom:.2u solid #e4d6d6;vertical-align:top;text-align:start}
.lc-t th{width:16u;font-weight:700;color:#8f1013;font-size:1.7u;letter-spacing:.05em;text-transform:uppercase;background:#fdf3f3}
.lc-t th,.lc-t td{white-space:normal}.lc-t td{font-weight:600;overflow-wrap:anywhere;word-break:break-word}.lc-t td.d{font:400 3.6u/1.5 'MV Waheed','Faruma',sans-serif;direction:rtl;text-align:right}
.lc-t tr.hl td{color:#D6191F;font-weight:800}
.lc-sp{flex:1}
.lc-sg{width:100%;padding-bottom:.4u;display:flex;justify-content:space-between;align-items:flex-end;gap:4u;margin-top:1.4u;flex:none}
.lc-sg>div{flex:1;text-align:center;font-size:2.3u}
.lc-sl{height:9.5u;display:flex;align-items:flex-end;justify-content:center;border-bottom:.25u solid #1a1a1a;margin:0 4u .8u}.lc-sl img{max-height:9u;max-width:100%;display:block}
.lc-sg b{display:block;font-size:2.7u}.lc-sg .dv{font:400 4u/1.3 'MV Waheed','Faruma',sans-serif;direction:rtl}
.lc-pv{overflow:hidden;border:1px solid var(--line,#e3e3e3);border-radius:10px;margin:10px 0;background:#eee}.lc-pv>div{transform-origin:0 0}`.replace(/(-?[\d.]*\d)u\b/g,'calc(var(--u)*$1)');
document.head.appendChild(st);
const U=h=>h.replace(/style="([^"]*)"/g,(m,v)=>'style="'+v.replace(/(-?[\d.]*\d)u\b/g,'calc(var(--u)*$1)')+'"');
let LG='assets/logo.svg';
const lgP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1000" height="942"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1000;c.height=942;c.getContext('2d').drawImage(i,0,0,1000,942);LG=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const long=s=>{if(!s)return'–';const d=dt(s);return isNaN(d)?'–':d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
const V=x=>{x=String(x==null?'':x).trim().replace(/\s*\n\s*/g,' ');return x||'–'};
function cert(s){const dvn=(s.name_dv||'').trim(),cls=V(s.class_name),yr=s.year||'';
 const r2=(k,v,k2,v2)=>`<tr><th>${k}</th><td dir="auto">${esc(v)}</td><th>${k2}</th><td dir="auto">${esc(v2)}</td></tr>`,r1=(k,v,c)=>`<tr${c?` class="${c}"`:''}><th>${k}</th><td colspan="3" dir="auto">${esc(v)}</td></tr>`;
 return U(`<section class="lc" lang="en"><div class="lc-b"><div class="lc-i">
<div class="lc-lg"><img src="${LG}" alt=""></div><div class="lc-sc">${SCH}</div><div class="lc-sd">ޝައިނިންގ ސްޓާރސް ޕްރީ-ސުކޫލް</div>
<div class="lc-ti">School Leaving Certificate</div><div class="lc-tv">ސްކޫލް ދޫކުރުމުގެ ސެޓްފިކެޓް</div><div class="lc-ln"></div>
<p class="lc-p">This is to certify that<span class="lc-nm" dir="auto">${esc(V(s.name))}</span>${dvn?`<span class="lc-nd">${esc(dvn)}</span>`:''}
was a student of <b>${SCH}</b>${cls!=='–'?`, class <b>${esc(cls)}</b>`:''}${yr?`, in the year <b>${esc(yr)}</b>`:''}, and left the school on <b>${esc(long(s.left_on))}</b>.</p>
<table class="lc-t"><tbody>
${r2('ID card no.',V(s.id_card),'Reg. no.',V(s.reg_no))}${r2('Born',long(s.dob),'Gender',V(s.gender))}
${r2('Class',cls,'Year',V(yr))}${r2('Mother',V(s.mother_name),'Father',V(s.father_name))}
${r1('Address',V([s.address,s.island].filter(Boolean).join(', ')))}${r1('Left on',long(s.left_on),'hl')}${r1('Reason',V(s.left_reason))}
</tbody></table>
<div class="lc-sp"></div>
<div class="lc-sg"><div>Date of issue<br><b>${esc(long(today()))}</b></div>
<div><div class="lc-sl"><img src="${SIG}" alt=""></div><b>${SIGNER}</b><span class="dv">${SIGNER_DV}</span><br>${SCH}</div></div>
</div></div></section>`)}
const FP={'Faruma':'f0 f1 f2 f3 g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10'.split(' '),'MV Waheed':'w0 w1 w2 w3 w4 w5 w6a w6b w7 w8 w9 w10 w11 w12 w13'.split(' ')};
async function fonts(){if(!window.FontFace||!document.fonts)return;
 for(const fam of Object.keys(FP)){let have=false;try{have=[...document.fonts].some(f=>f.family.replace(/["']/g,'')===fam&&f.status==='loaded')}catch(e){}
  if(have)continue;try{const bufs=await Promise.all(FP[fam].map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()})));
  const f=new FontFace(fam,await new Blob(bufs).arrayBuffer());await f.load();document.fonts.add(f)}catch(e){console.error('Dhivehi fonts',e)}}
 try{await document.fonts.ready}catch(e){}}
const lib=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load the PDF tools. Check your internet connection and try again.'));document.head.appendChild(s)});
async function libs(){if(!window.html2canvas)await lib('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');if(!window.jspdf)await lib('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}
let working=false;
async function makePdf(list,file){if(working)return;working=true;let host;
 try{toast('Preparing certificate…');await libs();await lgP;await fonts();
  host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:'+PX+'px';host.innerHTML=list.map(cert).join('');document.body.appendChild(host);
  await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));await new Promise(r=>setTimeout(r,60));
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true}),secs=[...host.querySelectorAll('.lc')];
  for(let i=0;i<secs.length;i++){const c=await window.html2canvas(secs[i],{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
   if(i)pdf.addPage('a4','portrait');pdf.addImage(c.toDataURL('image/jpeg',0.93),'JPEG',0,0,210,297,undefined,'FAST')}
  pdf.save(file);toast('Downloaded '+file)}
 catch(e){console.error(e);toast(typeof errText==='function'?errText(e):String(e&&e.message||e),true)}
 finally{if(host)host.remove();working=false}}
const low=v=>String(v||'').trim().toLowerCase();
const left=()=>S.students.filter(s=>s.status==='left').sort((a,b)=>String(b.left_on||'').localeCompare(String(a.left_on||''))||String(a.name).localeCompare(String(b.name)));
const find=()=>{const q=low(ui.lvq);return left().filter(s=>!q||low(s.name).includes(q)||low(s.name_dv).includes(q)||low(s.id_card).includes(q)||low(s.class_name).includes(q))};
const BTN='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';
const row=s=>`<button class="li" style="${BTN}" data-a="lv-open" data-id="${s.id}">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs ell" style="display:block" dir="auto">${esc([s.class_name,s.left_on?'Left '+fdate(s.left_on):'No leave date yet'].filter(Boolean).join(' · '))}</span></div>${ic('chev',18)}</button>`;
const list=()=>{const l=find();return l.length?l.map(row).join(''):empty('users',left().length?'No students found':'No students have left yet')};
function vLeaving(){const n=left().length;
 return head('Leaving · '+TT,'Students who left school, and their leaving certificate')+
 `<div class="grid">${kpi('inbox','Left school',n,'')}${kpi('users','Still enrolled',active().length,'info')}</div>
<div class="row nw mt2"><button class="btn p fl" data-a="lv-new" ${active().length?'':'disabled'}>${ic('file',16)} Mark a student as left</button></div>
<div class="srch mt2">${ic('search',18)}<input data-i="lvq" type="search" placeholder="Search student, ID card or class" value="${esc(ui.lvq)}" aria-label="Search students who left"></div>
<div class="card pad0 mt" id="lvlist">${list()}</div>`}
const _page=page;
page=function(){return tab==='leaving'?vLeaving():_page()};
function newSheet(pre){const a=active().sort((x,y)=>String(x.name).localeCompare(String(y.name)));
 return`<h2>Mark a student as left</h2><p class="mut sm">The student moves to the Left list. You can then download their leaving certificate.</p>
<form data-s="lv-new" class="mt" novalidate><label class="f"><span>Student</span><select name="sid" required><option value="">Choose a student</option>${a.map(s=>`<option value="${s.id}" ${pre===s.id?'selected':''}>${esc(s.name)}${s.class_name?' · '+esc(s.class_name):''}</option>`).join('')}</select></label>
<label class="f"><span>Date of leaving</span><input name="on" type="date" min="2000-01-01" value="${today()}" required></label>
<label class="f"><span>Reason for leaving (optional)</span><textarea name="why" dir="auto" maxlength="300" rows="3"></textarea></label>
<div class="row"><button class="btn p fl">Mark as left</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`}
function editSheet(s){return`<h2>Leaving details</h2><p class="mut sm wrap" dir="auto">${esc(s.name)}</p>
<form data-s="lv-save" data-id="${s.id}" class="mt" novalidate><label class="f"><span>Date of leaving</span><input name="on" type="date" min="2000-01-01" value="${esc(s.left_on||'')}" required></label>
<label class="f"><span>Reason for leaving (optional)</span><textarea name="why" dir="auto" maxlength="300" rows="3">${esc(s.left_reason||'')}</textarea></label>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`}
function sheet(s){return`<div class="row nw">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:56px;height:56px;border-radius:50%;object-fit:cover">`:av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm" dir="auto">${esc([s.class_name,s.id_card].filter(Boolean).join(' · '))}</div></div></div>
<dl class="dl mt"><dt>Left on</dt><dd>${esc(s.left_on?fdate(s.left_on):'Not set')}</dd><dt>Reason</dt><dd dir="auto">${esc(s.left_reason||'–')}</dd></dl>
<div class="lc-pv" id="lcpv"><div></div></div>
<p class="xs mut">The certificate carries all the student’s details, the leave date and ${SIGNER}’s name and signature.</p>
<div class="row mt2"><button class="btn p fl" data-a="lv-dl" ${s.left_on?'':'disabled'}>${ic('download',16)} Download certificate</button><button class="btn fl" data-a="lv-edit">${ic('edit',14)} Leave details</button></div>
${s.left_on?'':'<p class="sm mut mt2">Set the leave date first.</p>'}
<div class="row mt2"><button class="btn fl" data-a="lv-back">Re-activate student</button><button type="button" class="btn g fl" data-a="close">Close</button></div>`}
async function draw2(){const w=document.getElementById('lcpv'),s=ui.lvid&&stu(ui.lvid);if(!w||!s)return;await lgP;await fonts();if(!document.getElementById('lcpv'))return;
 const i=w.firstElementChild;i.innerHTML=cert(s);const c=i.firstElementChild,k=Math.min(1,w.clientWidth/PX);i.style.width=PX+'px';i.style.transform='scale('+k+')';w.style.height=Math.ceil(PH*k)+'px'}
const fn=s=>'Leaving-Certificate-'+RB2.fname(s.name)+'.pdf';
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
 if(a==='stu-status'){const s=stu(t.dataset.id);if(!s)return;e.stopImmediatePropagation();
  if(s.status==='active'){ui.lvid=s.id;return openSheet(newSheet(s.id))}
  return guard(async()=>{await must(sb.from('students').update({status:'active',left_on:null,left_reason:null}).eq('id',s.id));await reload('students');redraw();stuSheet(s.id);toast('Student re-activated')})}
 if(a.slice(0,3)!=='lv-')return;e.stopImmediatePropagation();
 if(a==='lv-new')return openSheet(newSheet(''));
 if(a==='lv-open'){ui.lvid=t.dataset.id;const s=stu(ui.lvid);if(!s)return;openSheet(sheet(s));return setTimeout(draw2,30)}
 const s=ui.lvid&&stu(ui.lvid);if(!s)return;
 if(a==='lv-dl')return makePdf([s],fn(s));
 if(a==='lv-edit')return openSheet(editSheet(s));
 if(a==='lv-back')return guard(async()=>{await must(sb.from('students').update({status:'active',left_on:null,left_reason:null}).eq('id',s.id));await reload('students');closeSheet();redraw();toast('Student re-activated')})},true);
document.addEventListener('input',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(i==='lvq'){ui.lvq=t.value;const l=document.getElementById('lvlist');if(l)l.innerHTML=list()}});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(s!=='lv-new'&&s!=='lv-save')return;e.preventDefault();e.stopImmediatePropagation();const d=fm(f);
 const on=(d.on||'').trim(),why=(d.why||'').trim();if(!on)return toast('Choose the date of leaving',true);if(on>today())return toast('The leave date cannot be in the future',true);
 if(s==='lv-new')return guard(async()=>{const id=d.sid;if(!id||!stu(id))return toast('Choose a student',true);
  await must(sb.from('students').update({status:'left',left_on:on,left_reason:why||null}).eq('id',id));await reload('students');ui.lvid=id;closeSheet();redraw();toast('Marked as left');openSheet(sheet(stu(id)));setTimeout(draw2,30)});
 return guard(async()=>{const id=f.dataset.id;await must(sb.from('students').update({left_on:on,left_reason:why||null}).eq('id',id));await reload('students');redraw();ui.lvid=id;openSheet(sheet(stu(id)));setTimeout(draw2,30);toast('Saved')})},true);
})();
