/* Parents tab: the four number cards are tappable and jump to the matching list. */
(function(){
const st=document.createElement('style');
st.textContent='.kpi-go{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}.kpi-go:active{transform:scale(.98)}.kpi-go:focus-visible{outline:2px solid var(--pri,#D6191F);outline-offset:2px}';
document.head.appendChild(st);
const KEYS=[['Parent accounts','all'],['Pending registrations','pend'],['Need attention','attn'],['Students without login','nologin']];
const keyOf=c=>{const l=(c.querySelector('.l')||{}).textContent||'';const k=KEYS.find(([t])=>l.indexOf(t)===0);return k&&k[1]};
function mark(){if(typeof tab==='undefined'||tab!=='parents')return;document.querySelectorAll('#pg .card').forEach(c=>{if(c.classList.contains('kpi-go')||!c.querySelector(':scope>.kpi'))return;const k=keyOf(c);if(!k)return;
  c.classList.add('kpi-go');c.dataset.kg=k;c.setAttribute('role','button');c.tabIndex=0})}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});mark();
const goTo=el=>{if(el)el.scrollIntoView({behavior:'smooth',block:'start'})};
const h2=txt=>[...document.querySelectorAll('#pg h2')].find(h=>h.textContent.indexOf(txt)>=0);
function act(c){const k=c.dataset.kg;
  if(k==='all'||k==='attn'){ui.pf=k==='attn'?'attention':'all';ui.pq='';redraw();setTimeout(()=>goTo($('plist')||h2('Parent accounts')),60);return}
  if(k==='pend'){const h=h2('Pending registrations');return h?goTo(h):toast('No pending registrations')}
  if(k==='nologin'){const h=h2('without a parent login');return h?goTo(h):toast('Every student has a parent login')}}
document.addEventListener('click',e=>{const c=e.target.closest('.kpi-go');if(!c)return;e.stopImmediatePropagation();act(c)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const c=e.target.closest&&e.target.closest('.kpi-go');if(!c)return;e.preventDefault();act(c)},true);
})();
