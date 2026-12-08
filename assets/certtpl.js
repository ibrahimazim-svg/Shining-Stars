/* Certificate of Participation: shared template and PDF maker (A4 landscape), used by the staff portal and the parent portal.
   window.ECERT.html(c)  c = {name,name_dv,event,date,teacher}
   window.ECERT.makePdf(list,file)  one page per certificate, signed with assets/sig.png */
(function(){
if(window.ECERT)return;
const SIG='assets/sig-blue.png';
const PX=1123,PH=794;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=document.createElement('style');
const GR='linear-gradient(90deg,#b51c1c 0%,#8f1a1a 18%,#1c1515 52%,#2c2625 68%,#8d8683 88%,#bdb6b2 100%)';
st.textContent=`.ec{position:relative;box-sizing:border-box;background:#fff;color:#333;width:${PX}px;height:${PH}px;font-family:'Times New Roman',Times,'Liberation Serif',serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden}
.ec *{box-sizing:border-box}
.ec-hd{position:absolute;left:0;right:0;top:0;height:151px;background:${GR};overflow:hidden}
.ec-hs{position:absolute;left:0;right:0;top:151px;height:12px;background:#111}
.ec-fs{position:absolute;left:0;right:0;top:735px;height:12px;background:#111}
.ec-ft{position:absolute;left:0;right:0;top:747px;height:47px;background:${GR};overflow:hidden}
.ec-wm{position:absolute;left:0;white-space:nowrap;font:700 11px/1 'Public Sans',Arial,Helvetica,sans-serif;letter-spacing:.3px;color:rgba(255,255,255,.34)}
.ec-wm span{display:inline-block;width:250px}
.ec-bd{position:absolute;left:50%;top:12px;width:132px;height:132px;margin-left:-66px;border-radius:50%;background:#fff;border:4px solid #c0272d;box-shadow:inset 0 0 0 4px #fff;display:flex;align-items:center;justify-content:center}
.ec-bd img{width:96px;height:90px;object-fit:contain;display:block}
.ec-bg{position:absolute;left:50%;top:300px;width:280px;margin-left:-140px;opacity:.08}.ec-bg img{width:100%;display:block}
.ec-ct{position:absolute;left:0;right:0;top:163px;height:572px;padding:34px 90px 14px;display:flex;flex-direction:column;align-items:center;text-align:center;min-height:0}
.ec-ti{font-size:54px;font-weight:400;line-height:1.1;color:#222;letter-spacing:.01em}
.ec-ev{margin-top:10px;font-size:25px;font-weight:400;line-height:1.2;color:#333;overflow-wrap:anywhere;max-width:880px}
.ec-dv{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;width:560px}
.ec-dv i{flex:1;border-top:2px dashed #b51c1c}.ec-dv b{width:9px;height:9px;background:#b51c1c;transform:rotate(45deg);display:block}.ec-dv em{width:16px;height:16px;background:#b51c1c;transform:rotate(45deg);display:block}
.ec-p{margin-top:24px;font-size:19px;color:#555;line-height:1.2}
.ec-nm{display:block;margin-top:10px;font-size:58px;font-weight:700;color:#b51c1c;line-height:1.1;overflow-wrap:anywhere;max-width:900px}
.ec-nl{width:360px;border-top:2px solid #b51c1c;margin-top:8px;flex:none}
.ec-nd{display:block;margin-top:2px;font:400 46px/1.25 'MV Waheed','Faruma',sans-serif;direction:rtl;color:#b51c1c;text-shadow:.6px 0 0 #b51c1c,-.6px 0 0 #b51c1c}
.ec-bt{margin-top:30px;font-size:21px;font-weight:400;line-height:1.35;color:#222;max-width:860px;overflow-wrap:anywhere}
.ec-tk{margin-top:14px;font-size:18px;color:#555;line-height:1.2}
.ec-sp{flex:1;min-height:6px}
.ec-sg{width:100%;display:flex;justify-content:space-between;align-items:flex-end;flex:none;padding:0 10px}
.ec-sg>div{flex:0 0 230px;text-align:center;font-size:15px;color:#555;line-height:1.3}
.ec-sl{height:64px;display:flex;align-items:flex-end;justify-content:center;border-bottom:2px solid #222;margin-bottom:6px}.ec-sl img{max-height:62px;max-width:100%;display:block}
.ec-sl.d{height:34px;font-size:19px;font-weight:400;color:#222;padding-bottom:4px}
.ec-sg .n{display:block;font-size:19px;font-weight:400;color:#222}`;
document.head.appendChild(st);
let LG='assets/logo.svg';
const lgP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1000" height="942"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1000;c.height=942;c.getContext('2d').drawImage(i,0,0,1000,942);LG=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const long=s=>{if(!s)return'';const d=new Date(String(s).slice(0,10)+'T00:00:00');return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
function html(c){const dv=String(c.name_dv||'').trim(),ev=E(c.event),dt=E(long(c.date));
 const row=(k,off)=>`<div class="ec-wm" style="top:${k}px;margin-left:${off}px">${'<span>SHINING STARS PRE-SCHOOL</span>'.repeat(7)}</div>`;
 const wm=(ks)=>ks.map((k,i)=>row(k,i%2?-140:0)).join('');
 return `<section class="ec" lang="en"><div class="ec-hd">${wm([13,43,73,103,133])}</div><div class="ec-hs"></div>
<div class="ec-bd"><img src="${LG}" alt=""></div>
<div class="ec-bg"><img src="${LG}" alt=""></div>
<div class="ec-ct"><div class="ec-ti">Certificate of Participation</div><div class="ec-ev" dir="auto">${ev}</div>
<div class="ec-dv"><i></i><b></b><em></em><b></b><i></i></div>
<div class="ec-p">This certificate is proudly presented to</div>
<span class="ec-nm" dir="auto">${E(c.name)}</span>${dv?`<span class="ec-nd" lang="dv" dir="rtl">${E(dv)}</span>`:''}<div class="ec-nl"></div>
<div class="ec-bt">for taking part in ${ev}, held on ${dt}.</div>
<div class="ec-tk">Thank you for your effort. We wish you every success!</div>
<div class="ec-sp"></div>
<div class="ec-sg"><div><div class="ec-sl"><img src="${SIG}" alt=""></div><span class="n">${E(c.teacher||'Aminath Wasma')}</span>Teacher</div>
<div><div class="ec-sl d">${dt}</div>Date</div></div></div>
<div class="ec-fs"></div><div class="ec-ft">${wm([8,39])}</div></section>`}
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
 try{if(typeof toast==='function')toast(list.length>1?'Preparing '+list.length+' certificates\u2026':'Preparing certificate\u2026');
  await libs();await lgP;await fonts();
  host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:'+PX+'px';host.innerHTML=list.map(html).join('');document.body.appendChild(host);
  await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));await new Promise(r=>setTimeout(r,60));
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape',compress:true}),secs=[...host.querySelectorAll('.ec')];
  for(let i=0;i<secs.length;i++){const c=await window.html2canvas(secs[i],{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
   if(i)pdf.addPage('a4','landscape');pdf.addImage(c.toDataURL('image/jpeg',0.93),'JPEG',0,0,297,210,undefined,'FAST')}
  pdf.save(file);if(typeof toast==='function')toast('Downloaded '+file)}
 catch(e){console.error(e);if(typeof toast==='function')toast(typeof errText==='function'?errText(e):String(e&&e.message||e),true)}
 finally{if(host)host.remove();working=false}}
const fname=s=>String(s||'').trim().replace(/[^\w\u0780-\u07BF]+/g,'-').replace(/^-+|-+$/g,'')||'x';
function preview(c,box){const k=Math.min(1,box.clientWidth/PX);box.style.height=Math.ceil(PH*k)+'px';box.innerHTML=`<div style="width:${PX}px;transform-origin:0 0;transform:scale(${k})">${html(c)}</div>`;lgP.then(()=>{box.querySelectorAll('.ec-bd img,.ec-bg img').forEach(i=>i.src=LG)});fonts()}
window.ECERT={html,makePdf,fname,preview,long,PX,PH};
})();
