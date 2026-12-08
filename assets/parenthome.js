/* Parent portal: glossy red 3D bars (cards), no Student information or Announcements cards on Home, bell icon beside the refresh clock for announcements. Loaded last. */
(function(){
const st=document.createElement('style');
st.textContent=`.card{position:relative;border:2px solid transparent!important;background:linear-gradient(var(--sf),var(--sf)) padding-box,linear-gradient(150deg,#ff8a8a 0%,#e5282e 28%,#b3121a 62%,#e84a50 100%) border-box!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -2px 6px rgba(214,25,31,.12),0 4px 0 #8E0E14,0 12px 20px -8px rgba(214,25,31,.55)!important;margin-bottom:18px}
.card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(118deg,rgba(255,255,255,.34) 0%,rgba(255,255,255,.12) 26%,rgba(255,255,255,0) 44%),linear-gradient(180deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,0) 38%)}
.card.hero{background:linear-gradient(150deg,#f0393f 0%,#D6191F 40%,#8E0E14 100%) padding-box,linear-gradient(150deg,#ffb0b0 0%,#e5282e 30%,#8E0E14 70%,#ff6a70 100%) border-box!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.55),inset 0 -3px 8px rgba(0,0,0,.25),0 4px 0 #6d0a0f,0 14px 22px -8px rgba(214,25,31,.7)!important}
.card.hero::after{background:linear-gradient(118deg,rgba(255,255,255,.42) 0%,rgba(255,255,255,.14) 30%,rgba(255,255,255,0) 50%),linear-gradient(180deg,rgba(255,255,255,.25) 0%,rgba(255,255,255,0) 45%)}
.grid>.card{margin-bottom:4px}
.bar .bell{position:relative}.bar .bell .nb{position:absolute;top:-5px;inset-inline-end:-5px;background:var(--brand);color:#fff;border-radius:99px;font-size:10px;font-weight:700;min-width:17px;line-height:17px;padding:0 4px;text-align:center;border:2px solid var(--sf)}`;
document.head.appendChild(st);
const KEY='ss_ann_seen';
const seen=()=>{try{return localStorage.getItem(KEY)||''}catch(e){return''}};
const mark=()=>{try{const m=(P.ann||[]).reduce((a,x)=>String(x.created_at)>a?String(x.created_at):a,'');if(m)localStorage.setItem(KEY,m)}catch(e){}};
const fresh=()=>{const s=seen();return(P.ann||[]).filter(a=>!s||String(a.created_at)>s).length};
const _vh=vHome;
vHome=function(){const h=_vh(),t=document.createElement('template');t.innerHTML=h;
 t.content.querySelectorAll('.card').forEach(c=>{const x=c.querySelector('h2');const s=x?x.textContent:'';if(/Student information|Announcements/.test(s))c.remove()});
 return t.innerHTML};
const bell=()=>{const n=fresh();return`<button class="btn s bell" data-a="tab" data-t="inbox" data-b="a" aria-label="Announcements">${ic('bell',18)}${n?`<i class="nb">${n>9?'9+':n}</i>`:''}</button>`};
const addBell=()=>{const b=document.querySelector('.bar [data-a=refresh]');if(!b)return;document.querySelectorAll('.bar .bell').forEach(x=>x.remove());b.insertAdjacentHTML('beforebegin',bell())};
const _d=draw;draw=function(){_d.apply(this,arguments);if(tab==='inbox'&&pui.inbox==='a')mark();addBell()};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.bell');if(t){mark();setTimeout(addBell,0)}},true);
if(typeof P!=='undefined'&&P.kids&&document.querySelector('.bar'))addBell();
})();
