/* Books tab: Class (Nursery / Baby Nursery) > Level (1 / 2) > Subject > open or download the PDF book. Loaded after covers.js.
   Book files live in the GitHub repo under /books and are served through jsDelivr (pinned to a commit so they never change by accident).
   To add a book: put the PDF (and a first-page .jpg) in /books/<class>/<level>/ and add one line to BOOKS below. */
(function(){
const CDN='https://cdn.jsdelivr.net/gh/ibrahimazim-svg/Shining-Stars@8c76f112d07d421a08532037437141d0f80a8e76/books/';
const RAW='https://raw.githubusercontent.com/ibrahimazim-svg/Shining-Stars/8c76f112d07d421a08532037437141d0f80a8e76/books/';
const CLS=[['nursery','Nursery'],['baby','Baby Nursery']];
const SUB=[['maths','Mathematics','Numbers'],['arabic','Arabic','ޢަރަބި'],['dhivehi','Dhivehi','ތާނަ'],['english','English','Alphabet']];
const LV=[1,2],levels=c=>c==='nursery'?[0]:LV;
const BOOKS={'baby|1|maths':{p:'baby-nursery/level-1/mathematics',t:'First Step · Numbers',n:24,mb:9.5},
 'baby|1|arabic':{p:'baby-nursery/level-1/arabic',t:'First Step · Arabic',n:33,mb:6.1},
 'baby|1|dhivehi':{p:'baby-nursery/level-1/dhivehi',t:'First Step · Dhivehi (Thaana)',n:27,mb:4.5},
 'baby|1|english':{p:'baby-nursery/level-1/english',t:'First Step · Alphabets',n:29,mb:6.6},
 'baby|2|maths':{p:'baby-nursery/level-2/mathematics',t:'First Step · Numbers',n:24,mb:7.6},
 'baby|2|arabic':{p:'baby-nursery/level-2/arabic',t:'First Step · Arabic',n:33,mb:4.1},
 'baby|2|dhivehi':{p:'baby-nursery/level-2/dhivehi',t:'First Step · Dhivehi (Thaana)',n:27,mb:3.4},
 'baby|2|english':{p:'baby-nursery/level-2/english',t:'First Step · Alphabets',n:29,mb:3.8},
 'nursery|0|maths':{p:'nursery/mathematics',t:'First Step · Numbers',n:66,mb:21.7},
 'nursery|0|arabic':{p:'nursery/arabic',t:'First Step · Arabic',n:64,mb:7.7},
 'nursery|0|dhivehi':{p:'nursery/dhivehi',t:'First Step · Dhivehi (Thaana)',n:52,mb:5.1},
 'nursery|0|english':{p:'nursery/english',t:'First Step · Alphabets',n:56,mb:6.5}};
const key=(c,l,s)=>c+'|'+l+'|'+s,get=(c,l,s)=>BOOKS[key(c,l,s)];
const cname=c=>(CLS.find(x=>x[0]===c)||[])[1]||'',sname=s=>{const x=SUB.find(y=>y[0]===s)||[];return x[1]+' ('+x[2]+')'};
const count=(c,l)=>SUB.filter(s=>get(c,l,s[0])).length;
TABS.admin.splice(Math.max(0,TABS.admin.findIndex(t=>t[0]==='covers'))+1,0,['library','Books · ފޮތްތައް','book']);
TABS.teacher.splice(Math.max(0,TABS.teacher.findIndex(t=>t[0]==='covers'))+1,0,['library','Books · ފޮތްތައް','book']);
ui.bkc=null;ui.bkl=null;
const st=document.createElement('style');
st.textContent=`.bk-bc{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 12px;font-size:13px}
.bk-bc button{border:0;background:var(--card,#fff);border:1px solid var(--line,#e3e3e3);border-radius:999px;padding:6px 12px;font:inherit;font-weight:600;color:inherit;cursor:pointer}
.bk-bc span{color:var(--mut,#777)}
.bk-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.bk-o{display:flex;flex-direction:column;gap:6px;align-items:flex-start;text-align:start;width:100%;border:1px solid var(--line,#e3e3e3);background:var(--card,#fff);border-radius:16px;padding:18px 16px;font:inherit;color:inherit;cursor:pointer;min-height:112px;box-shadow:0 1px 3px rgba(0,0,0,.06)}
.bk-o b{font-size:18px}.bk-o small{color:var(--mut,#777);font-size:13px}
.bk-o .ico{width:40px;height:40px;border-radius:12px;background:#fdecec;color:#D6191F;display:flex;align-items:center;justify-content:center}
.bk-s{display:flex;align-items:center;gap:14px;width:100%;border:0;border-bottom:1px solid var(--line,#e3e3e3);background:none;padding:12px 14px;font:inherit;color:inherit;text-align:start;cursor:pointer}
.bk-s:last-child{border-bottom:0}.bk-s[disabled]{cursor:default;opacity:.55}
.bk-th{flex:none;width:48px;height:64px;border-radius:8px;border:1px solid var(--line,#e3e3e3);background:#f6f6f6 center/cover no-repeat;display:flex;align-items:center;justify-content:center;color:#999;overflow:hidden}
.bk-th img{width:100%;height:100%;object-fit:cover;display:block}
.bk-s .fl b{display:block;font-size:16px}.bk-s .fl span{font-size:13px;color:var(--mut,#777)}
.bk-sh{display:flex;gap:16px;align-items:flex-start}.bk-sh .bk-cv{flex:none;width:120px;border-radius:10px;border:1px solid var(--line,#e3e3e3);overflow:hidden;background:#f6f6f6;aspect-ratio:1/1.414}.bk-sh .bk-cv img{width:100%;height:100%;object-fit:cover;display:block}
.bk-sh h2{font-size:19px;margin:0 0 6px;line-height:1.35}.bk-sh h2.dv{font-family:'Faruma','Noto Sans Thaana',sans-serif;font-weight:400;font-size:24px}`;
document.head.appendChild(st);
const crumb=()=>{const p=[`<button data-a="bk-go" data-c="" data-l="">Books</button>`];
 if(ui.bkc){p.push('<span>›</span>',`<button data-a="bk-go" data-c="${ui.bkc}" data-l="">${esc(cname(ui.bkc))}</button>`);
  if(ui.bkl)p.push('<span>›</span>',`<button data-a="bk-go" data-c="${ui.bkc}" data-l="${ui.bkl}">Level ${ui.bkl}</button>`)}
 return`<div class="bk-bc">${p.join('')}</div>`};
const thumb=b=>b?`<img alt="" loading="lazy" src="${CDN+b.p}.jpg" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${RAW+b.p}.jpg'}else this.remove()">`:ic('book',22);
function vLibrary(){let h=head('Books · ފޮތްތައް','Course books for each class');
 if(!ui.bkc)return h+`<div class="bk-g">${CLS.map(([k,n])=>{const t=levels(k).reduce((a,l)=>a+count(k,l),0);return`<button class="bk-o" data-a="bk-go" data-c="${k}" data-l=""><span class="ico">${ic('users',22)}</span><b>${n}</b><small>${t?t+' book'+(t===1?'':'s'):'No books yet'}</small></button>`}).join('')}</div>`;
 if(ui.bkl==null)return h+crumb()+`<div class="bk-g">${LV.map(l=>{const t=count(ui.bkc,l);return`<button class="bk-o" data-a="bk-go" data-c="${ui.bkc}" data-l="${l}"><span class="ico">${ic('book',22)}</span><b>Level ${l}</b><small>${t?t+' book'+(t===1?'':'s'):'No books yet'}</small></button>`}).join('')}</div>`;
 return h+crumb()+`<div class="card pad0">${SUB.map(([k,n,x])=>{const b=get(ui.bkc,ui.bkl,k);
  return`<button class="bk-s" data-a="bk-open" data-s="${k}" ${b?'':'disabled'}><span class="bk-th">${thumb(b)}</span><div class="fl"><b>${n} <span dir="auto" lang="${/[ހ-޿]/.test(x)?'dv':'en'}" style="${/[ހ-޿]/.test(x)?"font-family:'Faruma',sans-serif;font-size:19px":''}">(${x})</span></b><span>${b?b.n+' pages · '+b.mb+' MB':'Not added yet'}</span></div>${b?ic('chev',18):''}</button>`}).join('')}</div>`}
const _page=page;
page=function(){return tab==='library'?vLibrary():_page()};
function sheet(s){const b=get(ui.bkc,ui.bkl,s);
 return`<div class="bk-sh"><div class="bk-cv">${thumb(b)}</div><div class="fl"><div class="mut sm">${esc(cname(ui.bkc))}${ui.bkl?' · Level '+ui.bkl:''}</div><h2 class="${b.dv?'dv':''}" dir="auto" ${b.dv?'lang="dv"':''}>${esc(b.t)}</h2><div class="mut sm">${esc(sname(s))}</div><div class="mut sm mt2">${b.n} pages · PDF · ${b.mb} MB</div></div></div>
<div class="row mt"><button class="btn p fl" data-a="bk-view" data-s="${s}">${ic('file',16)} Open</button><button class="btn fl" data-a="bk-dl" data-s="${s}">${ic('download',16)} Download</button></div>
<p class="xs mut mt2">Download saves the book to this device. The files are large, so use Wi-Fi if you can.</p>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button>`}
let busy=false;
async function download(s){const b=get(ui.bkc,ui.bkl,s);if(!b||busy)return;busy=true;const name='Shining-Stars-'+cname(ui.bkc).replace(/\s+/g,'-')+(ui.bkl?'-Level-'+ui.bkl:'')+'-'+sname(s).split(' ')[0]+'.pdf';
 try{toast('Downloading…');const r=await fetch(CDN+b.p+'.pdf');if(!r.ok)throw new Error('http');const u=URL.createObjectURL(await r.blob()),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);toast('Downloaded '+name)}
 catch(e){console.error(e);toast('Could not download here, opening the book instead.',true);window.open(CDN+b.p+'.pdf','_blank','noopener')}
 finally{busy=false}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='bk-')return;e.stopImmediatePropagation();
 if(a==='bk-go'){ui.bkc=t.dataset.c||null;ui.bkl=ui.bkc==='nursery'?0:(t.dataset.l?+t.dataset.l:null);return redraw()}
 const s=t.dataset.s,b=get(ui.bkc,ui.bkl,s);if(!b)return;
 if(a==='bk-open')return openSheet(sheet(s));
 if(a==='bk-view')return void window.open(CDN+b.p+'.pdf','_blank','noopener');
 if(a==='bk-dl')return download(s)},true);
})();
