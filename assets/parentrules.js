/* Parent portal: "School rules" bar under Certificates, and the rules page (from the school's information sheet, in Dhivehi). Loaded after parentcheck.js. */
(function(){
if(typeof P==='undefined'||typeof vHome!=='function')return;
const T='ބެލެނިވެރިންގެ ސަމާލުކަމަށް',S0='ޝައިނިންގ ސްޓާރސް ޕްރީ-ސްކޫލުގެ ބެލެނިވެރިންނަށް ދެވޭ މަޢުލޫމާތު';
const R=[
['ކޮންމެ މަހެއްގެވެސް ފީ އަކީ 500/- އެވެ. އެ މަހެއްގެ 10 ވަނަ ދުވަހުގެ ކުރިން ދައްކަންވާނެއެވެ.'],
['ސުކޫލަށް ރަޖިސްޓްރީވުމަށްފަހު، ސުކޫލުން ވަކިނުވާހާހިނދަކު ކޮންމެ މަހެއްގެވެސް ފީ ދައްކަން ވާނެއެވެ. (ޓާމް ޗުއްޓީއާއި އަހަރީ ޗުއްޓީ ހިމެނޭހެންނެވެ).'],
['ފީ ފައިސާއިން ދެއްކޭނެއެވެ. އަދި ޓްރާންސްފާ ވެސް ކުރެވޭނެއެވެ.'],
['ފީ ޓްރާންސްފާ ކުރައްވާނީ 7730000359438 މި ނަންބަރަށެވެ. އަދި ފީ ސްލިޕް ފޮނުވާއިރު ކުއްޖާގެ ނަމާއި، ކްލާސް އަދި ކޮން މަހެއްކަން އެނގޭނެ ގޮތަށް 7586848 ނަންބަރަށް ޓެލެގުރާމް ކުރަންވާނެއެވެ.'],
['ދަރިވަރުންގެ ފީ ދެއްކުމުގައި އަންނަނިވި ފަރާތްތަކަށް 25% ޑިސްކައުންޓް ދެވޭނެއެވެ.','އެއްބަނޑު އެއްބަފާ ކުދިން، އެއްބަނޑު ކުދިން އަދި އެއްބަފާ ކުދިން'],
['ދަރިވަރު ސުކޫލުން ވަކިކުރިކަން އަންގާފައި ނުވާނަމަ، އެ މަހެއްގެ ކުލާހަށް އެއްވެސް ވަރަކަށް ހާޒިރުވެފައި ނެތްކަމުގައިވިޔަސް، އެ މަހެއްގެ ފީ ދައްކަންވާނެއެވެ.'],
['ދަރިވަރު ސުކޫލުން ވަކިވާން އެދޭނަމަ، ވަކިވާން އެދޭ ސަބަބާއި ތާރީޚް ސުކޫލަށް އަންގަންވާނެއެވެ.'],
['ދަރިވަރު ސުކޫލުން ވަކިވުމަށްފަހު، އަލުން ސުކޫލަށް ވަންނަ ނަމަ އަލުން ރެޖިސްޓަރ ވާންޖެހޭނެއެވެ.']];
const FP=['f0','f1','f2','f3','g0','g1','g2','g3','g4','g5','g6','g7','g8','g9','g10'];
let fp=null;
function fonts(){if(fp)return fp;if(!window.FontFace||!document.fonts)return Promise.resolve();
 fp=Promise.all(FP.map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()}))).then(async b=>{const f=new FontFace('Faruma',await new Blob(b).arrayBuffer());await f.load();document.fonts.add(f)}).catch(e=>{console.error('Dhivehi font',e);fp=null});return fp}
