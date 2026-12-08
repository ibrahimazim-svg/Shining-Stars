/* Staff photos: a teacher can add or change their own photo (tap the round photo on Home); the admin can add, change or remove any staff photo from the Staff and Teachers sheets. Photos show in the Teachers and Staff lists. Needs profiles.photo and the set_staff_photo function. Loaded after teacherhome.js. */
(function(){
if(typeof isAdmin!=='function'||typeof profOf!=='function')return;
const st=document.createElement('style');
st.textContent=`.spav{flex:none;border:0;padding:0;background:none;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent;border-radius:50%}
.spav .av,.spav img{width:100%;height:100%;font-size:calc(var(--s,64px)*.34)}
.spav img{border-radius:50%;object-fit:cover;object-position:50% 22%;display:block;border:2px solid var(--brand);background:#fff}
.spav .cam{position:absolute;right:-2px;bottom:-2px;width:22px;height:22px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;border:2px solid var(--sf)}
img.sp-li{border-radius:50%;object-fit:cover;object-position:50% 22%;flex:none;display:block;border:1px solid var(--line);background:#fff}
.sp-row{display:flex;align-items:center;gap:12px;margin:10px 0 4px}.sp-row .spav{width:64px;height:64px;--s:64px}`;
document.head.appendChild(st);
const who=uid=>uid===me.user_id?me:profOf(uid)||{};
const photoOf=uid=>(who(uid).photo)||'';
function avatar(uid,size){const p=who(uid),s=size||64,ph=p.photo;
 return`<button type="button" class="spav" style="width:${s}px;height:${s}px;--s:${s}px" data-a="sp-pick" data-id="${uid}" aria-label="Staff photo">${ph?`<img src="${ph}" alt="">`:`<div class="av" aria-hidden="true" style="width:100%;height:100%">${esc(initials(p.full_name||p.email||''))}</div>`}<span class="cam">${ic('edit',12)}</span></button>`}
window.SPH={avatar,photoOf};
const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.style.display='none';inp.id='sp-file';document.body.appendChild(inp);let target=null;
function square(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);const S0=Math.min(i.width,i.height),c=document.createElement('canvas');c.width=c.height=480;
 const sx=(i.width-S0)/2,sy=Math.max(0,Math.min(i.height-S0,(i.height-S0)*.3));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,480,480);x.imageSmoothingQuality='high';x.drawImage(i,sx,sy,S0,S0,0,0,480,480);ok(c.toDataURL('image/jpeg',.85))};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('This file is not a photo that can be opened'))};i.src=u})}
async function save(uid,data){await must(sb.rpc('set_staff_photo',{p_user:uid,p_photo:data||''}));const p=who(uid);p.photo=data||null;if(uid===me.user_id)me.photo=data||null;}
function refresh(){try{redraw()}catch(e){}decorate();const r=document.querySelector('#ov .sp-row');if(r)r.outerHTML=rowHtml(r.dataset.id)}
inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0],uid=target;inp.value='';if(!f||!uid)return;if(!/^image\//.test(f.type))return toast('Choose a photo',true);
 guard(async()=>{const d=await square(f);await save(uid,d);refresh();toast('Photo saved')})});
const rowHtml=uid=>`<div class="sp-row" data-id="${uid}">${avatar(uid,64)}<div class="fl"><div class="sm mut">Staff photo</div><div class="row mt2"><button type="button" class="btn s" data-a="sp-pick" data-id="${uid}">${photoOf(uid)?'Change photo':'Add photo'}</button>${photoOf(uid)?`<button type="button" class="btn s g" data-a="sp-del" data-id="${uid}">Remove</button>`:''}</div></div></div>`;
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a="sp-pick"],[data-a="sp-del"]');if(!t)return;e.stopImmediatePropagation();e.preventDefault();const uid=t.dataset.id;
 if(!isAdmin()&&uid!==me.user_id)return toast('You can only change your own photo',true);
 if(t.dataset.a==='sp-pick'){target=uid;return inp.click()}
 guard(async()=>{await save(uid,'');refresh();toast('Photo removed')})},true);
function decorate(){try{
 if(isAdmin()){
  document.querySelectorAll('#pg [data-a="t-open"] .av,#pg .li > .av').forEach(a=>{const host=a.parentElement,b=host&&host.querySelector('.fl b,.fl h2');if(!b||a.closest('.sp-row'))return;
   const n=(b.textContent||'').trim(),p=(S.profiles||[]).find(x=>x.photo&&(x.full_name===n||x.email===n));if(!p)return;
   const im=document.createElement('img');im.className='sp-li';im.alt='';im.src=p.photo;const w=a.offsetWidth||42;im.style.width=im.style.height=w+'px';a.replaceWith(im)});
  const ov=document.getElementById('ov');if(ov&&!ov.querySelector('.sp-row')){const e=ov.querySelector('[data-a="staff-edit"][data-id],form[data-s="staff-edit"][data-id]');
   if(e){const id=e.dataset.id,p=profOf(id);if(p&&p.role!=='parent'){const h=ov.querySelector('h2');if(h)h.insertAdjacentHTML('afterend',rowHtml(id))}}}}
 }catch(x){console.error(x)}}
let q=false;new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(()=>{q=false;decorate()})}}).observe(document.body,{childList:true,subtree:true});decorate();
})();
