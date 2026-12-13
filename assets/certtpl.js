/* Certificate of Participation: shared template and PDF maker (A4 landscape, 2027 design), used by the staff portal and the parent portal.
   window.ECERT.html(c)  c = {name,name_dv,event,date,teacher}
   window.ECERT.makePdf(list,file)  one page per certificate, signed with assets/sig.png */
(function(){
if(window.ECERT)return;
const SIG='assets/sig-blue.png';
const PX=1123,PH=794;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st=document.createElement('style');
st.textContent=`.ec{position:relative;box-sizing:border-box;background:#f6f7fb;color:#1c2033;width:${PX}px;height:${PH}px;font-family:'Public Sans',Inter,Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden}
.ec *{box-sizing:border-box}
.ec-cd{position:absolute;left:30px;top:30px;right:30px;bottom:30px;background:#fff;border:1px solid #dfe3ee;overflow:hidden}
.ec-hd{position:absolute;left:0;right:0;top:0;height:136px;background:#1d1214;display:flex;align-items:center;padding:0 34px;gap:18px}
.ec-hl{width:84px;height:84px;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;flex:none}.ec-hl img{width:66px;height:62px;object-fit:contain;display:block}
.ec-hn b{display:block;color:#fff;font:700 30px/1.1 'Barlow Condensed','Public Sans',Arial,sans-serif;letter-spacing:.03em;text-transform:uppercase}
.ec-hn span{display:block;margin-top:7px;color:#f0b9bb;font-size:12.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
.ec-hr{margin-inline-start:auto;text-align:end;color:#f0b9bb;font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;line-height:1.7}.ec-hr b{display:block;color:#fff;font-size:15px;letter-spacing:.12em}
.ec-ac{position:absolute;left:0;right:0;top:136px;height:6px;background:#D6191F}
.ec-bg{position:absolute;left:50%;top:250px;width:300px;margin-left:-150px;opacity:.05}.ec-bg img{width:100%;display:block}
.ec-ct{position:absolute;left:0;right:0;top:142px;bottom:0;padding:30px 70px 26px;display:flex;flex-direction:column;align-items:center;text-align:center;min-height:0}
.ec-ti{font-size:21px;font-weight:700;letter-spacing:.34em;color:#D6191F;text-transform:uppercase;margin-top:4px}
.ec-p{margin-top:24px;font-size:19px;color:#5a6075;line-height:1.2}
.ec-nm{display:block;margin-top:8px;font:700 74px/1.08 'Barlow Condensed','Public Sans',Arial,sans-serif;color:#1c2033;overflow-wrap:anywhere;max-width:900px}
.ec-nl{width:330px;border-top:3px solid #D6191F;margin-top:6px;flex:none}
.ec-nd{display:block;margin-top:4px;font:400 42px/1.25 'MV Waheed','Faruma',sans-serif;direction:rtl;color:#1c2033}
.ec-fr{margin-top:22px;font-size:19px;color:#5a6075}
.ec-ev{margin-top:8px;font-size:35px;font-weight:700;line-height:1.2;color:#1c2033;overflow-wrap:anywhere;max-width:880px}
.ec-dt{margin-top:8px;font-size:16px;color:#5a6075}
.ec-tk{margin-top:12px;font-size:15px;color:#7b8196}
.ec-sp{flex:1;min-height:6px}
.ec-sg{width:100%;display:flex;justify-content:space-between;align-items:flex-end;flex:none;padding:0 6px}
.ec-sg>div{flex:0 0 270px;font-size:12px;color:#5a6075;line-height:1.3;letter-spacing:.14em;text-transform:uppercase;font-weight:600}
.ec-sl{height:62px;display:flex;align-items:flex-end;border-top:0;border-bottom:1px solid #c9cddb;margin-bottom:7px}.ec-sl img{max-height:58px;max-width:100%;display:block}
.ec-sl.d{height:40px;font:700 21px/1 'Barlow Condensed','Public Sans',Arial,sans-serif;letter-spacing:.02em;color:#1c2033;text-transform:none;padding-bottom:6px}
.ec-sg .n{display:block;font:700 24px/1.1 'Barlow Condensed','Public Sans',Arial,sans-serif;letter-spacing:.02em;color:#1c2033;text-transform:none;margin-bottom:3px}
.ec-sg .r{text-align:end}.ec-sg .r .ec-sl{justify-content:flex-end}
.ec-sg .m{flex:0 0 auto;padding:0 10px}.ec-sg .m .ec-st{width:112px;height:112px;display:block;margin-bottom:-6px}.ec-sg .m .ec-lg{width:78px;height:78px;background:#1d1214;border-radius:6px;display:flex;align-items:center;justify-content:center}.ec-sg .m .ec-lg img{width:60px;height:56px;object-fit:contain;display:block}`;
document.head.appendChild(st);
if(!window.SSSTAMP){const o={url:'',p:null};window.SSSTAMP=o;
o.p=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="600" height="565"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const N=520,C=N/2,INK='#1f3f9e',c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.strokeStyle=INK;x.fillStyle=INK;
x.lineWidth=12;x.beginPath();x.arc(C,C,C-12,0,7);x.stroke();x.lineWidth=4;x.beginPath();x.arc(C,C,C-92,0,7);x.stroke();
const ring=(txt,down,r,fs)=>{x.save();x.font='700 '+fs+'px "Public Sans",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';const ls=4,ws=[...txt].map(ch=>x.measureText(ch).width+ls),tot=ws.reduce((a,b)=>a+b,0)/r;let acc=-tot/2;x.translate(C,C);
 [...txt].forEach((ch,k)=>{const a=acc+ws[k]/2/r;acc+=ws[k]/r;x.save();x.rotate(down?-a:a);x.translate(0,down?r+fs*0.08:-r);x.fillText(ch,0,0);x.restore()});x.restore()};
ring('SHINING STARS PRE-SCHOOL',false,C-54,40);ring('OFFICIAL SCHOOL STAMP',true,C-54,34);
const w=250,h=Math.round(w*565/600),lc=document.createElement('canvas');lc.width=w;lc.height=h;const lx=lc.getContext('2d');lx.drawImage(i,0,0,w,h);lx.globalCompositeOperation='source-in';lx.fillStyle=INK;lx.fillRect(0,0,w,h);
x.drawImage(lc,C-w/2,C-h/2);o.url=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{})}
let LG='assets/logo.svg';
const lgP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1000" height="942"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1000;c.height=942;c.getContext('2d').drawImage(i,0,0,1000,942);LG=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
const long=s=>{if(!s)return'';const d=new Date(String(s).slice(0,10)+'T00:00:00');return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
function html(c){const dv=String(c.name_dv||'').trim(),ev=E(c.event),dt=E(long(c.date));
 return `<section class="ec" lang="en"><div class="ec-cd">
<div class="ec-hd"><div class="ec-hl"><img src="${LG}" alt=""></div><div class="ec-hn"><b>Shining Stars Pre-school</b><span>Nurturing every little star</span></div><div class="ec-hr"><b>Certificate</b>Official record</div></div><div class="ec-ac"></div>
<div class="ec-bg"><img src="${LG}" alt=""></div>
<div class="ec-ct"><div class="ec-ti">Certificate of Participation</div>
<div class="ec-p">This certificate is proudly presented to</div>
<span class="ec-nm" dir="auto">${E(c.name)}</span><div class="ec-nl"></div>${dv?`<span class="ec-nd" lang="dv" dir="rtl">${E(dv)}</span>`:''}
<div class="ec-fr">for taking part in</div>
<div class="ec-ev" dir="auto">${ev}</div>
<div class="ec-dt">${dt}</div>
<div class="ec-tk">Thank you for your effort. We wish you every success!</div>
<div class="ec-sp"></div>
<div class="ec-sg"><div><div class="ec-sl d">${dt}</div>Date issued</div>
<div class="m">${SSSTAMP.url?`<img class="ec-st" src="${SSSTAMP.url}" alt="">`:`<div class="ec-lg"><img src="${LG}" alt=""></div>`}</div>
<div class="r"><div class="ec-sl"><img src="${SIG}" alt=""></div><span class="n">${E(c.teacher||'Aminath Wasma')}</span>Teacher</div></div></div>
</div></section>`}
const FP={'Faruma':'f0 f1 f2 f3 g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10'.split(' '),'MV Waheed':'w0 w1 w2 w3 w4 w5 w6a w6b w7 w8 w9 w10 w11 w12 w13'.split(' ')};
let gf=null;
function gfonts(){if(gf)return gf;gf=new Promise(ok=>{try{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Public+Sans:wght@400;600;700&display=swap';l.onload=()=>{Promise.race([Promise.all([document.fonts.load('700 40px "Barlow Condensed"'),document.fonts.load('600 14px "Public Sans"')]),new Promise(r=>setTimeout(r,4000))]).then(()=>ok(),()=>ok())};l.onerror=()=>ok();document.head.appendChild(l);setTimeout(ok,5000)}catch(e){ok()}});return gf}
gfonts();
async function fonts(){await gfonts();if(!window.FontFace||!document.fonts)return;
 for(const fam of Object.keys(FP)){let have=false;try{have=[...document.fonts].some(f=>f.family.replace(/["']/g,'')===fam&&f.status==='loaded')}catch(e){}
  if(have)continue;try{const bufs=await Promise.all(FP[fam].map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()})));
  const f=new FontFace(fam,await new Blob(bufs).arrayBuffer());await f.load();document.fonts.add(f)}catch(e){console.error('Dhivehi fonts',e)}}
 try{await document.fonts.ready}catch(e){}}
const lib=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load the PDF tools. Check your internet connection and try again.'));document.head.appendChild(s)});
async function libs(){if(!window.html2canvas)await lib('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');if(!window.jspdf)await lib('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}
let working=false;
async function makePdf(list,file){if(working)return;working=true;let host;
 try{if(typeof toast==='function')toast(list.length>1?'Preparing '+list.length+' certificates\u2026':'Preparing certificate\u2026');
  await libs();await lgP;await SSSTAMP.p;await fonts();
  host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:'+PX+'px';host.innerHTML=list.map(html).join('');document.body.appendChild(host);
  await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));await new Promise(r=>setTimeout(r,60));
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'landscape',compress:true}),secs=[...host.querySelectorAll('.ec')];
  for(let i=0;i<secs.length;i++){const c=await window.html2canvas(secs[i],{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
   if(i)pdf.addPage('a4','landscape');pdf.addImage(c.toDataURL('image/jpeg',0.93),'JPEG',0,0,297,210,undefined,'FAST')}
  pdf.save(file);if(typeof toast==='function')toast('Downloaded '+file)}
 catch(e){console.error(e);if(typeof toast==='function')toast(typeof errText==='function'?errText(e):String(e&&e.message||e),true)}
 finally{if(host)host.remove();working=false}}
const fname=s=>String(s||'').trim().replace(/[^\w\u0780-\u07BF]+/g,'-').replace(/^-+|-+$/g,'')||'x';
function preview(c,box){const k=Math.min(1,box.clientWidth/PX);box.style.height=Math.ceil(PH*k)+'px';box.innerHTML=`<div style="width:${PX}px;transform-origin:0 0;transform:scale(${k})">${html(c)}</div>`;lgP.then(()=>{box.querySelectorAll('.ec-hl img,.ec-lg img,.ec-bg img').forEach(i=>i.src=LG)});SSSTAMP.p.then(()=>{if(SSSTAMP.url)box.querySelectorAll('.ec-sg .m').forEach(m=>m.innerHTML='<img class="ec-st" src="'+SSSTAMP.url+'" alt="">')});fonts()}
window.ECERT={html,makePdf,fname,preview,long,PX,PH};
})();
