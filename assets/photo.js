/* Student photo: staff (admin and teachers) add, change or remove a student photo from the student profile. The background is removed and made white, the photo is kept at up to 4K (3840 px) in private storage, and a small copy shows on the profile and the report book cover. Loaded after staff2.js. */
(function(){
const st=document.createElement('style');
st.textContent=`.ph-av{width:64px;height:64px;border-radius:16px;object-fit:cover;background:#fff;border:1px solid #ddd;flex:none}
.ph-btns{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}
.ph-prev{display:block;width:260px;max-width:100%;aspect-ratio:1;margin:12px auto;border-radius:18px;border:1px solid #ddd;background:#fff}`;
document.head.appendChild(st);
const HD=3840,PV=720,TH=600,BUCKET='student-photos',SEG='https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/';
let file=null,hd=null,pv=null,mask=null,how='',pid=null,busy=false;

const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const timeout=(p,ms,msg)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error(msg)),ms))]);

/* ---------- background removal ---------- */
function box(src,w,h,r){const tmp=new Float32Array(w*h),out=new Float32Array(w*h),P=new Float64Array(Math.max(w,h)+1);
for(let y=0;y<h;y++){P[0]=0;for(let x=0;x<w;x++)P[x+1]=P[x]+src[y*w+x];for(let x=0;x<w;x++){const a=Math.max(x-r,0),b=Math.min(x+r,w-1);tmp[y*w+x]=(P[b+1]-P[a])/(b-a+1)}}
for(let x=0;x<w;x++){P[0]=0;for(let y=0;y<h;y++)P[y+1]=P[y]+tmp[y*w+x];for(let y=0;y<h;y++){const a=Math.max(y-r,0),b=Math.min(y+r,h-1);out[y*w+x]=(P[b+1]-P[a])/(b-a+1)}}
return out}
/* guided filter: snaps a rough mask to the real edges of the photo */
function guide(I,p,w,h,r,eps){const N=w*h,II=new Float32Array(N),Ip=new Float32Array(N);
for(let i=0;i<N;i++){II[i]=I[i]*I[i];Ip[i]=I[i]*p[i]}
const mI=box(I,w,h,r),mp=box(p,w,h,r),cI=box(II,w,h,r),cIp=box(Ip,w,h,r),a=new Float32Array(N),b=new Float32Array(N);
for(let i=0;i<N;i++){const v=cI[i]-mI[i]*mI[i],c=cIp[i]-mI[i]*mp[i];a[i]=c/(v+eps);b[i]=mp[i]-a[i]*mI[i]}
const ma=box(a,w,h,r),mb=box(b,w,h,r),q=new Float32Array(N);
for(let i=0;i<N;i++){const v=ma[i]*I[i]+mb[i];q[i]=v<0?0:v>1?1:v}
return q}
function lum(c){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,I=new Float32Array(w*h);for(let i=0;i<w*h;i++)I[i]=(0.299*d[i*4]+0.587*d[i*4+1]+0.114*d[i*4+2])/255;return I}
function sharpen(q){for(let i=0;i<q.length;i++){const v=(q[i]-0.5)*3+0.5;q[i]=v<0?0:v>1?1:v}return q}
const cover=m=>{let s=0;for(let i=0;i<m.length;i++)s+=m[i];return s/m.length};

