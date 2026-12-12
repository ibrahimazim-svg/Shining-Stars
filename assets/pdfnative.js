/* Built-in PDF maker (no CDN): draws each .rb2 page with the browser's own renderer (SVG foreignObject), then writes a real PDF file. Used when html2canvas/jsPDF cannot be loaded. */
(function(){
const FP={'Faruma':'f0 f1 f2 f3 g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10'.split(' '),'MV Waheed':'w0 w1 w2 w3 w4 w5 w6a w6b w7 w8 w9 w10 w11 w12 w13'.split(' ')};
const readURL=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(new Error('read'));r.readAsDataURL(b)});
let fcss=null;
async function fontCss(){if(fcss!==null)return fcss;let c='';
 for(const fam of Object.keys(FP)){try{const bufs=await Promise.all(FP[fam].map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()})));
  c+="@font-face{font-family:'"+fam+"';src:url("+await readURL(new Blob(bufs,{type:'font/ttf'}))+")}"}catch(e){console.error('font',fam,e)}}
 return fcss=c}
async function toData(u){if(!u||/^data:/.test(u))return u;const r=await fetch(u);if(!r.ok)throw new Error('image');return readURL(await r.blob())}
async function snap(sec,css){
 const src=[sec,...sec.querySelectorAll('*')],cl=sec.cloneNode(true),dst=[cl,...cl.querySelectorAll('*')];
 src.forEach((s,i)=>{const cs=getComputedStyle(s);let t='';for(let k=0;k<cs.length;k++){const p=cs[k];t+=p+':'+cs.getPropertyValue(p)+';'}dst[i].setAttribute('style',t)});
 cl.style.margin='0';cl.style.position='relative';cl.style.left='0';cl.style.top='0';
 for(const im of cl.querySelectorAll('img')){try{im.setAttribute('src',await toData(im.getAttribute('src')))}catch(e){console.error(e)}}
 cl.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
 const W=Math.round(sec.offsetWidth),H=Math.round(sec.offsetHeight);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'"><defs><style>'+css+'</style></defs><foreignObject x="0" y="0" width="'+W+'" height="'+H+'">'+new XMLSerializer().serializeToString(cl)+'</foreignObject></svg>';
 const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(new Error('render'));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 if(img.decode)await img.decode().catch(()=>{});
 await new Promise(r=>setTimeout(r,120));
 const k=3,c=document.createElement('canvas');c.width=W*k;c.height=H*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
 const d=c.toDataURL('image/jpeg',0.92),bin=atob(d.split(',')[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 return{bytes:u,w:c.width,h:c.height}}
function build(js){const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const push=d=>{const u=typeof d==='string'?enc.encode(d):d;parts.push(u);len+=u.length};
 const obj=(n,fn)=>{offs[n]=len;push(n+' 0 obj\n');fn();push('\nendobj\n')};
 const N=js.length;push('%PDF-1.4\n');
 obj(1,()=>push('<</Type/Catalog/Pages 2 0 R>>'));
 obj(2,()=>push('<</Type/Pages/Count '+N+'/Kids['+js.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']>>'));
 js.forEach((j,i)=>{const p=3+i*3,c='q 515.9 0 0 759.7 39.69 42.5 cm /I'+i+' Do Q';
  obj(p,()=>push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I'+i+' '+(p+2)+' 0 R>>>>/Contents '+(p+1)+' 0 R>>'));
  obj(p+1,()=>push('<</Length '+c.length+'>>\nstream\n'+c+'\nendstream'));
  obj(p+2,()=>{push('<</Type/XObject/Subtype/Image/Width '+j.w+'/Height '+j.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+j.bytes.length+'>>\nstream\n');push(j.bytes);push('\nendstream')})});
 const x=len,T=3*N+3;push('xref\n0 '+T+'\n0000000000 65535 f \n');for(let n=1;n<T;n++)push(String(offs[n]).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<</Size '+T+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})}
function save(blob,file){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=file;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000)}
window.PDFN={async make(secs,file,progress){const css=await fontCss(),js=[];for(let i=0;i<secs.length;i++){if(progress)progress(i,secs.length);js.push(await snap(secs[i],css))}save(build(js),file);return js.length},build};
})();
