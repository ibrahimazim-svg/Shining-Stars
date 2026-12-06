/* Portfolio tab: pick a class or search a student, then preview/print/download a portfolio cover (English or Dhivehi). Loaded after photo.js. */
(function(){
const MON=['ޖެނުއަރީ','ފެބްރުއަރީ','މާރިޗު','އޭޕްރިލް','މެއި','ޖޫން','ޖުލައި','އޯގަސްޓް','ސެޕްޓެމްބަރު','އޮކްޓޯބަރު','ނޮވެމްބަރު','ޑިސެމްބަރު'];
const TITLE_DV='ޕޯޓްފޯލިއޯ',SCH='Shining Stars Pre-school',SCH_DV='ޝައިނިންގ ސްޓާރސް ޕްރީ-ސުކޫލް';
const L={en:{cls:'Class',dob:'Date of birth',idc:'ID card number',yr:'Age',gd:'Guardian name',ph:'Guardian phone number'},dv:{cls:'ކުލާސް',dob:'އުފަން ތާރީޚް',idc:'އައިޑީ ކާޑު ނަންބަރު',yr:'އުމުރު',gd:'ބެލެނިވެރިޔާގެ ނަން',ph:'ބެލެނިވެރިޔާގެ ފޯނު ނަންބަރު'}};
TABS.admin.splice(Math.max(0,TABS.admin.findIndex(t=>t[0]==='reports'))+1,0,['portfolio','Portfolio · '+TITLE_DV,'book']);
TABS.teacher.splice(Math.max(0,TABS.teacher.findIndex(t=>t[0]==='reports'))+1,0,['portfolio','Portfolio · '+TITLE_DV,'book']);
ui.pfc='';ui.pfq='';ui.pfl='en';ui.pfs=null;
const st=document.createElement('style');
st.textContent=`.rb2.pf{background:#fff;border:0;border-radius:0;align-items:center;text-align:center}
.pf-top{position:relative;width:100%;height:104px;color:#fff;padding-top:20px;flex:none}.pf-top b{position:relative;z-index:1}.pf-top svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;transform:scaleY(-1)}
.pf-top b{display:block;font-size:20px;letter-spacing:.04em;line-height:1.3}
.pf-wv{position:absolute;left:0;bottom:-34px;width:100%;height:36px;display:block}
.pf-lg{position:relative;flex:none;width:124px;height:117px;margin-top:10px;display:flex;align-items:center;justify-content:center}
.pf-lg img{width:100%;height:100%;object-fit:contain;display:block}
.pf-t{margin:4px 0 0;font:400 64px/1.4 'MV Waheed','Faruma',sans-serif;color:#D6191F;letter-spacing:0}
.pf-te{margin:0;font-size:15px;font-weight:700;letter-spacing:.5em;color:#1a1a1a;padding-inline-start:.5em}
.pf-yr{margin:12px 0 0;display:inline-block;padding:4px 22px;border-radius:999px;background:#1a1a1a;color:#fff;font-weight:700;font-size:16px;letter-spacing:.12em}
.pf-phw{position:relative;flex:none;width:196px;height:196px;margin-top:14px;border-radius:50%;background:#fff;border:7px solid #D6191F;box-shadow:0 0 0 3px #1a1a1a,0 0 0 12px #fff;overflow:hidden;z-index:1}
.pf-row{position:relative;width:100%;display:flex;justify-content:center;margin-top:14px}.pf-row .pf-phw{margin-top:0}.pf-ln{position:absolute;left:0;top:-22px;width:100%;height:240px;display:block;z-index:0}
.pf-phw img{width:100%;height:100%;object-fit:cover;display:block}
.pf-ini{width:100%;height:100%;background:#fdecec;color:#D6191F;font:700 64px/182px 'Public Sans',system-ui,sans-serif;text-align:center}
.pf-st{position:absolute;width:26px;height:26px}
.pf-n{margin:14px 0 0;max-width:86%}
.pf-n .d{font:400 38px/1.45 'MV Waheed','Faruma',sans-serif;overflow-wrap:anywhere}
.pf-n .e{font-size:22px;font-weight:700;line-height:1.3;overflow-wrap:anywhere}.pf-n .d+.e{font-size:19px;font-weight:600;color:#444}
.pf-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:calc(100% - 64px);margin-top:14px;text-align:start}
.pf-g div{background:#fff;border-radius:12px;border-inline-start:6px solid #D6191F;padding:9px 14px;box-shadow:0 1px 5px rgba(0,0,0,.18)}
.pf-g small{display:block;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8a1216;font-weight:700}
.pf-g span{display:block;font-size:15px;font-weight:600;overflow-wrap:anywhere;margin-top:2px}
.pf-bot{position:relative;margin-top:auto;width:100%;height:104px;flex:none;color:#fff;font-size:13px;letter-spacing:.05em}
.pf-bot svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.pf-bot span{position:absolute;left:0;right:0;bottom:34px;text-align:center}
.rb2.pf.dv .pf-top b,.rb2.pf.dv .pf-t{font-family:'MV Waheed','Faruma',sans-serif;font-weight:400}
.rb2.pf.dv .pf-top b{font-size:28px}.rb2.pf.dv .pf-g small{font-size:16px;letter-spacing:0;text-transform:none;font-weight:400;font-family:'Faruma',sans-serif}.rb2.pf.dv .pf-g span{font-size:18px;text-align:right}.rb2.pf.dv .pf-n .d{font-size:44px}.rb2.pf.dv .pf-bot{font-size:17px;letter-spacing:0}
.pf-pv{overflow:hidden;border:1px solid var(--line,#e3e3e3);border-radius:10px;margin:10px 0;background:#eee}.pf-pv>div{transform-origin:0 0}`;
document.head.appendChild(st);
const star=(c,x,y)=>`<svg class="pf-st" style="left:${x};top:${y}" viewBox="0 0 24 24"><path fill="${c}" d="M12 1.5l3 7 7.5.7-5.7 5 1.8 7.4L12 17.6l-6.6 4 1.8-7.4-5.7-5L9 8.5z"/></svg>`;
const ageTxt=(dob,dv)=>{if(!dob)return'';const [y,m,d]=String(dob).slice(0,10).split('-').map(Number),n=today().split('-').map(Number);let mo=(n[0]-y)*12+(n[1]-m)-(n[2]<d?1:0);if(!(mo>=0))return'';const Y=Math.floor(mo/12),M=mo%12;
return dv?[Y?Y+' އަހަރު':'',M||!Y?M+' މަސް':''].filter(Boolean).join(' '):[Y?Y+(Y===1?' year':' years'):'',M||!Y?M+(M===1?' month':' months'):''].filter(Boolean).join(' ')};
function cover(s){const dv=ui.pfl==='dv',T=L[dv?'dv':'en'],nm=(s.name||'').trim(),ndv=(s.name_dv||'').trim(),gd=(s.mother_name||s.father_name||'').trim(),gp=(s.mother_phone||s.father_phone||'').trim(),
ini=nm.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join(''),
fd=v=>{if(!v)return'–';if(!dv)return fdate(v);const [y,m,d]=String(v).slice(0,10).split('-').map(Number);return d+' '+MON[m-1]+' '+y},
cell=(k,v,ltr)=>`<div><small>${k}</small><span dir="${ltr?'ltr':'auto'}"${ltr&&dv?' style="text-align:right"':''}>${v==null||v===''?'–':esc(v)}</span></div>`;
return`<section class="rb2 pf${dv?' dv':''}"${dv?' dir="rtl"':''}><div class="pf-top"><b>${dv?SCH_DV:SCH}</b><svg viewBox="0 0 688 104" preserveAspectRatio="none"><path d="M0 22C140 -8 250 48 380 22S590 -10 688 18V104H0Z" fill="#1a1a1a"/><path d="M0 36C150 10 260 58 390 34S600 4 688 30V104H0Z" fill="#D6191F"/></svg></div>
<div class="pf-lg"><img src="${PCOVER}" alt=""></div><h1 class="pf-t">${TITLE_DV}</h1>${dv?'':'<p class="pf-te">PORTFOLIO</p>'}
<div class="pf-row"><svg class="pf-ln" viewBox="0 0 688 240" preserveAspectRatio="none" fill="none" stroke="#D6191F" stroke-linecap="round"><g><path d="M0 70C60 40 110 100 170 72S260 60 332 82" stroke-width="2.6" opacity="0.95"/><path d="M0 94C70 72 120 122 190 98S270 92 336 106" stroke-width="2.2" opacity="0.8"/><path d="M0 118C60 102 130 142 200 120S280 114 338 126" stroke-width="2.8" opacity="1"/><path d="M0 142C70 130 120 168 190 146S270 142 336 148" stroke-width="2.2" opacity="0.8"/><path d="M0 166C60 152 130 190 200 168S280 162 336 170" stroke-width="2.6" opacity="0.9"/><path d="M0 190C80 178 140 208 210 188S290 184 334 192" stroke-width="2.0" opacity="0.6"/></g><g transform="rotate(180 344 120)"><path d="M0 70C60 40 110 100 170 72S260 60 332 82" stroke-width="2.6" opacity="0.95"/><path d="M0 94C70 72 120 122 190 98S270 92 336 106" stroke-width="2.2" opacity="0.8"/><path d="M0 118C60 102 130 142 200 120S280 114 338 126" stroke-width="2.8" opacity="1"/><path d="M0 142C70 130 120 168 190 146S270 142 336 148" stroke-width="2.2" opacity="0.8"/><path d="M0 166C60 152 130 190 200 168S280 162 336 170" stroke-width="2.6" opacity="0.9"/><path d="M0 190C80 178 140 208 210 188S290 184 334 192" stroke-width="2.0" opacity="0.6"/></g></svg><div class="pf-phw">${s.photo?`<img src="${s.photo}" alt="">`:`<div class="pf-ini">${esc(ini)}</div>`}</div></div>
<div class="pf-n">${ndv?`<div class="d" dir="rtl" lang="dv">${esc(ndv)}</div>`:''}${dv&&ndv?'':`<div class="e" dir="auto">${esc(nm)}</div>`}</div>
<div class="pf-g">${cell(T.cls,s.class_name)}${cell(T.yr,ageTxt(s.dob,dv))}${cell(T.dob,s.dob?fd(s.dob):'')}${cell(T.idc,s.id_card,1)}${cell(T.gd,gd)}${cell(T.ph,gp,1)}</div>
<div class="pf-bot"><svg viewBox="0 0 688 104" preserveAspectRatio="none"><path d="M0 22C140 -8 250 48 380 22S590 -10 688 18V104H0Z" fill="#1a1a1a"/><path d="M0 36C150 10 260 58 390 34S600 4 688 30V104H0Z" fill="#D6191F"/></svg><span>${dv?SCH_DV:SCH}</span></div></section>`}
/* logo rasterised once so PDF/print show it whole */
let PCOVER='assets/logo.svg';
const coverP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1400" height="1319"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1400;c.height=1319;const x=c.getContext('2d');x.drawImage(i,0,0,1400,1319);PCOVER=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const low=v=>String(v||'').trim().toLowerCase();
const classes=()=>{const m=new Map();(S.classes||[]).forEach(c=>m.set(low(c.name),c.name.trim()));active().forEach(s=>{const n=(s.class_name||'').trim();if(n&&!m.has(low(n)))m.set(low(n),n)});return[...m.values()].sort((a,b)=>a.localeCompare(b))};
const pfClass=()=>active().filter(s=>!ui.pfc||low(s.class_name)===low(ui.pfc));
const pfFind=()=>{const q=low(ui.pfq);return pfClass().filter(s=>!q||low(s.name).includes(q)||low(s.name_dv).includes(q)||low(s.reg_no).includes(q)||low(s.class_name).includes(q))};
const BTN='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';
const row=s=>`<button class="li" style="${BTN}" data-a="pf-open" data-id="${s.id}">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs ell" style="display:block" dir="ltr">${esc([s.class_name,s.name_dv].filter(Boolean).join(' · ')||'No class')}</span></div>${ic('chev',18)}</button>`;
const list=()=>{const l=pfFind();return l.length?l.map(row).join(''):empty('users','No students')};
function vPortfolio(){const cl=classes(),n=pfClass().length;
return head('Portfolio · '+TITLE_DV,'Cover page for each child’s portfolio')+
`<div class="card"><div class="g2"><label class="f" style="margin:0"><span>Cover language</span><select data-i="pfl"><option value="en" ${ui.pfl==='en'?'selected':''}>English</option><option value="dv" ${ui.pfl==='dv'?'selected':''}>ދިވެހި (Dhivehi)</option></select></label></div></div>
<div class="srch">${ic('search',18)}<input data-i="pfq" type="search" placeholder="Search student" value="${esc(ui.pfq)}" aria-label="Search students"></div>
<div class="row nw mt2"><select data-i="pfc" class="fl" aria-label="Class"><option value="">All classes (${active().length})</option>${cl.map(x=>`<option value="${esc(x)}" ${low(ui.pfc)===low(x)?'selected':''}>${esc(x)}</option>`).join('')}</select><button class="btn p" data-a="pf-all" ${n?'':'disabled'}>${ic('download',16)} Covers (${n})</button></div>
<div class="card pad0 mt" id="pflist">${list()}</div>`}
const _page=page;
page=function(){return tab==='portfolio'?vPortfolio():_page()};
function sheet(s){return`<div class="row nw">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:56px;height:56px;border-radius:50%;object-fit:cover">`:av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm" dir="ltr">${esc([s.class_name,s.name_dv].filter(Boolean).join(' · '))}</div></div></div>
<div class="g2 mt"><label class="f" style="margin:0"><span>Cover language</span><select data-i="pfl"><option value="en" ${ui.pfl==='en'?'selected':''}>English</option><option value="dv" ${ui.pfl==='dv'?'selected':''}>ދިވެހި (Dhivehi)</option></select></label></div>
<div class="pf-pv" id="pfpv"><div></div></div>
<p class="xs mut">Photo, Dhivehi name, class, date of birth and guardian details come from the student profile.</p>
<div class="row mt2"><button class="btn p fl" data-a="pf-dl">${ic('download',16)} Download PDF</button><button class="btn fl" data-a="pf-print">${ic('file',16)} Print</button></div>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button>`}
function draw2(){const w=document.getElementById('pfpv'),s=ui.pfs&&stu(ui.pfs);if(!w||!s)return;const i=w.firstElementChild,k=Math.min(1,w.clientWidth/688);i.innerHTML=cover(s);i.style.width='688px';i.style.transform='scale('+k+')';w.style.height=Math.ceil(1013*k)+'px'}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='pf-')return;e.stopImmediatePropagation();
if(a==='pf-open'){ui.pfs=t.dataset.id;const s=stu(ui.pfs);if(!s)return;openSheet(sheet(s));return setTimeout(draw2,30)}
const s=ui.pfs&&stu(ui.pfs);
if(a==='pf-dl'&&s)return coverP.then(()=>RB2.makePdf([s],'Portfolio-Cover-'+RB2.fname(s.name)+'.pdf',cover));
if(a==='pf-print'&&s)return coverP.then(()=>RB2.printHtml(cover(s)));
if(a==='pf-all'){const l=pfClass();if(!l.length)return toast('No students',true);return coverP.then(()=>RB2.makePdf(l,'Portfolio-Covers-'+RB2.fname(ui.pfc||'All-classes')+'.pdf',cover))}},true);
document.addEventListener('input',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(i==='pfq'){ui.pfq=t.value;const l=document.getElementById('pflist');if(l)l.innerHTML=list()}
});
document.addEventListener('change',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(!i||i.slice(0,2)!=='pf')return;
if(i==='pfc'){ui.pfc=t.value;return redraw()}
if(i==='pfl'){ui.pfl=t.value==='dv'?'dv':'en';if(document.getElementById('pfpv'))return draw2();return redraw()}});
})();
