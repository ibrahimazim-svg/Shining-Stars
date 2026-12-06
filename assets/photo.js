/* Student photo: staff (admin and teachers) add, change or remove a student photo from the student profile. The photo is cropped square and its plain background is made white. It shows on the profile and on the report book cover. Loaded after staff2.js. */
(function(){
const st=document.createElement('style');
st.textContent=`.ph-av{width:64px;height:64px;border-radius:16px;object-fit:cover;background:#fff;border:1px solid #ddd;flex:none}
.ph-btns{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}
.ph-prev{display:block;width:260px;max-width:100%;aspect-ratio:1;margin:12px auto;border-radius:18px;border:1px solid #ddd;background:#fff}`;
document.head.appendChild(st);
const SZ=360;
let file=null,raw=null,out='',pid=null;

/* make the plain background white: grow from the photo edges over pixels that look like the wall behind the child */
function whiten(c){
const w=c.width,h=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,w,h),d=im.data,N=w*h;
let r=0,g=0,b=0,n=0;const ring=3;
for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){if(y<ring||y>=h-ring||xx<ring||xx>=w-ring){const i=(y*w+xx)*4;r+=d[i];g+=d[i+1];b+=d[i+2];n++}}
r/=n;g/=n;b/=n;
const far=(i,R,G,B)=>Math.abs(d[i]-R)+Math.abs(d[i+1]-G)+Math.abs(d[i+2]-B);
const m=new Uint8Array(N),stack=new Int32Array(N);let sp=0;
const push=p=>{if(!m[p]){m[p]=1;stack[sp++]=p}};
for(let xx=0;xx<w;xx++){for(const p of[xx,(h-1)*w+xx]){if(far(p*4,r,g,b)<150)push(p)}}
for(let y=0;y<h;y++){for(const p of[y*w,y*w+w-1]){if(far(p*4,r,g,b)<150)push(p)}}
while(sp){const p=stack[--sp],px=p%w,py=(p-px)/w,i=p*4;
const nb=[px>0?p-1:-1,px<w-1?p+1:-1,py>0?p-w:-1,py<h-1?p+w:-1];
for(const q of nb){if(q<0||m[q])continue;const j=q*4;
if(far(j,r,g,b)<150&&Math.abs(d[j]-d[i])+Math.abs(d[j+1]-d[i+1])+Math.abs(d[j+2]-d[i+2])<40){m[q]=1;stack[sp++]=q}}}
let cnt=0;for(let p=0;p<N;p++)cnt+=m[p];
if(cnt<N*0.03||cnt>N*0.9)return false;
/* grow the mask by 2 px, then soften the edge */
let a=m;
for(let k=0;k<2;k++){const t=new Uint8Array(a);for(let y=1;y<h-1;y++)for(let xx=1;xx<w-1;xx++){const p=y*w+xx;if(!a[p]&&(a[p-1]||a[p+1]||a[p-w]||a[p+w]))t[p]=1}a=t}
const f=new Float32Array(N);
for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let s=0,c2=0;for(let dy=-2;dy<=2;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-2;dx<=2;dx++){const x2=xx+dx;if(x2<0||x2>=w)continue;s+=a[yy*w+x2];c2++}}f[y*w+xx]=s/c2}
for(let p=0;p<N;p++){const k=f[p];if(k>0){const i=p*4;d[i]=d[i]+(255-d[i])*k;d[i+1]=d[i+1]+(255-d[i+1])*k;d[i+2]=d[i+2]+(255-d[i+2])*k}}
x.putImageData(im,0,0);return true}

function render(){
const bg=document.getElementById('ph-bg'),img=document.getElementById('ph-prev'),note=document.getElementById('ph-note');if(!img||!raw)return;
const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');x.drawImage(raw,0,0);
let ok=true;if(!bg||bg.checked)ok=whiten(c);
if(note)note.textContent=ok?'':'Could not find a plain background in this photo, so it is kept as taken. A plain wall behind the child works best.';
out=c.toDataURL('image/jpeg',0.86);img.src=out}

function preview(){
const s=stu(pid)||{};
openSheet(`<h2>Student photo</h2><p class="mut sm mt2 wrap" dir="auto">${esc(s.name||'')}</p>
<img class="ph-prev" id="ph-prev" alt="">
<label class="row nw" style="gap:10px;margin:6px 0"><input type="checkbox" id="ph-bg" checked style="width:auto;min-height:0"><span>White background</span></label>
<p class="sm mut" id="ph-note" style="min-height:18px;margin:4px 0 10px"></p>
<div class="row"><button class="btn p fl" data-a="ph-save">Save photo</button><button class="btn fl" data-a="ph-pick">Choose another</button></div>
<button class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="ph-cancel">Cancel</button>`);
render()}

function loadImg(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('This file is not a photo that can be opened'))};i.src=u})}

if(!file){file=document.createElement('input');file.type='file';file.accept='image/*';file.style.display='none';document.body.appendChild(file)}
file.addEventListener('change',()=>{const f=file.files&&file.files[0];if(!f)return;
if(!/^image\//.test(f.type)){toast('Choose a photo',true);return}
loadImg(f).then(img=>{const w=img.naturalWidth,h=img.naturalHeight,s=Math.min(w,h),sx=(w-s)/2,sy=(h-s)*0.2;
raw=document.createElement('canvas');raw.width=raw.height=SZ;const x=raw.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,SZ,SZ);x.drawImage(img,sx,sy,s,s,0,0,SZ,SZ);preview()}).catch(e=>toast(e.message||'Could not open the photo',true))});

document.addEventListener('change',e=>{if(e.target&&e.target.id==='ph-bg')render()});

function patch(id){
const o=document.getElementById('ov'),s=stu(id);if(!o||!s)return;
const a=o.querySelector('.av.lg');if(!a)return;
if(s.photo){const im=document.createElement('img');im.className='ph-av';im.alt='';im.src=s.photo;a.replaceWith(im)}
const box=(o.querySelector('.fl .mt2')||{}).parentElement;if(!box)return;
const b=document.createElement('div');b.className='ph-btns';
b.innerHTML=`<button type="button" class="btn s" data-a="ph-pick" data-id="${id}">${s.photo?'Change photo':'Add photo'}</button>${s.photo?`<button type="button" class="btn s g" data-a="ph-del" data-id="${id}">Remove</button>`:''}`;
box.appendChild(b)}
const _ss=stuSheet;
stuSheet=function(id){const r=_ss(id);try{patch(id)}catch(e){console.error(e)}return r};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='ph-')return;e.stopImmediatePropagation();
if(a==='ph-pick'){if(t.dataset.id)pid=t.dataset.id;if(!pid)return;file.value='';return file.click()}
if(a==='ph-cancel'){closeSheet();return stuSheet(pid)}
if(a==='ph-save'){if(!out)return;return guard(async()=>{await must(sb.from('students').update({photo:out}).eq('id',pid));await reload('students');S.audit=null;redraw();stuSheet(pid);toast('Photo saved')})}
if(a==='ph-del'){pid=t.dataset.id;return ask('Remove photo?','The student photo will be removed from the profile and the report book.','Remove').then(ok=>ok&&guard(async()=>{await must(sb.from('students').update({photo:null}).eq('id',pid));await reload('students');S.audit=null;redraw();stuSheet(pid);toast('Photo removed')}))}
},true);
})();
