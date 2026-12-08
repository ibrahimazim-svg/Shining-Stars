/* Parent portal: Certificates. Shows the certificates of participation the school has sent (grouped under the event name). View and download as PDF.
   The certificate template (certtpl.js) is loaded the first time it is needed. Loaded after parentreport.js. */
(function(){
P.certs=[];
const _load=load;
load=async function(){await _load();try{const r=await sb.rpc('parent_certs');P.certs=r.error?[]:(r.data||[])}catch(e){console.error(e);P.certs=[]}};
const mine=()=>{const k=kid();return k?P.certs.filter(c=>c.student_id===k.id).sort((a,b)=>String(b.event_date).localeCompare(String(a.event_date))):[]};
let tp=null;
function need(){if(window.ECERT)return Promise.resolve();if(tp)return tp;
 tp=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/certtpl.js';s.onload=ok;s.onerror=()=>{tp=null;no(new Error('Could not open the certificate. Check your internet connection and try again.'))};document.head.appendChild(s)});return tp}
const dat=c=>{const k=kid()||{};return{name:c.student_name||k.name,name_dv:c.student_name_dv||k.name_dv,event:c.event_name,date:c.event_date,teacher:c.teacher_name}};
const MK='<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>';
const _vh=vHome;
vHome=function(){let h=_vh();const k=kid();if(!k)return h;const l=mine();
 const card=`<button class="card" style="display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;border:1px solid var(--line);align-items:center;gap:12px;margin-bottom:12px" data-a="tab" data-t="certs"><div class="chip ok" style="flex:none">${ic('file',22)}</div><div class="fl" style="min-width:0"><div class="v" style="font-size:20px;font-weight:700">Certificates</div><div class="l mut sm wrap"><b>Certificates</b> · ${l.length?esc(l.length+(l.length===1?' certificate':' certificates')):'none yet'}</div></div><span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
 const i=h.indexOf(MK);return i<0?h+card:h.slice(0,i)+card+h.slice(i)};
function vCerts(){const k=kid(),l=mine();
 return switcher()+`<div class="head"><div><h1>Certificates</h1><p>${esc(k?k.name:'')}</p></div><button class="btn s" data-a="tab" data-t="home">Back</button></div>`+
 (l.length?l.map(c=>`<div class="card"><div class="ch"><h2 class="wrap" dir="auto">${ic('file',18)} ${esc(c.event_name)}</h2></div><p class="sm mut">Certificate of Participation · ${esc(fdate(c.event_date))}</p><div class="row mt2"><button class="btn p fl" data-a="pc-view" data-id="${c.row_id}">View</button><button class="btn fl" data-a="pc-dl" data-id="${c.row_id}">${ic('download',16)} Download PDF</button></div></div>`).join(''):`<div class="card">${empty('file','No certificates yet','The school will send certificates here after an event.')}</div>`)}
const _pg=page;page=function(){return tab==='certs'&&P.kids.length?vCerts():_pg()};
async function view(c){await need();openSheet(`<h2 class="wrap" dir="auto">${esc(c.event_name)}</h2><div class="mt" id="pcv" style="overflow:hidden;border:1px solid var(--line);border-radius:10px;background:#eee"></div><div class="row mt"><button class="btn p fl" data-a="pc-dl" data-id="${c.row_id}">${ic('download',16)} Download PDF</button><button class="btn fl" data-a="close">Close</button></div>`);
 setTimeout(()=>{const b=document.getElementById('pcv');if(b)ECERT.preview(dat(c),b)},30)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='pc-')return;e.stopImmediatePropagation();
 const c=P.certs.find(x=>x.row_id===t.dataset.id);if(!c)return;
 if(a==='pc-view')return guard(()=>view(c));
 if(a==='pc-dl')return guard(async()=>{await need();await ECERT.makePdf([dat(c)],'Certificate-'+ECERT.fname(c.student_name||(kid()||{}).name)+'-'+ECERT.fname(c.event_name)+'.pdf')})},true);
})();
