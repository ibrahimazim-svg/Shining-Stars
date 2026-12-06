/* Student photos everywhere: wherever a student's name is shown with a round initials badge (lists, profiles, attendance, fees, checklist, parent home and account), the badge becomes the student's photo. Works for admin, teacher and parent. Staff and parent badges (no matching student) are left alone. */
(function(){
const st=document.createElement('style');
st.textContent=`img.ph-sa{border-radius:50%;object-fit:cover;object-position:50% 22%;background:#fff;border:1px solid rgba(0,0,0,.12);flex:none;display:block}
.hero img.ph-sa{border:2px solid rgba(255,255,255,.7)}`;
document.head.appendChild(st);
const norm=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase();
function students(){
 try{if(typeof S!=='undefined'&&S&&Array.isArray(S.students))return S.students}catch(e){}
 try{if(typeof P!=='undefined'&&P&&Array.isArray(P.kids))return P.kids}catch(e){}
 return[]}
function lookup(){const m=new Map(),dup=new Set();
 for(const s of students()){const k=norm(s.name);if(!k)continue;if(m.has(k)){dup.add(k);continue}m.set(k,s.photo||'')}
 dup.forEach(k=>m.delete(k));return m}
function run(){
 q=false;
 try{
  const els=document.querySelectorAll('.av');if(!els.length)return;
  const m=lookup();if(!m.size)return;
  els.forEach(a=>{
   if(a.closest('.rb2,.cvh'))return;
   const host=a.parentElement;if(!host)return;
   const n=host.querySelector('.fl b, .fl h1, .fl h2, .fl .b, b.fl');if(!n)return;
   const p=m.get(norm(n.textContent));if(!p)return;
   const im=document.createElement('img');im.className='ph-sa'+(a.classList.contains('lg')?' lg':'');im.alt='';im.src=p;
   const w=a.offsetWidth||(a.classList.contains('lg')?60:42);im.style.width=im.style.height=w+'px';
   a.replaceWith(im)});
  /* photos from the older list/sheet code: same fit */
  document.querySelectorAll('img.ph-av').forEach(i=>{i.style.objectFit='cover';i.style.objectPosition='50% 22%'});
 }catch(e){console.error(e)}}
let q=false;
new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(run)}}).observe(document.body,{childList:true,subtree:true});
run();
})();
