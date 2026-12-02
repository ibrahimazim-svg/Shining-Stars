/* Both portals: Assalaam Alaikum greeting, logo header and footer. Loaded after homebanner.js. */
(function(){
const st=document.createElement('style');
st.textContent=`.bar{box-shadow:0 8px 18px -16px rgba(0,0,0,.35)}.bar .brand img{width:44px;height:44px;border-radius:12px}.bar .brand b{font-size:14px}
.ftr{margin-top:28px;padding:20px 12px 8px;border-top:1px solid var(--line);text-align:center;color:var(--mut);font-size:12px;line-height:1.5}
.ftr img{display:block;width:48px;height:48px;margin:0 auto 8px;border-radius:13px;background:#fff;border:1px solid var(--line);padding:3px;object-fit:contain}.ftr b{display:block;color:var(--ink);font-size:13px}`;
document.head.appendChild(st);
const staff=typeof isAdmin==='function';
const portal=()=>staff?(isAdmin()?'Admin Portal':'Teacher Portal'):'Parent Portal';
const foot=()=>`<footer class="ftr"><img src="${LOGO}" alt="Shining Stars Pre-school"><b>Shining Stars Pre-school</b>${portal()} · © ${new Date().getFullYear()}</footer>`;
const first=()=>esc(((me&&me.full_name)||'').trim().split(/\s+/)[0]);
const _vh=vHome;
vHome=function(){const h=_vh();
  if(staff)return h.replace(/<h1>Hello, /,'<h1>Assalaam Alaikum, ');
  const n=first();return`<div class="head"><div><h1>Assalaam Alaikum${n?', '+n:''}</h1><p>${esc(new Date().toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</p></div></div>`+h};
const _pg=page;page=function(){return _pg()+foot()};
if(me&&typeof draw==='function')draw();
})();