function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load the background remover'));document.head.appendChild(s)})}
let segP=null;
function segmenter(){if(segP)return segP;
segP=(async()=>{if(!window.SelfieSegmentation)await timeout(loadScript(SEG+'selfie_segmentation.js'),20000,'Background remover took too long to load');
const s=new window.SelfieSegmentation({locateFile:f=>SEG+f});s.setOptions({modelSelection:0});
await timeout(s.initialize(),40000,'Background remover took too long to start');return s})().catch(e=>{segP=null;throw e});
return segP}
/* person mask from the AI model (1 = person), at the preview size */
async function aiMask(c){const s=await segmenter();
const res=await timeout(new Promise((ok,no)=>{s.onResults(ok);s.send({image:c}).catch(no)}),30000,'Background remover took too long');
const m=res&&res.segmentationMask;if(!m)throw new Error('No mask');
const t=cv(PV,PV),x=t.getContext('2d');x.drawImage(m,0,0,PV,PV);const d=x.getImageData(0,0,PV,PV).data,N=PV*PV;
let amin=255,amax=0;for(let i=0;i<N;i++){const a=d[i*4+3];if(a<amin)amin=a;if(a>amax)amax=a}
const ch=(amax-amin>20)?3:0,p=new Float32Array(N);for(let i=0;i<N;i++)p[i]=d[i*4+ch]/255;
return p}
/* fallback for plain walls: grow from the photo edges over pixels that look like the wall; returns person mask or null */
function colorMask(c){
const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,N=w*h;
/* the wall colour along the left, right and top edges (not the bottom, where the shoulders are), so a shaded wall still counts as wall */
const ref=(n,at)=>{const o=new Float32Array(n*3);for(let k=0;k<n;k++){let r=0,g=0,b=0;for(let j=0;j<3;j++){const i=at(k,j)*4;r+=d[i];g+=d[i+1];b+=d[i+2]}o[k*3]=r/3;o[k*3+1]=g/3;o[k*3+2]=b/3}return o};
const L=ref(h,(y,j)=>y*w+j),R=ref(h,(y,j)=>y*w+w-1-j),T=ref(w,(x,j)=>j*w+x);
const dist=(i,A,k)=>Math.abs(d[i]-A[k*3])+Math.abs(d[i+1]-A[k*3+1])+Math.abs(d[i+2]-A[k*3+2]);
const wall=p=>{const x=p%w,y=(p-x)/w,i=p*4;return Math.min(dist(i,L,y),dist(i,R,y),dist(i,T,x))<80};
const m=new Uint8Array(N),stack=new Int32Array(N);let sp=0;
const push=p=>{if(!m[p]){m[p]=1;stack[sp++]=p}};
for(let x=0;x<w;x++){if(wall(x))push(x)}
for(let y=0;y<h;y++){for(const p of[y*w,y*w+w-1]){if(wall(p))push(p)}}
while(sp){const p=stack[--sp],px=p%w,py=(p-px)/w,i=p*4;
const nb=[px>0?p-1:-1,px<w-1?p+1:-1,py>0?p-w:-1,py<h-1?p+w:-1];
for(const q of nb){if(q<0||m[q])continue;const j=q*4;
if(wall(q)&&Math.abs(d[j]-d[i])+Math.abs(d[j+1]-d[i+1])+Math.abs(d[j+2]-d[i+2])<30){m[q]=1;stack[sp++]=q}}}
let cnt=0;for(let p=0;p<N;p++)cnt+=m[p];
if(cnt<N*0.03||cnt>N*0.9)return null;
const fg=new Float32Array(N);for(let p=0;p<N;p++)fg[p]=m[p]?0:1;
return fg}

/* ---------- build the picture ---------- */
function paint(src,m,mw){/* src canvas, m person mask (mw x mw) -> new canvas with white background */
const w=src.width,out=cv(w,w),x=out.getContext('2d');x.drawImage(src,0,0);
if(!m)return out;
const mc=cv(mw,mw),mx=mc.getContext('2d'),mi=mx.createImageData(mw,mw);
for(let i=0;i<mw*mw;i++){const v=Math.round(m[i]*255);mi.data[i*4]=v;mi.data[i*4+1]=v;mi.data[i*4+2]=v;mi.data[i*4+3]=255}
mx.putImageData(mi,0,0);
const band=256;
for(let y=0;y<w;y+=band){const hh=Math.min(band,w-y),im=x.getImageData(0,y,w,hh),d=im.data,mb=cv(w,hh),bx=mb.getContext('2d');
bx.imageSmoothingEnabled=true;bx.imageSmoothingQuality='high';bx.drawImage(mc,0,y*mw/w,mw,hh*mw/w,0,0,w,hh);
const md=bx.getImageData(0,0,w,hh).data;
for(let i=0;i<w*hh;i++){const k=md[i*4]/255,j=i*4;if(k<1){d[j]=d[j]*k+255*(1-k);d[j+1]=d[j+1]*k+255*(1-k);d[j+2]=d[j+2]*k+255*(1-k)}}
x.putImageData(im,0,y)}
return out}

