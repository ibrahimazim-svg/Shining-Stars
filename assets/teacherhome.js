/* Teacher Home: the "My attendance today" card stays as it is. Under it, three bars like the admin and parent portals: Students attendance, Lesson plan, Check lists. The academic calendar, My salary and Recent announcements cards are removed. The teacher's own photo sits beside the greeting. Loaded last (before staffphoto.js). */
(function(){
if(typeof isAdmin!=='function')return;
const st=document.createElement('style');
st.textContent=`.th .card{position:relative;border:1px solid transparent!important;background:linear-gradient(var(--sf),var(--sf)) padding-box,linear-gradient(150deg,#eab4b6 0%,#d0777b 30%,#b4484d 65%,#d27f83 100%) border-box!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -1px 3px rgba(180,72,77,.08),0 2px 0 #b5565b,0 8px 14px -9px rgba(180,72,77,.35)!important;margin-bottom:14px}
.th .card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(118deg,rgba(255,255,255,.2) 0%,rgba(255,255,255,.07) 26%,rgba(255,255,255,0) 44%),linear-gradient(180deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,0) 38%)}
.th button.card{display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;align-items:center;gap:12px;-webkit-tap-highlight-color:transparent;transition:transform .12s}.th button.card:active{transform:scale(.985)}
.th .ab .v{font-size:22px;font-weight:700;line-height:1.2}.th .ab .l{margin-top:2px}.th .ab .l b{font-weight:700}.th .ab .bar2{margin-top:8px}.th .ab .fl{min-width:0}
.thh{display:flex;align-items:center;gap:14px;margin:6px 0 14px}.thh h1{margin:0}.thh p{margin:2px 0 0;color:var(--mut)}`;
document.head.appendChild(st);
const bar=(t,icon,cls,big,small,extra)=>`<button class="card ab" data-a="tab" data-t="${t}"><div class="chip ${cls||''}" style="flex:none">${icon}</div><div class="fl"><div class="v">${big}</div><div class="l mut sm wrap">${small}</div>${extra||''}</div><span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
const _h=vHome;
vHome=function(){const h=_h();if(isAdmin())return h;
 const t=document.createElement('template');t.innerHTML=h;const keep=[];
 t.content.querySelectorAll('.card').forEach(c=>{const x=c.querySelector('h2'),s=x?x.textContent:'';if(/My attendance today/.test(s))keep.push(['att',c.outerHTML]);else if(/My class/.test(s))keep.push(['cls',c.outerHTML])});
 const att=(keep.find(k=>k[0]==='att')||[])[1]||'',cls=(keep.find(k=>k[0]==='cls')||[])[1]||'';
 const d=today(),a=active(),rows=S.att[d]||[],c=k=>rows.filter(x=>x.status===k).length,marked=rows.filter(x=>stu(x.student_id)&&stu(x.student_id).status==='active').length,un=Math.max(0,a.length-marked);
 const lp=S.lp||[],n=s=>lp.filter(p=>p.status===s).length,dr=lp.length-n('approved')-n('pending')-n('rejected');
 const items=(S.items||[]).filter(i=>i.active!==false),ids=new Set(a.map(s=>s.id)),done=(S.marks||[]).filter(m=>m.done&&ids.has(m.student_id)&&items.some(i=>i.id===m.item_id)).length,tot=a.length*items.length,pct=tot?Math.round(done/tot*100):0;
 const nm=(me.full_name||'there').split(' ')[0],ph=window.SPH?window.SPH.avatar(me.user_id,64):'';
 return`<div class="thh">${ph}<div><h1>Assalaam Alaikum, ${esc(nm)}</h1><p>${esc(new Date().toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</p></div></div>`+att+
 `<div class="th">`+
 bar('attendance',ic('check',22),'ok',a.length+' student'+(a.length===1?'':'s'),`<b>Students attendance</b> · Today: ${c('present')} present · ${c('absent')} absent · ${c('late')} late${un?' · '+un+' not marked':''}`,`<div class="bar2"><i style="width:${a.length?Math.round(marked/a.length*100):0}%"></i></div>`)+
 bar('lessons',ic('book',22),n('rejected')?'warn':'info',lp.length+' lesson plan'+(lp.length===1?'':'s'),`<b>Lesson plan</b> · ${n('approved')} approved · ${n('pending')} waiting${n('rejected')?' · '+n('rejected')+' returned':''}${dr?' · '+dr+' draft':''}`)+
 bar('checklist',ic('list',22),'info',pct+'%',`<b>Check lists</b> · ${items.length} goal${items.length===1?'':'s'} · ${done} of ${tot} marked done`,`<div class="bar2"><i style="width:${pct}%"></i></div>`)+
 `</div>`+cls};
if(me&&typeof draw==='function')draw();
})();
