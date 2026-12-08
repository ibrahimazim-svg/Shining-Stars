/* Admin and teacher Home: every number card and bar is tappable and opens the matching page (students, attendance, fees, requests, applications, calendar). Loaded after homecards.js. */
(function(){
const st=document.createElement('style');
st.textContent='.hk{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}.hk:active{transform:scale(.98)}.hk:focus-visible{outline:2px solid var(--brand);outline-offset:2px}';
document.head.appendChild(st);
const KPI=[['Active students','students'],['Present today','attendance'],['Unpaid this month','fees'],['collected','fees'],['Pending requests','requests'],['New applications','apps']];
const key=c=>{
  const l=(c.querySelector(':scope>.kpi .l')||{}).textContent;
  if(l){const k=KPI.find(([t])=>l.indexOf(t)===0||(t==='collected'&&/ collected$/.test(l.split('·')[0].trim())));return k&&k[1]}
  const h=(c.querySelector(':scope>.ch h2')||{}).textContent||'';
  if(/Attendance today/.test(h))return'attendance';
  if(/Academic calendar/.test(h))return'calendar';
  return null};
function mark(){if(typeof tab==='undefined'||tab!=='home'||typeof me==='undefined'||!me)return;
  document.querySelectorAll('#pg .card').forEach(c=>{if(c.classList.contains('hk')||c.classList.contains('hg')||c.classList.contains('kpi-go'))return;
    const k=key(c);if(!k||(typeof TABS!=='undefined'&&!TABS[me.role].some(t=>t[0]===k)))return;
    c.classList.add('hk');c.dataset.hk=k;c.setAttribute('role','button');c.tabIndex=0})}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});mark();
const goTab=to=>{const b=document.createElement('button');b.dataset.a='tab';b.dataset.t=to;b.style.display='none';document.body.appendChild(b);b.click();b.remove()};
function act(c){const k=c.dataset.hk;
  if(k==='fees'){try{ui.month=today().slice(0,7)}catch(e){}}
  goTab(k);setTimeout(()=>window.scrollTo(0,0),30)}
document.addEventListener('click',e=>{const c=e.target.closest('.hk');if(!c||e.target.closest('button,a,input,select'))return;e.stopImmediatePropagation();act(c)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const c=e.target.closest&&e.target.closest('.hk');if(!c||e.target!==c)return;e.preventDefault();act(c)},true);
})();