const st=document.createElement('style');
st.textContent=`.pr-t{font:400 24px/1.6 'Faruma','Noto Sans Thaana',sans-serif;text-align:center;color:#D6191F;margin:6px 0}.pr-s{font:400 16px/1.7 'Faruma','Noto Sans Thaana',sans-serif;text-align:center;margin:0 0 12px}
.pr-l{margin:0;padding:0;list-style:none}.pr-l li{display:flex;gap:10px;direction:rtl;padding:12px 0;border-top:1px solid var(--line,#e5e5e5);font:400 18px/1.85 'Faruma','Noto Sans Thaana',sans-serif;word-spacing:.2em}.pr-l li:first-child{border-top:0}
.pr-l li:before{content:"";flex:none;width:9px;height:9px;border-radius:50%;background:#D6191F;margin-top:.8em}.pr-l p{margin:0}
#pb{display:none}@media print{@page{size:A4;margin:14mm}html,body{background:#fff!important}body>*:not(#pb){display:none!important}#pb{display:block!important}}#pb .pr-pg{font-family:'Faruma','Noto Sans Thaana',sans-serif;color:#111;padding:6mm}#pb .pr-pg h1{font:400 26px/1.6 'Faruma',sans-serif;color:#D6191F;text-align:center}#pb .pr-pg h2{font:400 18px/1.7 'Faruma',sans-serif;text-align:center;margin:0 0 10px}
#pb .pr-pg li{direction:rtl;font:400 19px/1.9 'Faruma',sans-serif;margin:0 0 14px}#pb .pr-pg ul{padding-inline:0 22px;margin:0}#pb .pr-hd{display:flex;align-items:center;gap:10px;border-bottom:3px solid #D6191F;padding-bottom:8px;margin-bottom:14px;font:700 18px 'Public Sans',sans-serif}#pb .pr-hd img{width:46px;height:46px;object-fit:contain}#pb .pr-ft{margin-top:20px;border-top:3px solid #D6191F;padding-top:8px;text-align:center;font:700 13px 'Public Sans',sans-serif;color:#D6191F}`;
document.head.appendChild(st);
const CARD='display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;border:1px solid var(--line);align-items:center;gap:12px;margin-bottom:12px';
const bar=`<button class="card" style="${CARD}" data-a="tab" data-t="rules"><div class="chip ok" style="flex:none">${ic('shield',22)}</div><div class="fl" style="min-width:0"><div class="v" style="font-size:20px;font-weight:700">School rules</div><div class="l mut sm wrap">Fees, attendance and leaving school</div></div><span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
const _vh=vHome;
vHome=function(){const h=_vh();if(!kid())return h;const i=h.indexOf('data-t="certs"');if(i<0)return h+bar;const j=h.indexOf('</button>',i);return j<0?h+bar:h.slice(0,j+9)+bar+h.slice(j+9)};
const items=()=>R.map(r=>`<li><div>${r.map(x=>`<p dir="rtl">${esc(x)}</p>`).join('')}</div></li>`).join('');
function vRules(){const k=kid();fonts().then(()=>{});
 return switcher()+`<div class="head"><div><h1>School rules</h1><p>${esc(k?k.name:'')}</p></div><button class="btn s" data-a="tab" data-t="home">Back</button></div>
 <div class="card"><h2 class="pr-t" dir="rtl">${T}</h2><p class="pr-s" dir="rtl">${S0}</p><ul class="pr-l">${items()}</ul></div>
 <div class="row"><button class="btn p fl" data-a="pr-print">${ic('download',16)} Download / Print PDF</button></div>`}
const _pg=page;page=function(){return tab==='rules'&&P.kids.length?vRules():_pg()};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a="pr-print"]');if(!t)return;e.stopImmediatePropagation();e.preventDefault();
 guard(async()=>{await fonts();const o=document.getElementById('pb');if(o)o.remove();const x=document.createElement('div');x.id='pb';
  x.innerHTML=`<div class="pr-pg"><div class="pr-hd"><img src="assets/logo.jpg" alt=""><span>Shining Stars Pre-school</span></div><h1 dir="rtl">${T}</h1><h2 dir="rtl">${S0}</h2><ul>${R.map(r=>`<li>${r.map(y=>`<div dir="rtl">${esc(y)}</div>`).join('')}</li>`).join('')}</ul><div class="pr-ft">LAYING THE FOUNDATION FOR TOMORROW</div></div>`;
  document.body.appendChild(x);await Promise.all([...x.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));setTimeout(()=>window.print(),80)})},true);
})();
