/* Parent portal: Report book. Shows only the report books the school has shared (admin gives access). View the pages and download the PDF. The report book renderer (reportbook.js) is loaded the first time it is needed. Loaded after parentevents.js. */
(function(){
if(typeof window.stu!=='function')window.stu=id=>P.kids.find(k=>k.id===id);
P.rbooks=[];
const _load=load;
load=async function(){await _load();try{let r=await sb.rpc('parent_reports');if(r.error)r=await sb.from('report_books').select('*');P.rbooks=r.error?[]:(r.data||[]).slice().sort((a,b)=>String(b.from_date||'').localeCompare(String(a.from_date||'')))}catch(e){console.error(e);P.rbooks=[]}};
const st=document.createElement('style');
st.textContent='.rpv{overflow:hidden;border:1px solid var(--line);border-radius:12px;background:#f6f6f6}.rpv .rb2{margin:0 0 16px}.rpv>div{transform-origin:0 0}';
document.head.appendChild(st);
const semEn=t=>String(t||'').replace(/^Term\b/i,'Semester');
const mine=()=>{const k=kid();return k?P.rbooks.filter(r=>r.student_id===k.id):[]};
let rbP=null;
function needRB(){if(window.RB2)return Promise.resolve();if(rbP)return rbP;
 rbP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/reportbook.js';s.onload=ok;s.onerror=()=>{rbP=null;no(new Error('Could not open the report book. Check your internet connection and try again.'))};document.head.appendChild(s)});return rbP}
/* Home card */
const MK='<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>';
const _vh=vHome;
vHome=function(){let h=_vh();const k=kid();if(!k)return h;const l=mine();
 h=h.replace('>–</div><div class="l mut sm wrap"><b>Attendance</b>','>Attendance</div><div class="l mut sm wrap"><b>Attendance</b>');
 h=h.replace('>0%</div><div class="l mut sm wrap"><b>Learning progress</b>','>Learning progress</div><div class="l mut sm wrap"><b>Learning progress</b>');
 const card=`<button class="card" style="display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;border:1px solid var(--line);align-items:center;gap:12px;margin-bottom:12px" data-a="tab" data-t="report"><div class="chip brand" style="flex:none">${ic('book',22)}</div><div class="fl" style="min-width:0"><div class="v" style="font-size:20px;font-weight:700">Report book</div><div class="l mut sm wrap"><b>Report book</b> · ${l.length?esc(semEn(l[0].term))+' · ready to view':'not shared yet'}</div></div><span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
 const i=h.indexOf(MK);return i<0?h+card:h.slice(0,i)+card+h.slice(i)};
/* Report book page */
function vReport(){const k=kid(),l=mine();
 return switcher()+`<div class="head"><div><h1>Report book</h1><p>${esc(k?k.name:'')}</p></div><button class="btn s" data-a="tab" data-t="home">Back</button></div>`+
 (l.length?l.map(r=>`<div class="card"><div class="ch"><h2>${ic('book',18)} ${esc(semEn(r.term))}</h2></div><p class="sm mut">${esc(fdate(r.from_date))} – ${esc(fdate(r.to_date))}</p><div class="row mt2"><button class="btn p fl" data-a="rp-view" data-id="${r.id}">View</button><button class="btn fl" data-a="rp-dl" data-id="${r.id}">${ic('download',16)} Download PDF</button></div></div>`).join(''):`<div class="card">${empty('book','No report book yet','The school will share it here when it is ready.')}</div>`)}
const _pg=page;page=function(){return tab==='report'&&P.kids.length?vReport():_pg()};
function fit(){const w=document.getElementById('rpv'),i=document.getElementById('rpvi');if(!w||!i)return;const k=Math.min(1,w.clientWidth/688);i.style.width='688px';i.style.transform='scale('+k+')';w.style.height=Math.ceil((1013*2+16)*k)+'px'}
async function view(id){const r=P.rbooks.find(x=>x.id===id);if(!r)return;await needRB();const d=RB2.fromRow(r);
 openSheet(`<h2>${esc(semEn(r.term))}</h2><p class="mut sm mt2">${esc((stu(r.student_id)||{}).name||'')}</p><div class="rpv mt" id="rpv"><div id="rpvi">${RB2.pages(d)}</div></div><div class="row mt"><button class="btn p fl" data-a="rp-dl" data-id="${id}">${ic('download',16)} Download PDF</button><button class="btn fl" data-a="close">Close</button></div>`);
 setTimeout(fit,0);setTimeout(fit,400)}
window.addEventListener('resize',fit);
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='rp-')return;e.stopImmediatePropagation();
 const id=t.dataset.id;
 if(a==='rp-view')return guard(()=>view(id));
 if(a==='rp-dl')return guard(async()=>{const r=P.rbooks.find(x=>x.id===id);if(!r)return;await needRB();const s=stu(r.student_id)||{};await RB2.makePdf([RB2.fromRow(r)],'Report-Book-'+RB2.fname(s.name)+'-'+RB2.fname(r.term)+'.pdf')})},true);
})();
