/* Class list PDF: a button on the Classes tab (all classes) and on each class (that class). Loaded after telegram.js. */
(function(){
const SCH='Shining Stars Pre-school',PER=15;
const st=document.createElement('style');
st.textContent=`.rb2.cl{border:0;border-radius:0;padding:26px 28px 18px}
.cl-h{display:flex;align-items:center;gap:14px;border-bottom:3px solid #D6191F;padding-bottom:12px}
.cl-h img{width:62px;height:58px;object-fit:contain;flex:none}
.cl-h .t{flex:1;min-width:0}.cl-h b{display:block;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#D6191F}
.cl-h h1{margin:2px 0 0;font-size:24px;line-height:1.2;overflow-wrap:anywhere}
.cl-h .m{text-align:right;font-size:11px;color:#555;flex:none;line-height:1.5}
.cl-t{width:100%;border-collapse:collapse;margin-top:14px;font-size:11.5px}
.cl-t th{background:#D6191F;color:#fff;text-align:left;font-size:10px;letter-spacing:.05em;text-transform:uppercase;padding:7px 8px;font-weight:700}
.cl-t td{padding:6px 8px;border-bottom:1px solid #e6e6e6;vertical-align:middle;overflow-wrap:anywhere}
.cl-t tr:nth-child(even) td{background:#faf4f4}
.cl-t .n{width:26px;text-align:center;color:#777}.cl-t .d{font:400 15px/1.3 'MV Waheed','Faruma',sans-serif;color:#444;direction:rtl;text-align:left}
.cl-f{margin-top:auto;display:flex;justify-content:space-between;font-size:10px;color:#777;border-top:1px solid #ddd;padding-top:8px}`;
document.head.appendChild(st);
let LOGO='assets/logo.svg';
const lp=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="700" height="659"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=700;c.height=659;c.getContext('2d').drawImage(i,0,0,700,659);LOGO=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const low=v=>String(v||'').trim().toLowerCase();
const inCls=(s,n)=>n==='~none'?!(s.class_name||'').trim():low(s.class_name)===low(n);
const clsNames=()=>{const m=new Map();(S.classes||[]).forEach(c=>m.set(low(c.name),c.name.trim()));active().forEach(s=>{const n=(s.class_name||'').trim();if(n&&!m.has(low(n)))m.set(low(n),n)});return[...m.values()].sort((a,b)=>a.localeCompare(b))};
function pagesFor(names){const out=[];names.forEach(n=>{const l=active().filter(s=>inCls(s,n)).sort((a,b)=>String(a.name).localeCompare(b.name));
  const tot=Math.max(1,Math.ceil(l.length/PER));for(let p=0;p<tot;p++)out.push({n,l:l.slice(p*PER,p*PER+PER),all:l.length,p:p+1,tot,off:p*PER})});return out}
function render(pg){const label=pg.n==='~none'?'No class':pg.n;
  const rows=pg.l.map((s,i)=>{const gd=(s.mother_name||s.father_name||'').trim(),ph=(s.mother_phone||s.father_phone||'').trim();
    return`<tr><td class="n">${pg.off+i+1}</td><td><b dir="auto">${esc(s.name)}</b>${s.name_dv?`<div class="d" dir="rtl" lang="dv">${esc(s.name_dv)}</div>`:''}</td><td dir="ltr">${esc(s.id_card||s.reg_no||'–')}</td><td>${s.dob?esc(fdate(s.dob)):'–'}</td><td dir="auto">${esc(gd||'–')}</td><td dir="ltr">${esc(ph||'–')}</td></tr>`}).join('');
  return`<section class="rb2 cl"><div class="cl-h"><img src="${LOGO}" alt=""><div class="t"><b>${SCH} · Class list${window.SSYEAR?' · '+SSYEAR():''}</b><h1 dir="auto">${esc(label)}</h1></div><div class="m">${pg.all} student${pg.all===1?'':'s'}<br>${esc(fdate(today()))}</div></div>
<table class="cl-t"><thead><tr><th class="n">#</th><th>Student</th><th>ID card no.</th><th>Date of birth</th><th>Guardian</th><th>Phone</th></tr></thead><tbody>${rows||'<tr><td colspan="6" style="text-align:center;color:#777;padding:24px">No students in this class</td></tr>'}</tbody></table>
<div class="cl-f"><span>${SCH}</span><span>Page ${pg.p} of ${pg.tot}</span></div></section>`}
const btn=(a,v,t)=>`<button class="btn p blk mt2" data-cl="${a}"${v!=null?` data-v="${esc(v)}"`:''}>${ic('download',16)} ${t}</button>`;
function afterHead(h,x){const i=h.indexOf('<div class="head">');if(i<0)return x+h;let d=0,j=i;const re=/<div\b|<\/div>/g;re.lastIndex=i;let m;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(d===0){j=re.lastIndex;break}}return h.slice(0,j)+x+h.slice(j)}
const _page=page;
page=function(){const h=_page();if(tab!=='classes'||!isStr(h))return h;
  const n=ui.cview;return afterHead(h,n!=null?btn('one',n,'Download class list (PDF)'):btn('all',null,'Download class lists (PDF)'))};
function isStr(x){return typeof x==='string'}
document.addEventListener('click',e=>{const t=e.target.closest('[data-cl]');if(!t)return;e.stopImmediatePropagation();
  const a=t.dataset.cl,n=t.dataset.v,names=a==='one'?[n]:clsNames().concat(active().some(s=>!(s.class_name||'').trim())?['~none']:[]);
  const list=pagesFor(names);if(!list.length)return toast('No classes',true);
  lp.then(()=>RB2.makePdf(list,'Class-List-'+RB2.fname(a==='one'?(n==='~none'?'No-class':n):'All-classes')+'.pdf',render))},true);
})();
