/* Certificate of Participation: shared template and PDF maker (A4 landscape), used by the staff portal and the parent portal.
   window.ECERT.html(c)  c = {name,name_dv,event,date,teacher}
   window.ECERT.makePdf(list,file)  one page per certificate, signed with assets/sig.png */
(function(){
if(window.ECERT)return;
const SCH='Shining Stars Pre-school',SCH_DV='ޝައިނިންގ ސްޓާރސް ޕްރީ-ސުކޫލް',SIG='assets/sig.png';
const PX=1123,PH=794;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=document.createElement('style');
st.textContent=`.ec{position:relative;box-sizing:border-box;background:#fff;color:#1a1a1a;width:${PX}px;height:${PH}px;font-family:'Public Sans',system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;--u:${PX/100}px;font-size:calc(var(--u)*2.2);overflow:hidden;padding:calc(var(--u)*1.4)}
.ec *{box-sizing:border-box}
.ec-b{width:100%;height:100%;border:calc(var(--u)*.8) solid #D6191F;border-radius:calc(var(--u)*1.1);padding:calc(var(--u)*.6)}
.ec-i{width:100%;height:100%;border:calc(var(--u)*.22) solid #D6191F;border-radius:calc(var(--u)*.7);padding:calc(var(--u)*1.6) calc(var(--u)*5) calc(var(--u)*1.6);display:flex;flex-direction:column;align-items:center;text-align:center;min-height:0}
.ec-lg{width:calc(var(--u)*5.6);height:calc(var(--u)*5.3);flex:none}.ec-lg img{width:100%;height:100%;object-fit:contain;display:block}
.ec-sc{margin-top:calc(var(--u)*.4);font-size:calc(var(--u)*2.3);font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#D6191F;line-height:1.15}
.ec-sd{font:400 calc(var(--u)*2.8)/1.1 'MV Waheed','Faruma',sans-serif;color:#444;direction:rtl}
.ec-ti{margin-top:calc(var(--u)*1.3);font-size:calc(var(--u)*4.3);font-weight:800;letter-spacing:.05em;text-transform:uppercase;line-height:1.1;color:#1a1a1a;white-space:nowrap}
.ec-tv{font:400 calc(var(--u)*3.4)/1.2 'MV Waheed','Faruma',sans-serif;direction:rtl;color:#D6191F}
.ec-ln{width:calc(var(--u)*22);height:calc(var(--u)*.5);border-radius:99px;background:#D6191F;margin:calc(var(--u)*.8) auto 0;flex:none}
.ec-p{margin:calc(var(--u)*1.2) 0 0;font-size:calc(var(--u)*2.1);color:#444;line-height:1.2}
.ec-nm{display:block;margin-top:calc(var(--u)*.4);font-size:calc(var(--u)*4.4);font-weight:800;color:#D6191F;line-height:1.15;overflow-wrap:anywhere;max-width:calc(var(--u)*86)}
.ec-nd{display:block;font:400 calc(var(--u)*4)/1.2 'MV Waheed','Faruma',sans-serif;direction:rtl;color:#1a1a1a}
.ec-ev{display:block;margin-top:calc(var(--u)*.3);font-size:calc(var(--u)*3.2);font-weight:800;line-height:1.2;color:#1a1a1a;overflow-wrap:anywhere;max-width:calc(var(--u)*86)}
.ec-dt{margin-top:calc(var(--u)*.6);font-size:calc(var(--u)*2.1);color:#444}.ec-dt b{color:#1a1a1a}
.ec-sp{flex:1;min-height:calc(var(--u)*.6)}
.ec-sg{width:100%;display:flex;justify-content:space-between;align-items:flex-end;gap:calc(var(--u)*6);flex:none;padding:0 calc(var(--u)*3)}
.ec-sg>div{flex:0 0 calc(var(--u)*32);text-align:center;font-size:calc(var(--u)*1.8);color:#444;line-height:1.25}
.ec-sl{height:calc(var(--u)*6);display:flex;align-items:flex-end;justify-content:center;border-bottom:calc(var(--u)*.2) solid #1a1a1a;margin-bottom:calc(var(--u)*.5)}.ec-sl img{max-height:calc(var(--u)*5.8);max-width:100%;display:block}
.ec-sl.d{font-weight:700;color:#1a1a1a;font-size:calc(var(--u)*2.2);padding-bottom:calc(var(--u)*.4)}
.ec-sg b{display:block;font-size:calc(var(--u)*2.3);color:#1a1a1a}`;
document.head.appendChild(st);
let LG='assets/logo.svg';
const lgP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1000" height="942"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1000;c.height=942;c.getContext('2d').drawImage(i,0,0,1000,942);LG=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const long=s=>{if(!s)return'';const d=new Date(String(s).slice(0,10)+'T00:00:00');return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
function html(c){const dv=String(c.name_dv||'').trim();
 return `<section class="ec" lang="en"><div class="ec-b"><div class="ec-i">
<div class="ec-lg"><img src="${LG}" alt=""></div><div class="ec-sc">${SCH}</div><div class="ec-sd">${SCH_DV}</div>
<div class="ec-ti">Certificate of Participation</div><div class="ec-tv">ބައިވެރިވުމުގެ ސެޓްފިކެޓް</div><div class="ec-ln"></div>
<div class="ec-p">This certificate is proudly presented to</div>
<span class="ec-nm" dir="auto">${E(c.name)}</span>${dv?`<span class="ec-nd">${E(dv)}</span>`:''}
<div class="ec-p">for taking part in</div>
<span class="ec-ev" dir="auto">${E(c.event)}</span>
<div class="ec-dt">held on <b>${E(long(c.date))}</b></div>
<div class="ec-sp"></div>
<div class="ec-sg"><div><div class="ec-sl d">${E(long(c.date))}</div>Date</div>
<div><div class="ec-sl"><img src="${SIG}" alt=""></div><b>${E(c.teacher||'Aminath Wasma')}</b>Teacher · ${SCH}</div></div>
</div></div></section>`}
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
 try{if(typeof toast==='function')toast(list.length>1?'Preparing '+list.length+' certificates…':'Preparing certificate…');
  await libs();await lgP;await fonts();
  host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:'+PX+'px';host.innerHTML=list.map(html).join('');document.body.appendChild(host);
  await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));await new Promise(r=>setTimeout(r,60));
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape',compress:true}),secs=[...host.querySelectorAll('.ec')];
  for(let i=0;i<secs.length;i++){const c=await window.html2canvas(secs[i],{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
   if(i)pdf.addPage('a4','landscape');pdf.addImage(c.toDataURL('image/jpeg',0.93),'JPEG',0,0,297,210,undefined,'FAST')}
  pdf.save(file);if(typeof toast==='function')toast('Downloaded '+file)}
 catch(e){console.error(e);if(typeof toast==='function')toast(typeof errText==='function'?errText(e):String(e&&e.message||e),true)}
 finally{if(host)host.remove();working=false}}
const fname=s=>String(s||'').trim().replace(/[^\wހ-޿]+/g,'-').replace(/^-+|-+$/g,'')||'x';
function preview(c,box){const k=Math.min(1,box.clientWidth/PX);box.style.height=Math.ceil(PH*k)+'px';box.innerHTML=`<div style="width:${PX}px;transform-origin:0 0;transform:scale(${k})">${html(c)}</div>`;lgP.then(()=>{const i=box.querySelector('.ec-lg img');if(i)i.src=LG});fonts()}
window.ECERT={html,makePdf,fname,preview,long,PX,PH};
})();
