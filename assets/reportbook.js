/* Report book v2: 2-page report (cover + progress), class teacher fields, signature, header/footer, PDF download (single and all). Loaded after books.js. */
(function(){
const SCHOOL='Shining Stars Pre-school',TEACHER='Aminath Wasma',TEACHER_DV='އާމިނަތު ވަސްމާ',SIG='assets/sig.png';
const st=document.createElement('style');
st.textContent=`.rb2{box-sizing:border-box;width:182mm;height:268mm;margin:0 auto;background:#fff;color:#1a1a1a;font:12px/1.45 'Public Sans','Noto Sans Thaana',system-ui,sans-serif;display:flex;flex-direction:column;position:relative;overflow:hidden;border:2px solid #D6191F;border-radius:10px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.rb2 *{box-sizing:border-box}
.rb2-h{display:flex;align-items:center;gap:12px;padding:12px 18px;background:#D6191F;color:#fff}
.rb2-h img{width:42px;height:42px;border-radius:10px;background:#fff;object-fit:cover}
.rb2-h b{font-size:17px;display:block;line-height:1.2}.rb2-h span{font-size:11.5px}
.rb2-h .r{margin-inline-start:auto;text-align:end;font-size:11.5px}
.rb2-b{flex:1;min-height:0;padding:14px 20px;display:flex;flex-direction:column;gap:9px}
.rb2-f{display:flex;justify-content:space-between;gap:10px;padding:8px 18px;border-top:2px solid #D6191F;font-size:10.5px;color:#555}
.rb2-cov{align-items:center;text-align:center;justify-content:flex-start;gap:0;padding-top:16px}
.rb2-cov .lg{width:170px;max-width:50%;height:auto;border:0;border-radius:0;background:none;object-fit:contain}
.rb2-cov h1{margin:8px 0 0;font-size:25px;letter-spacing:.06em;color:#D6191F}
.rb2-cov .tm{font-size:14px;font-weight:600;margin:4px 0 0}.rb2-cov .dt{margin:0;color:#666;font-size:12px}
.rb2-cov .phw{margin:22px 0 0;width:178px;height:178px;border-radius:50%;padding:4px;background:#fff;border:3px solid #D6191F;box-shadow:0 0 0 5px #fdecec;overflow:hidden}
.rb2-cov .ph{width:100%;height:100%;border-radius:50%;object-fit:cover;background:#fff;display:block}
.rb2-cov .ini{width:100%;height:100%;border-radius:50%;background:#fdecec;color:#D6191F;font:700 58px/162px 'Public Sans',system-ui,sans-serif;text-align:center}
.rb2-cov .nmdv{margin:14px 0 0;font:400 34px/1.5 'MV Waheed','Faruma',sans-serif;max-width:100%;overflow-wrap:anywhere}.rb2-cov .nmdv+.nm{margin-top:0;font-size:19px;font-weight:600}
.rb2-cov .nm{margin:14px 0 0;font-size:26px;font-weight:700;line-height:1.25;max-width:100%;overflow-wrap:anywhere}
.rb2-cov .rb2-dl{margin:26px 0 0;grid-template-columns:42% 1fr;font-size:14px;border-color:#f0c9c9}.rb2-cov .rb2-dl b,.rb2-cov .rb2-dl span{padding:11px 14px}
.rb2-cov .rb2-dl b{background:#fdf0f0;color:#8a1216}
.rb2-cov .rb2-dl b:nth-last-child(2),.rb2-cov .rb2-dl span:last-child{border-bottom:0}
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
.rb2.dv{direction:rtl;font:15px/1.65 'Faruma','Noto Sans Thaana',sans-serif;font-synthesis:none;word-spacing:.35em}
.rb2.dv .rb2-h b,.rb2.dv h1,.rb2.dv .nm,.rb2.dv .tm,.rb2.dv .rb2-stats b+span{font-family:'MV Waheed','Faruma',sans-serif;font-weight:400;letter-spacing:0;text-transform:none}
.rb2.dv h3{font-family:'Faruma','Noto Sans Thaana',sans-serif;font-weight:400;letter-spacing:0;text-transform:none;font-size:19px}.rb2.dv .rb2-h b{font-size:23px}.rb2.dv .rb2-h span,.rb2.dv .rb2-h .r{font-size:14.5px}
.rb2.dv .rb2-cov h1{font-size:38px}.rb2.dv .rb2-cov .tm{font-size:22px}.rb2.dv .rb2-cov .dt{font-size:16px}.rb2.dv .rb2-cov .nm{font-size:40px;font-weight:400}.rb2.dv .rb2-cov .rb2-dl{font-size:17px}.rb2.dv .rb2-cov .rb2-dl b{font-weight:400}.rb2.dv .rb2-cov .rb2-dl span{text-align:right}
.rb2-pv{overflow:hidden;border:1px solid #e3e3e3;border-radius:10px;margin:8px 0 14px;background:#f6f6f6}.rb2-pv>div{transform-origin:0 0}
.rb2.dv .rb2-box{font-size:16.5px;line-height:1.75}.rb2.dv .rb2-sk{font-size:14px}.rb2.dv .rb2-stats span{font-size:14px}.rb2.dv .rb2-stats b{font-size:20px}.rb2.dv .rb2-f{font-size:13.5px}.rb2.dv .rb2-sg>div{font-size:15px}
.rb2.dv .rb2-sg b,.rb2.dv .rb2-stats b{font-weight:400}
.rb2.dv.p2,.rb2.dv.p2 *{letter-spacing:.07em!important}
@page{size:A4;margin:14mm}
#rbx{position:fixed;left:-10000px;top:0;width:182mm}
@media print{.rb2{break-after:page;page-break-after:always;border-radius:0}.rb2:last-child{break-after:auto;page-break-after:auto}}`;
document.head.appendChild(st);

const MON=['ޖެނުއަރީ','ފެބްރުއަރީ','މާރިޗު','އޭޕްރިލް','މެއި','ޖޫން','ޖުލައި','އޯގަސްޓް','ސެޕްޓެމްބަރު','އޮކްޓޯބަރު','ނޮވެމްބަރު','ޑިސެމްބަރު'];
const dvDate=v=>{if(!v)return'–';const [y,m,d]=String(v).slice(0,10).split('-').map(Number);return d+' '+MON[m-1]+' '+y};
const semEn=t=>String(t||'').replace(/^Term\b/i,'Semester');
const dvTerm=t=>{const m=/^Term\s*(\d+)\s*(\d{4})?/i.exec(t||'');return m?'ސެމިސްޓަރ '+m[1]+(m[2]?' '+m[2]:''):t};
const DV={sch:'ޝައިނިންގ ސްޓާރސް ޕްރީ-ސުކޫލް',sub:'ރިޕޯޓް ފޮތް',att:'ހާޒިރީ',pr:'ހާޒިރު',la:'ލަސްވި',ab:'ނުހާޒިރު',days:'ސްކޫލް ދުވަސް',lp:'ދަސްކުރުމުގެ ކުރިއެރުން',sk:'ހުނަރު',none:'ޗެކްލިސްޓް ނެތް',more:'އިތުރު',imp:'އިތުރަށް މަސައްކަތް ކޮށްލަންވީ ބައިތަށް',won:'ދަރިވަރުގެ ކާމިޔާބީ',cm:'ކުލާސް ޓީޗަރުގެ ކޮމެންޓް',ap:'ތާއީދުކުރީ',ct:'ކުލާސް ޓީޗަރު',pg:'ސަފްޙާ',rep:'ރިޕޯޓް ފޮތް',cls:'ކުލާސް',dob:'އުފަން ތާރީޚް',idc:'އައިޑީ ކާޑު ނަންބަރު',gd:'ބެލެނިވެރިޔާގެ ނަން',ph:'ފޯނު ނަންބަރު'};
const isDv=d=>(d.snap||{}).lang==='dv';
/* Dhivehi fonts (Faruma, MV Waheed) are stored as small pieces and joined in the browser */
const FP={'Faruma':'f0 f1 f2 f3 g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10'.split(' '),'MV Waheed':'w0 w1 w2 w3 w4 w5 w6a w6b w7 w8 w9 w10 w11 w12 w13'.split(' ')};
let fontsP=null;
function loadFonts(){if(fontsP)return fontsP;
fontsP=Promise.all(Object.keys(FP).map(async fam=>{if(!window.FontFace||!document.fonts)return;
const bufs=await Promise.all(FP[fam].map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()})));
const f=new FontFace(fam,await new Blob(bufs).arrayBuffer());await f.load();document.fonts.add(f)})).catch(e=>{console.error('Dhivehi fonts',e);fontsP=null});
return fontsP}
loadFonts();
/* cover logo: rasterised once (sharp PNG) so every browser's PDF tool shows it whole */
let COVER='assets/logo.svg';
const coverP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1400" height="1319"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1400;c.height=1319;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1400,1319);x.drawImage(i,0,0,1400,1319);COVER=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const sigOn=d=>{const s=d.snap||{};return s.sig===undefined?!d.id:!!s.sig};
const clsLabel=d=>{try{if(typeof S==='undefined')return'';const st=stu(d.sid)||{},n=String(st.class_name||'').trim().toLowerCase(),c=S.classes.find(c=>String(c.name||'').trim().toLowerCase()===n);return c&&c.teachers_label?String(c.teachers_label).replace(/ & /g,' and '):''}catch(e){return''}};
const tnameOf=d=>((d.snap||{}).teacher||clsLabel(d)||'');
const fromRow=r=>({sid:r.student_id,id:r.id,term:r.term,from:r.from_date,to:r.to_date,snap:r.snapshot||{},effort:r.effort,comment:r.comment||'',next_steps:r.next_steps||''});

