/* Admin Home and Teachers tab: the number cards are tappable. They open the matching tab and show the matching people. */
(function(){
const st=document.createElement('style');
st.textContent='.hg{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}.hg:active{transform:scale(.98)}.hg:focus-visible{outline:2px solid #D6191F;outline-offset:2px}.tfbar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px}';
document.head.appendChild(st);
const MAP=[['Active teachers','t:all'],['Signed in today','t:in'],['Not signed in','t:out'],['On leave','t:leave'],['Salaries to pay','t:pay'],['Parent accounts','p:all'],['Pending registrations','p:pend'],['Default passwords','p:attn'],['Families with unpaid fees','fees']];
const LBL={in:'Signed in today',out:'Not signed in',leave:'On leave',pay:'Salaries to pay'};
const keyOf=c=>{const l=(c.querySelector('.l')||{}).textContent||'';const m=MAP.find(([t])=>l.indexOf(t)===0);return m&&m[1]};
function mark(){if(typeof tab==='undefined'||!me||!isAdmin())return;
  if(tab!=='home'&&tab!=='teachers'){if(ui.tfil)ui.tfil='';return}
  document.querySelectorAll('#pg .card').forEach(c=>{if(c.classList.contains('hg')||c.classList.contains('kpi-go')||!c.querySelector(':scope>.kpi'))return;const k=keyOf(c);if(!k)return;
    c.classList.add('hg');c.dataset.hg=k;c.setAttribute('role','button');c.tabIndex=0});
  if(tab==='teachers')filt()}
function match(uid,f){const d=TA.mvDay(),m=d.slice(0,7),s=TA.dayState(uid,d).k;
  if(f==='in')return s==='present'||s==='late';if(f==='out')return s==='wait'||s==='absent';if(f==='leave')return s==='leave';
  if(f==='pay'){const x=SAL.salOf(uid,m);return !!(x&&!x.paid_on)}return true}
function filt(){const f=ui.tfil,list=document.querySelector('#pg .card.pad0'),bar=document.getElementById('tfbar');
  if(!list)return;if(!f||f==='all'){if(bar)bar.remove();list.querySelectorAll('[data-a=t-open]').forEach(b=>b.style.display='');return}
  if(list.dataset.tf===f&&bar)return;list.dataset.tf=f;let n=0;
  list.querySelectorAll('[data-a=t-open]').forEach(b=>{const p=profOf(b.dataset.id),ok=p&&p.active&&match(b.dataset.id,f);b.style.display=ok?'':'none';if(ok)n++});
  const html=`<div class="tfbar" id="tfbar"><span class="sm"><b>${LBL[f]}</b> · ${n} teacher${n===1?'':'s'}</span><button type="button" class="btn s" data-tfclear>Show all</button></div>`;
  if(bar)bar.outerHTML=html;else list.insertAdjacentHTML('beforebegin',html);
  if(!n)list.insertAdjacentHTML('afterbegin','<p class="mut sm" style="padding:16px;text-align:center" data-tfnone>Nobody in this group.</p>')}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});
const goTab=to=>{const b=document.createElement('button');b.dataset.a='tab';b.dataset.t=to;b.style.display='none';document.body.appendChild(b);b.click();b.remove()};
const later=fn=>setTimeout(fn,80);
const scrollTo=el=>{if(el)el.scrollIntoView({behavior:'smooth',block:'start'})};
function act(c){const k=c.dataset.hg;
  if(k.startsWith('t:')){ui.tfil=k.slice(2);if(tab==='teachers'){redraw();}else goTab('teachers');return later(()=>scrollTo(document.getElementById('tfbar')||document.querySelector('#pg .card.pad0')))}
  if(k==='p:all'||k==='p:attn'){ui.pf=k==='p:attn'?'attention':'all';ui.pq='';goTab('parents');return later(()=>scrollTo(document.getElementById('plist')))}
  if(k==='p:pend'){if(!(parseInt((c.querySelector('.v')||{}).textContent,10)>0))return toast('No pending registrations');goTab('parents');return later(()=>scrollTo([...document.querySelectorAll('#pg h2')].find(h=>h.textContent.indexOf('Pending registrations')>=0)))}
  if(k==='fees'){goTab('fees')}}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-tfclear]')){e.stopImmediatePropagation();ui.tfil='';return redraw()}
  const c=e.target.closest('.hg');if(!c)return;e.stopImmediatePropagation();act(c)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const c=e.target.closest&&e.target.closest('.hg');if(!c)return;e.preventDefault();act(c)},true);
})();
