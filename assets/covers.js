/* Cover pages tab: choose a subject, then download a notebook cover (PDF) for one student or a whole class.
   Arabi + Dhivehi = Dhivehi cover, A5. English + Mathematics = English cover, A5. My Reading Log = A4. Loaded after portfolio.js. */
(function(){
const SCH='Shining Stars Pre-school',SCH_DV='ޝައިނިންގ ސްޓާރސް ޕްރީ-ސުކޫލް',TT='ކަވަރ ޕޭޖް';
const SUBJ={
 arabi:{en:'Arabi',dv:'ޢަރަބި',lang:'dv',size:'a5',c:'#12805c',d:'#0b5a40',t:'#e3f5ee',letters:['أ','ب','ت'],lf:"'Noto Naskh Arabic','Amiri','Geeza Pro','Traditional Arabic','Arial',serif",art:'moon'},
 dhivehi:{en:'Dhivehi',dv:'ދިވެހި',lang:'dv',size:'a5',c:'#D6191F',d:'#8f1013',t:'#fdecec',letters:['ހ','ށ','ނ'],lf:"'MV Waheed','Faruma',sans-serif",art:'pencil'},
 english:{en:'English',lang:'en',size:'a5',c:'#2a5db0',d:'#1b3f7e',t:'#e8effb',letters:['A','B','C'],lf:"'Public Sans',system-ui,sans-serif",art:'pencil'},
 maths:{en:'Mathematics',lang:'en',size:'a5',c:'#e8791a',d:'#a8530b',t:'#fdf0e2',letters:['1','2','3'],lf:"'Public Sans',system-ui,sans-serif",art:'ops'},
 reading:{en:'My Reading Log',lang:'en',size:'a4',c:'#7a3fb0',d:'#52277d',t:'#f1e8f9',art:'books'}};
const ORDER=['arabi','dhivehi','english','maths','reading'];
const SZ={a5:{mm:[148,210],px:560,name:'A5'},a4:{mm:[210,297],px:794,name:'A4'}};
const L={en:{n:'Name',c:'Class'},dv:{n:'ނަން',c:'ކުލާސް'}};
TABS.admin.splice(Math.max(0,TABS.admin.findIndex(t=>t[0]==='portfolio'))+1,0,['covers','Cover pages · '+TT,'book']);
TABS.teacher.splice(Math.max(0,TABS.teacher.findIndex(t=>t[0]==='portfolio'))+1,0,['covers','Cover pages · '+TT,'book']);
ui.cvs='arabi';ui.cvc='';ui.cvq='';ui.cvid=null;
const st=document.createElement('style');
st.textContent=`.cv{position:relative;box-sizing:border-box;background:#fff;color:#1a1a1a;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden;font-family:'Public Sans','Noto Sans Thaana',system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cv *{box-sizing:border-box}
.cv-top,.cv-bot{position:relative;width:100%;flex:none;color:#fff}
.cv-top{height:17u;padding-top:3.6u}.cv-bot{height:15u}
.cv-top svg,.cv-bot svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.cv-top svg{transform:scaleY(-1)}
.cv-top b{position:relative;display:block;font-size:3.4u;line-height:1.3;letter-spacing:.03em}
.cv-bot span{position:absolute;left:0;right:0;bottom:4.6u;font-size:2.7u;letter-spacing:.04em}
.cv-lg{flex:none;width:17u;height:16u;margin-top:1.2u}.cv-lg img{width:100%;height:100%;object-fit:contain;display:block}
.cv-ti{margin:.6u 4u 0;line-height:1.25;color:var(--c);font-weight:800;text-wrap:balance}
.cv-ti.dv{font:400 13u/1.35 'MV Waheed','Faruma',sans-serif;margin-top:.2u}.cv-ti.en{font-size:9.4u;letter-spacing:.01em;text-transform:uppercase}.cv-ti.sm{font-size:8u}
.cv-ln{width:22u;height:1u;border-radius:1u;background:var(--d);margin:1u auto 0;flex:none}
.cv-art{position:relative;flex:1 1 auto;min-height:20u;width:100%;display:flex;align-items:center;justify-content:center;gap:3.4u}
.cv-tl{width:17u;height:17u;border-radius:4u;background:var(--t);border:.9u solid var(--c);color:var(--c);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:10u;line-height:1;box-shadow:.5u .7u 0 var(--d)}
.cv-tl:nth-child(1){transform:rotate(-7deg)}.cv-tl:nth-child(3){transform:rotate(6deg)}
.cv-tl.d{font-size:13u;padding-top:.2u}
.cv-dc{position:absolute;display:block}
.cv-f{width:calc(100% - 16u);display:flex;flex-direction:column;gap:2.4u;margin-bottom:2u;flex:none}
.cv-f>div{text-align:start;background:#fff;border-radius:2.4u;border-inline-start:1.8u solid var(--c);padding:1.4u 3u 1.5u;box-shadow:0 .2u 1.4u rgba(0,0,0,.2)}
.cv-f small{display:block;font-size:2.3u;letter-spacing:.07em;text-transform:uppercase;font-weight:700;color:var(--d)}
.cv-f span{display:block;font-size:4.6u;line-height:1.3;font-weight:700;margin-top:.1u;overflow-wrap:anywhere}
.cv.dv .cv-f small{font:400 3.6u/1.3 'Faruma',sans-serif;letter-spacing:0;text-transform:none}
.cv.dv .cv-f span{font:400 6.4u/1.45 'MV Waheed','Faruma',sans-serif;text-align:right}
.cv.dv .cv-top b,.cv.dv .cv-bot span{font-family:'MV Waheed','Faruma',sans-serif;font-weight:400;letter-spacing:0}.cv.dv .cv-top b{font-size:5u;line-height:1.1}.cv.dv .cv-bot span{font-size:4u}
.cv-yr{font-size:2.6u;font-weight:700;letter-spacing:.14em;margin-top:.4u;color:var(--d)}
.cv-pv{overflow:hidden;border:1px solid var(--line,#e3e3e3);border-radius:10px;margin:10px 0;background:#eee}.cv-pv>div{transform-origin:0 0}`.replace(/(-?[\d.]*\d)u\b/g,'calc(var(--u)*$1)');
document.head.appendChild(st);
let LG='assets/logo.svg';
const lgP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1000" height="942"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1000;c.height=942;c.getContext('2d').drawImage(i,0,0,1000,942);LG=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const wave=c=>`<svg viewBox="0 0 688 104" preserveAspectRatio="none"><path d="M0 22C140 -8 250 48 380 22S590 -10 688 18V104H0Z" fill="#1a1a1a"/><path d="M0 36C150 10 260 58 390 34S600 4 688 30V104H0Z" fill="${c}"/></svg>`;
const star=(c,x,y,s)=>`<svg class="cv-dc" style="left:${x};top:${y};width:${s}u;height:${s}u" viewBox="0 0 24 24"><path fill="${c}" d="M12 1.5l3 7 7.5.7-5.7 5 1.8 7.4L12 17.6l-6.6 4 1.8-7.4-5.7-5L9 8.5z"/></svg>`;
const pencil=(c,d)=>`<svg class="cv-dc" style="right:7%;bottom:2%;width:26u;height:9u;transform:rotate(-14deg)" viewBox="0 0 130 44"><path d="M0 22L22 4H118V40H22Z" fill="#f7c948"/><path d="M22 4H34V40H22Z" fill="${d}"/><path d="M0 22L22 4V40Z" fill="#f1d8b4"/><path d="M0 22L8 15.5V28.5Z" fill="#333"/><path d="M118 4H126Q130 4 130 8V36Q130 40 126 40H118Z" fill="${c}"/><path d="M34 14H118M34 30H118" stroke="#e0aa22" stroke-width="2"/></svg>`;
const ops=(c)=>['+','−','×','÷'].map((o,i)=>`<span class="cv-dc" style="${['left:9%;top:6%','right:9%;top:6%','left:11%;bottom:5%','right:12%;bottom:5%'][i]};width:7u;height:7u;border-radius:50%;background:${c};color:#fff;font:800 5.4u/1.28 'Public Sans',sans-serif;text-align:center;display:block">${o}</span>`).join('');
const books=(c,d)=>`<svg viewBox="0 0 100 52" style="width:78u;height:41u;display:block"><path d="M50 14C38 6 20 6 8 10V44C20 40 38 40 50 48Z" fill="#fff" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"/><path d="M50 14C62 6 80 6 92 10V44C80 40 62 40 50 48Z" fill="#fff" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 17C24 15 36 16 45 20M14 24C24 22 36 23 45 27M14 31C24 29 36 30 45 34M55 20C64 16 76 15 86 17M55 27C64 23 76 22 86 24M55 34C64 30 76 29 86 31" stroke="${c}" stroke-width="1.2" fill="none" opacity=".45"/><path d="M5 44C20 39 38 40 50 49C62 40 80 39 95 44V48C80 44 62 45 50 52C38 45 20 44 5 48Z" fill="${d}"/><path d="M50 3l2 4.2 4.6.5-3.4 3.1 1 4.5L50 12.9l-4.2 2.4 1-4.5-3.4-3.1 4.6-.5z" fill="#f7c948"/></svg>`;
function art(k,S){const a=S.art;
 if(a==='books')return books(S.c,S.d)+star('#f7c948','12%','12%',7)+star(S.c,'84%','18%',6)+star('#f7c948','80%','70%',5)+star(S.c,'16%','72%',5);
 const tiles=S.letters.map(l=>`<div class="cv-tl${S.lang==='dv'?' d':''}" style="font-family:${S.lf}">${l}</div>`).join('');
 const x=a==='moon'?`<svg class="cv-dc" style="left:6%;top:4%;width:13u;height:13u" viewBox="0 0 24 24"><path d="M15.5 2.5A9.5 9.5 0 1 0 21.5 15 8 8 0 0 1 15.5 2.5Z" fill="#f7c948"/></svg>`+star('#f7c948','83%','8%',7):
  a==='ops'?ops(S.c):a==='pencil'?pencil(S.c,S.d)+star('#f7c948','8%','6%',7)+star(S.c,'86%','10%',5):'';
 return tiles+x}
function year(){const y=window.SSYEAR&&SSYEAR();return y?String(y):''}
const U=h=>h.replace(/style="([^"]*)"/g,(m,v)=>'style="'+v.replace(/(-?[\d.]*\d)u\b/g,'calc(var(--u)*$1)')+'"');
function cover(s,k){k=k||ui.cvs;const S=SUBJ[k],Z=SZ[S.size],dv=S.lang==='dv',T=L[S.lang],px=Z.px,h=Math.round(px*Z.mm[1]/Z.mm[0]),
 nm=dv?((s.name_dv||'').trim()||(s.name||'').trim()):(s.name||'').trim(),cl=(s.class_name||'').trim()||'–',
 title=dv?`<h1 class="cv-ti dv" lang="dv">${S.dv}</h1>`:`<h1 class="cv-ti en${S.en.length>12?' sm':''}">${esc(S.en)}</h1>`;
 return U(`<section class="cv${dv?' dv':''}"${dv?' dir="rtl"':''} data-sz="${S.size}" style="width:${px}px;height:${h}px;--u:${px/100}px;font-size:calc(var(--u)*3);--c:${S.c};--d:${S.d};--t:${S.t}">
<div class="cv-top"><b>${dv?SCH_DV:SCH}</b>${wave(S.c)}</div>
<div class="cv-lg"><img src="${LG}" alt=""></div>${title}<div class="cv-ln"></div>
<div class="cv-art">${art(k,S)}</div>
<div class="cv-f"><div><small>${T.n}</small><span dir="auto">${esc(nm||'–')}</span></div><div><small>${T.c}</small><span dir="auto">${esc(cl)}</span></div></div>
<div class="cv-bot">${wave(S.c)}<span>${dv?SCH_DV:SCH}${year()?' · '+year():''}</span></div></section>`)}
/* Dhivehi fonts (also loaded by the report book; checked first so they are not fetched twice) */
const FP={'Faruma':'f0 f1 f2 f3 g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10'.split(' '),'MV Waheed':'w0 w1 w2 w3 w4 w5 w6a w6b w7 w8 w9 w10 w11 w12 w13'.split(' ')};
async function fonts(){if(!window.FontFace||!document.fonts)return;
 for(const fam of Object.keys(FP)){let have=false;try{have=[...document.fonts].some(f=>f.family.replace(/["']/g,'')===fam&&f.status==='loaded')}catch(e){}
  if(have)continue;try{const bufs=await Promise.all(FP[fam].map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()})));
  const f=new FontFace(fam,await new Blob(bufs).arrayBuffer());await f.load();document.fonts.add(f)}catch(e){console.error('Dhivehi fonts',e)}}
 try{await document.fonts.ready}catch(e){}}
const lib=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load the PDF tools. Check your internet connection and try again.'));document.head.appendChild(s)});
async function libs(){if(!window.html2canvas)await lib('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');if(!window.jspdf)await lib('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}
let working=false;
async function makePdf(list,k,file){if(working)return;working=true;let host;
 try{toast('Preparing PDF…');await libs();await lgP;await fonts();const S=SUBJ[k],Z=SZ[S.size];
  host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:'+Z.px+'px';host.innerHTML=list.map(s=>cover(s,k)).join('');document.body.appendChild(host);
  await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));await new Promise(r=>setTimeout(r,60));
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:Z.mm,orientation:'portrait',compress:true}),secs=[...host.querySelectorAll('.cv')];
  for(let i=0;i<secs.length;i++){if(secs.length>1)toast('Preparing '+(i+1)+' of '+secs.length+'…');
   const c=await window.html2canvas(secs[i],{scale:Z.px<600?4:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
   if(i)pdf.addPage(Z.mm,'portrait');pdf.addImage(c.toDataURL('image/jpeg',0.93),'JPEG',0,0,Z.mm[0],Z.mm[1],undefined,'FAST')}
  pdf.save(file);toast('Downloaded '+file)}
 catch(e){console.error(e);toast(errText?errText(e):String(e&&e.message||e),true)}
 finally{if(host)host.remove();working=false}}
const low=v=>String(v||'').trim().toLowerCase();
const classes=()=>{const m=new Map();(S.classes||[]).forEach(c=>m.set(low(c.name),c.name.trim()));active().forEach(s=>{const n=(s.class_name||'').trim();if(n&&!m.has(low(n)))m.set(low(n),n)});return[...m.values()].sort((a,b)=>a.localeCompare(b))};
const inClass=()=>active().filter(s=>!ui.cvc||low(s.class_name)===low(ui.cvc)).sort((a,b)=>String(a.name).localeCompare(b.name));
const find=()=>{const q=low(ui.cvq);return inClass().filter(s=>!q||low(s.name).includes(q)||low(s.name_dv).includes(q)||low(s.reg_no).includes(q)||low(s.class_name).includes(q))};
const BTN='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';
const row=s=>`<button class="li" style="${BTN}" data-a="cv-open" data-id="${s.id}">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs ell" style="display:block" dir="ltr">${esc([s.class_name,s.name_dv].filter(Boolean).join(' · ')||'No class')}</span></div>${ic('chev',18)}</button>`;
const list=()=>{const l=find();return l.length?l.map(row).join(''):empty('users','No students')};
const fmt=k=>{const S=SUBJ[k];return SZ[S.size].name+' · '+(S.lang==='dv'?'Dhivehi cover':'English cover')};
const subjSel=()=>`<label class="f" style="margin:0"><span>Subject</span><select data-i="cvs">${ORDER.map(k=>{const S=SUBJ[k];return`<option value="${k}" ${ui.cvs===k?'selected':''}>${S.en}${S.dv?' ('+S.dv+')':''}</option>`}).join('')}</select></label>`;
function vCovers(){const cl=classes(),n=inClass().length;
 return head('Cover pages · '+TT,'Notebook covers with the student’s name and class')+
 `<div class="card">${subjSel()}<div class="mut sm mt2" id="cvfmt">${fmt(ui.cvs)}</div></div>
<div class="srch">${ic('search',18)}<input data-i="cvq" type="search" placeholder="Search student" value="${esc(ui.cvq)}" aria-label="Search students"></div>
<div class="row nw mt2"><select data-i="cvc" class="fl" aria-label="Class"><option value="">All classes (${active().length})</option>${cl.map(x=>`<option value="${esc(x)}" ${low(ui.cvc)===low(x)?'selected':''}>${esc(x)}</option>`).join('')}</select><button class="btn p" data-a="cv-all" ${n?'':'disabled'}>${ic('download',16)} ${ui.cvc?'Class':'All'} (${n})</button></div>
<div class="card pad0 mt" id="cvlist">${list()}</div>`}
const _page=page;
page=function(){return tab==='covers'?vCovers():_page()};
function sheet(s){return`<div class="row nw">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:56px;height:56px;border-radius:50%;object-fit:cover">`:av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm" dir="ltr">${esc([s.class_name,s.name_dv].filter(Boolean).join(' · '))}</div></div></div>
<div class="g2 mt">${subjSel()}</div><div class="mut sm mt2" id="cvfmt2">${fmt(ui.cvs)}</div>
<div class="cv-pv" id="cvpv"><div></div></div>
<p class="xs mut">Name (Dhivehi covers use the Dhivehi name when saved) and class come from the student profile.</p>
<div class="row mt2"><button class="btn p fl" data-a="cv-dl">${ic('download',16)} Download PDF</button></div>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button>`}
async function draw2(){const w=document.getElementById('cvpv'),s=ui.cvid&&stu(ui.cvid);if(!w||!s)return;await lgP;await fonts();if(!document.getElementById('cvpv'))return;
 const i=w.firstElementChild;i.innerHTML=cover(s);const c=i.firstElementChild,px=c.offsetWidth,hh=c.offsetHeight,k=Math.min(1,w.clientWidth/px);i.style.width=px+'px';i.style.transform='scale('+k+')';w.style.height=Math.ceil(hh*k)+'px'}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='cv-')return;e.stopImmediatePropagation();
 if(a==='cv-open'){ui.cvid=t.dataset.id;const s=stu(ui.cvid);if(!s)return;openSheet(sheet(s));return setTimeout(draw2,30)}
 const s=ui.cvid&&stu(ui.cvid);
 if(a==='cv-dl'&&s)return makePdf([s],ui.cvs,'Cover-'+SUBJ[ui.cvs].en.replace(/\s+/g,'-')+'-'+RB2.fname(s.name)+'.pdf');
 if(a==='cv-all'){const l=inClass();if(!l.length)return toast('No students',true);return makePdf(l,ui.cvs,'Covers-'+SUBJ[ui.cvs].en.replace(/\s+/g,'-')+'-'+RB2.fname(ui.cvc||'All-classes')+'.pdf')}},true);
document.addEventListener('input',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(i==='cvq'){ui.cvq=t.value;const l=document.getElementById('cvlist');if(l)l.innerHTML=list()}});
document.addEventListener('change',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(!i||i.slice(0,2)!=='cv')return;
 if(i==='cvc'){ui.cvc=t.value;return redraw()}
 if(i==='cvs'){ui.cvs=SUBJ[t.value]?t.value:'arabi';if(document.getElementById('cvpv'))return draw2().then(()=>{const f=document.getElementById('cvfmt2');if(f)f.textContent=fmt(ui.cvs)});return redraw()}});
})();