async function cutout(){/* compute the person mask for the current photo */
mask=null;how='';
try{const raw=await aiMask(pv);const q=sharpen(guide(lum(pv),raw,PV,PV,10,0.01)),cv_=cover(q);
if(cv_>0.06&&cv_<0.97){mask=q;how='ai';return}}catch(e){console.error('AI background removal',e)}
const f=colorMask(pv);if(f){mask=sharpen(guide(lum(pv),f,PV,PV,4,0.01));how='color'}}

function show(){const img=document.getElementById('ph-prev'),bg=document.getElementById('ph-bg'),note=document.getElementById('ph-note');if(!img||!pv)return;
const on=!bg||bg.checked;
img.src=(on&&mask?paint(pv,mask,PV):pv).toDataURL('image/jpeg',0.9);
if(note)note.textContent=busy?'Removing the background…':(on&&!mask?'Could not find the background in this photo, so it is kept as taken. A plain wall behind the child works best.':'')}

function preview(){
const s=stu(pid)||{};
openSheet(`<h2>Student photo</h2><p class="mut sm mt2 wrap" dir="auto">${esc(s.name||'')}</p>
<img class="ph-prev" id="ph-prev" alt="">
<label class="row nw" style="gap:10px;margin:6px 0"><input type="checkbox" id="ph-bg" checked style="width:auto;min-height:0"><span>Remove background (white)</span></label>
<p class="sm mut" id="ph-note" style="min-height:18px;margin:4px 0 10px"></p>
<div class="row"><button class="btn p fl" data-a="ph-save" id="ph-savebtn">Save photo</button><button class="btn fl" data-a="ph-pick">Choose another</button></div>
<button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="ph-cancel">Cancel</button>`);
busy=true;show();
cutout().catch(e=>console.error(e)).then(()=>{busy=false;show()})}

function loadImg(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('This file is not a photo that can be opened'))};i.src=u})}

if(!file){file=document.createElement('input');file.type='file';file.accept='image/*';file.style.display='none';document.body.appendChild(file)}
file.addEventListener('change',()=>{const f=file.files&&file.files[0];if(!f)return;
if(!/^image\//.test(f.type)){toast('Choose a photo',true);return}
loadImg(f).then(img=>{const w=img.naturalWidth,h=img.naturalHeight,s=Math.min(w,h),sx=(w-s)/2,sy=(h-s)*0.2,o=Math.min(s,HD);
hd=cv(o,o);const x=hd.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o,o);x.imageSmoothingQuality='high';x.drawImage(img,sx,sy,s,s,0,0,o,o);
pv=cv(PV,PV);const px=pv.getContext('2d');px.imageSmoothingQuality='high';px.drawImage(hd,0,0,PV,PV);preview()}).catch(e=>toast(e.message||'Could not open the photo',true))});

document.addEventListener('change',e=>{if(e.target&&e.target.id==='ph-bg')show()});