function pages(d){return parts(d).join('')}
function parts(d){
const sn=d.snap||{},s=Object.assign({},sn,stu(d.sid)||{}),a=sn.att||{},its=sn.items||[],done=its.filter(i=>i.done).length;
const to=d.to<today()?d.to:today(),days=CAL.count(d.from,to),pct=a.marked?Math.round(((a.present||0)+(a.late||0))/a.marked*100):null;
const ndv=((sn.ndv!==undefined?sn.ndv:s.name_dv)||'').trim(),dv=isDv(d),X=dv?DV:null,fd=dv?dvDate:fdate,tm=dv?dvTerm(d.term):semEn(d.term),cl=dv?' dv':'',dr=dv?' dir="rtl"':'';
const head=p=>`<div class="rb2-h"><img src="${LOGO}" alt=""><div><b>${dv?X.sch:SCHOOL}</b><span>${dv?X.sub:'Student Report Book'}</span></div><div class="r">${esc(tm)}<br>${esc(fd(d.from))} – ${esc(fd(d.to))}</div></div>`;
const foot=p=>`<div class="rb2-f"><span>${dv?X.sch+' · '+X.rep:SCHOOL+' · Report Book'}</span><span dir="auto">${esc((dv&&ndv)||s.name||'')}</span><span>${dv?X.pg+' '+p+' / 2':'Page '+p+' of 2'}</span></div>`;
const row=(k,v)=>`<b>${k}</b><span dir="auto">${v==null||v===''?'–':esc(v)}</span>`;
const place=[s.address,s.island].filter(Boolean).join(', ');
const gd=(s.mother_name||s.father_name||'').trim(),gph=(s.mother_phone||s.father_phone||'').trim(),nmE=(s.name||'').trim(),ini=nmE.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const crow=(k,v,ltr)=>`<b>${k}</b><span dir="${ltr?'ltr':'auto'}">${v==null||v===''?'–':esc(v)}</span>`;
const p1=`<section class="rb2${cl}"${dr}>${head()}<div class="rb2-b rb2-cov"><img class="lg" src="${COVER}" alt=""><h1>${dv?X.sub:'STUDENT REPORT BOOK'}</h1><p class="tm">${esc(tm)}</p><p class="dt">${esc(fd(d.from))} – ${esc(fd(d.to))}</p><div class="phw">${s.photo?`<img class="ph" src="${s.photo}" alt="">`:`<div class="ini">${esc(ini)}</div>`}</div>
${!dv&&ndv?`<p class="nmdv" dir="rtl" lang="dv">${esc(ndv)}</p>`:''}<p class="nm" dir="auto">${esc((dv&&ndv)||s.name||'')}</p>
<div class="rb2-dl">${crow(dv?X.cls:'Class',s.class_name)}${crow(dv?X.dob:'Date of birth',s.dob?fd(s.dob):'')}${crow(dv?X.idc:'ID card number',s.id_card,1)}${crow(dv?X.gd:'Guardian name',gd)}${crow(dv?X.ph:'Phone number',gph,1)}</div></div>${foot(1)}</section>`;
const box=(t,v)=>`<div class="rb2-g"><h3>${t}</h3><div class="rb2-box" dir="auto">${esc(v||'')}</div></div>`;
const shown=its.slice(0,20);
const p2=`<section class="rb2${cl}${dv?' p2':''}"${dr}>${head()}<div class="rb2-b">${box(dv?X.imp:'Need to improve',d.next_steps)}${box(dv?X.won:'Student improvements',sn.improve)}${box(dv?X.cm:'Class teacher comment',d.comment)}
<div class="rb2-sg"><div><div class="rb2-sl" style="border:0"></div>${dv?X.ct:'Class teacher'}: <b dir="auto">${esc(tnameOf(d))||'–'}</b></div><div><div class="rb2-sl">${sigOn(d)?`<img src="${SIG}" alt="">`:''}</div>${dv?X.ap:'Approved by'}: <b dir="auto">${esc(dv?TEACHER_DV:TEACHER)}</b></div></div></div>${foot(2)}</section>`;
return [p1,p2]}