function patch(id){
const o=document.getElementById('ov'),s=stu(id);if(!o||!s)return;
const a=o.querySelector('.av.lg');if(!a)return;
if(s.photo){const im=document.createElement('img');im.className='ph-av';im.alt='';im.src=s.photo;a.replaceWith(im)}
const box_=(o.querySelector('.fl .mt2')||{}).parentElement;if(!box_)return;
const b=document.createElement('div');b.className='ph-btns';
b.innerHTML=`<button type="button" class="btn s" data-a="ph-pick" data-id="${id}">${s.photo?'Change photo':'Add photo'}</button>${s.photo_hd?`<button type="button" class="btn s" data-a="ph-hd" data-id="${id}">Download HD</button>`:''}${s.photo?`<button type="button" class="btn s g" data-a="ph-del" data-id="${id}">Remove</button>`:''}`;
box_.appendChild(b)}
const _ss=stuSheet;
stuSheet=function(id){const r=_ss(id);try{patch(id)}catch(e){console.error(e)}return r};

async function save(){
const bg=document.getElementById('ph-bg'),on=!bg||bg.checked,btn=document.getElementById('ph-savebtn');
if(btn){btn.disabled=true;btn.textContent='Saving…'}
try{await sleep(30);
const fin=on&&mask?paint(hd,mask,PV):hd;
const t=cv(TH,TH),tx=t.getContext('2d');tx.imageSmoothingQuality='high';tx.drawImage(fin,0,0,TH,TH);
const thumb=t.toDataURL('image/jpeg',0.88);
const blob=await new Promise(ok=>fin.toBlob(ok,'image/jpeg',0.92));
if(!blob)throw new Error('Could not prepare the photo');
const path=pid+'.jpg',up=await sb.storage.from(BUCKET).upload(path,blob,{upsert:true,contentType:'image/jpeg'});
if(up&&up.error)throw up.error;
await must(sb.from('students').update({photo:thumb,photo_hd:path}).eq('id',pid));
await reload('students');S.audit=null;redraw();stuSheet(pid);toast('Photo saved')}
catch(e){console.error(e);if(btn){btn.disabled=false;btn.textContent='Save photo'}toast(errText(e),true)}}

/* show the photo instead of the initials in student lists */
let lq=false;
function lists(){lq=false;try{document.querySelectorAll('[data-a="stu"][data-id] .av').forEach(a=>{const r=a.closest('[data-a="stu"]'),s=r&&stu(r.dataset.id);if(!s||!s.photo)return;
const im=document.createElement('img');im.className='ph-av ph-li';im.alt='';im.src=s.photo;const w=a.offsetWidth||44;im.style.width=im.style.height=w+'px';im.style.borderRadius='50%';a.replaceWith(im)})}catch(e){console.error(e)}}
new MutationObserver(()=>{if(!lq){lq=true;requestAnimationFrame(lists)}}).observe(document.body,{childList:true,subtree:true});
lists();

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='ph-')return;e.stopImmediatePropagation();
if(a==='ph-pick'){if(t.dataset.id)pid=t.dataset.id;if(!pid)return;file.value='';return file.click()}
if(a==='ph-cancel'){closeSheet();return stuSheet(pid)}
if(a==='ph-save'){if(!pv)return;if(busy)return toast('Still removing the background, please wait a moment');return save()}
if(a==='ph-hd'){const id=t.dataset.id,s=stu(id)||{};return guard(async()=>{const r=await sb.storage.from(BUCKET).createSignedUrl(s.photo_hd||id+'.jpg',120,{download:(s.name||'student').replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-')+'.jpg'});
if(r.error||!r.data)throw r.error||new Error('Could not get the HD photo');const l=document.createElement('a');l.href=r.data.signedUrl;l.rel='noopener';document.body.appendChild(l);l.click();l.remove()})}
if(a==='ph-del'){pid=t.dataset.id;return ask('Remove photo?','The student photo will be removed from the profile and the report book.','Remove').then(ok=>ok&&guard(async()=>{try{await sb.storage.from(BUCKET).remove([pid+'.jpg'])}catch(e){console.error(e)}await must(sb.from('students').update({photo:null,photo_hd:null}).eq('id',pid));await reload('students');S.audit=null;redraw();stuSheet(pid);toast('Photo removed')}))}
},true);
})();