async function printHtml(h){await loadFonts();await coverP;const o=document.getElementById('pb');if(o)o.remove();const x=document.createElement('div');x.id='pb';x.innerHTML=h;document.body.appendChild(x);
Promise.all([...x.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0)).then(()=>setTimeout(()=>window.print(),80))}

const lib1=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('Could not load the PDF tools. Check your internet connection and try again.'))};document.head.appendChild(s)});
const lib=async src=>{const l=[].concat(src);let e;for(const u of l){try{return await lib1(u)}catch(x){e=x}}throw e};
async function libs(){if(!window.html2canvas)await lib(['https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js','https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js']);if(!window.jspdf)await lib(['https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js'])}
const fname=s=>String(s||'').replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,'-').slice(0,60)||'report';
let working=false;
async function makePdf(list,file,render){if(working)return;working=true;let host;const per=render?1:2;render=render||pages;
try{toast('Preparing PDF…');await coverP;
host=document.createElement('div');host.id='rbx';host.innerHTML=list.map(render).join('');document.body.appendChild(host);
await loadFonts();if(document.fonts&&document.fonts.ready)await document.fonts.ready;
await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));
const secs=[...host.querySelectorAll('.rb2')],step=(i)=>{if(secs.length>per&&i%per===0)toast('Preparing '+(i/per+1)+' of '+secs.length/per+'…')};
let done=false;
try{await libs();const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true});
for(let i=0;i<secs.length;i++){step(i);const c=await window.html2canvas(secs[i],{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',14,14,182,268,undefined,'FAST')}
pdf.save(file);done=true}
catch(e1){console.error('PDF tools',e1);await lib('assets/pdfnative.js');await window.PDFN.make(secs,file,step);done=true}
if(done)toast('Downloaded '+file)}
catch(e){console.error(e);if(host)host.remove();host=null;toast('PDF download is not available right now. Opening the print view: choose Save as PDF.',true);try{printHtml(list.map(render).join(''))}catch(x){console.error(x)}}
finally{if(host)host.remove();working=false}}

const attOf=(sid,from,to)=>all(()=>sb.from('attendance').select('*').eq('student_id',sid).gte('day',from).lte('day',to).order('day'));
const snapOf=(s,att)=>{const c=k=>att.filter(a=>a.status===k).length;return{att:{present:c('present'),absent:c('absent'),late:c('late'),marked:att.length},items:S.items.filter(i=>i.active).map(i=>({title:i.title,done:S.marks.some(m=>m.student_id===s.id&&m.item_id===i.id&&m.done)}))}};

function keep(){const d=ui.rbd,f=document.querySelector('#ov form[data-s=rb-save]');if(!d||!f)return;const v=fm(f);
d.next_steps=v.next_steps||'';d.comment=v.comment||'';d.snap=Object.assign({},d.snap,{ndv:(v.name_dv||'').trim(),improve:v.improve||'',teacher:(v.tname||'').trim()||clsLabel(d)||'',sig:v.sig?1:0,lang:v.lang==='dv'?'dv':'en'})}
function sheetHtml(d){const s=stu(d.sid)||{},a=(d.snap||{}).att||{present:0,late:0,absent:0},its=(d.snap||{}).items||[],done=its.filter(i=>i.done).length,sn=d.snap||{},dvOn=isDv(d);
return`<div class="row nw">${av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm">${esc(semEn(d.term))} · ${esc(fdate(d.from))} – ${esc(fdate(d.to))}</div><div class="mt2">${d.id?badge('Saved','ok'):badge('Not saved yet','warn')}</div></div></div>
<details class="mt" id="rb2pvd"${ui.rbpv?' open':''} style="margin-bottom:6px"><summary class="btn g blk" style="min-height:42px;cursor:pointer;list-style:none;text-align:center">Preview cover page</summary><div class="rb2-pv" id="rb2pv"><div></div></div></details>
<form data-s="rb-save" class="mt" novalidate>
<label class="f"><span>Student name in Dhivehi · ދަރިވަރުގެ ނަން</span><input name="name_dv" dir="rtl" lang="dv" maxlength="120" style="font-family:'Faruma',sans-serif;font-size:19px" value="${esc((sn.ndv!==undefined?sn.ndv:s.name_dv)||'')}"></label>
<label class="f"><span>Report book language</span><select name="lang" data-i="rblang"><option value="en" ${dvOn?'':'selected'}>English</option><option value="dv" ${dvOn?'selected':''}>ދިވެހި (Dhivehi)</option></select></label>
<label class="f"><span>Need to improve${dvOn?' · '+DV.imp:''}</span><textarea name="next_steps" dir="auto" ${dvOn?'style="font-family:\'Faruma\',sans-serif;font-size:17px"':''} maxlength="450" rows="3">${esc(d.next_steps||'')}</textarea></label>
<label class="f"><span>Student improvements${dvOn?' · '+DV.won:''}</span><textarea name="improve" dir="auto" ${dvOn?'style="font-family:\'Faruma\',sans-serif;font-size:17px"':''} maxlength="450" rows="3">${esc(sn.improve||'')}</textarea></label>
<label class="f"><span>Class teacher comment${dvOn?' · '+DV.cm:''}</span><textarea name="comment" dir="auto" ${dvOn?'style="font-family:\'Faruma\',sans-serif;font-size:17px"':''} maxlength="600" rows="4">${esc(d.comment||'')}</textarea></label>
<label class="f"><span>Class teacher</span><input name="tname" dir="auto" maxlength="80" value="${esc(tnameOf(d))}"></label>
<label class="row nw" style="gap:10px;margin-bottom:14px"><input type="checkbox" name="sig" value="1" ${sigOn(d)?'checked':''} style="width:auto;min-height:0"><span>Add signature for Approved by (${TEACHER})</span></label>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="rb2-dl">${ic('download',16)} Download PDF</button></div>
<div class="row mt2"><button type="button" class="btn fl" data-a="rb2-print">${ic('file',16)} Print</button>${isAdmin()&&d.id?`<button type="button" class="btn d fl" data-a="rb-del">Delete</button>`:''}</div>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button></form>`}

function pvDraw(){const w=document.getElementById('rb2pv'),d=ui.rbd;if(!w||!d)return;const f=document.querySelector('#ov form[data-s=rb-save]');if(f)keep();
const i=w.firstElementChild,k=Math.min(1,w.clientWidth/688);i.innerHTML=parts(d)[0];i.style.width='688px';i.style.transform='scale('+k+')';w.style.height=Math.ceil(1013*k)+'px'}
document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='rb2pvd'){ui.rbpv=e.target.open;if(e.target.open)setTimeout(pvDraw,0)}},true);
document.addEventListener('input',e=>{if(ui.rbpv&&e.target.closest&&e.target.closest('#ov form[data-s=rb-save]')){clearTimeout(pvDraw.t);pvDraw.t=setTimeout(pvDraw,150)}},true);
const _os=openSheet;
openSheet=function(h){let ok=typeof h==='string'&&h.indexOf('data-s="rb-save"')>=0&&ui.rbd;if(ok)h=sheetHtml(ui.rbd);const r=_os(h);if(ok&&ui.rbpv)setTimeout(pvDraw,0);return r};
const _page=page;
page=function(){let h=_page();if(tab==='reports')h=h.replace('<span>Term</span>','<span>Semester</span>').replace(/(<option [^>]*>)Term /g,'$1Semester ');return tab!=='reports'?h:h.replace(/<button class="btn" data-a="rb-printall"[^>]*>[\s\S]*?<\/button>/,m=>{const n=Number((m.match(/\((\d+)\)/)||[])[1]||0);return`<button class="btn p" data-a="rb2-dlall" ${n?'':'disabled'}>${ic('download',16)} Download all (${n})</button>`})};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='rb2')return;e.stopImmediatePropagation();
if(a==='rb2-dl'){keep();const d=ui.rbd,s=stu(d.sid)||{};return makePdf([d],'Report-Book-'+fname(s.name)+'-'+fname(d.term)+'.pdf')}
if(a==='rb2-print'){keep();return printHtml(pages(ui.rbd))}
if(a==='rb2-refresh')return guard(async()=>{keep();const d=ui.rbd;d.snap=Object.assign({},d.snap,snapOf(stu(d.sid),await attOf(d.sid,d.from,d.to)));closeSheet();_os(sheetHtml(d));toast('Data refreshed. Press Save to keep it.')});
if(a==='rb2-dlall')return guard(async()=>{const T=ui.rb,ss=active().filter(s=>!ui.rbc||s.class_name===ui.rbc),l=[];
ss.forEach(s=>{const r=S.reports.find(x=>x.student_id===s.id&&x.term===T.term);if(r)l.push(fromRow(r))});
if(!l.length)return toast('No saved report books for this term',true);
for(const d of l)if(!d.snap.att)d.snap=Object.assign({},d.snap,snapOf(stu(d.sid),await attOf(d.sid,d.from,d.to)));
await makePdf(l,'Report-Books-'+fname(ui.rbc||'All-classes')+'-'+fname(T.term)+'.pdf')})},true);

document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.i!=='rblang'||!ui.rbd)return;e.stopImmediatePropagation();const d=ui.rbd,old=tnameOf(d);keep();const dv=d.snap.lang==='dv';
if(old===TEACHER||old===TEACHER_DV)d.snap.teacher=dv?TEACHER_DV:TEACHER;closeSheet();_os(sheetHtml(d))},true);
window.RB2={pages,fromRow,makePdf,printHtml,fname};
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.s!=='rb-save')return;e.preventDefault();e.stopImmediatePropagation();
guard(async()=>{keep();const r=ui.rbd,sn=Object.assign({},r.snap);
await must(sb.from('report_books').upsert({student_id:r.sid,term:r.term,from_date:r.from,to_date:r.to,effort:nul(r.effort),comment:nul(r.comment),next_steps:nul(r.next_steps),snapshot:sn},{onConflict:'student_id,term'}));
await reload('reports');S.audit=null;const n=S.reports.find(x=>x.student_id===r.sid&&x.term===r.term);r.id=n&&n.id;r.snap=sn;redraw();closeSheet();_os(sheetHtml(r));toast('Report book saved')})},true);
})();
