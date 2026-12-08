/* Admin Home, same look as the parent portal: three big glossy red bars (Students with today's attendance, Teachers with sign-ins today, Parents with default passwords), then the academic calendar and upcoming events. Teachers keep their own Home. Loaded last. */
(function(){
if(typeof isAdmin!=='function'||typeof CAL==='undefined')return;
const st=document.createElement('style');
st.textContent=`.ah .card{position:relative;border:2px solid transparent!important;background:linear-gradient(var(--sf),var(--sf)) padding-box,linear-gradient(150deg,#ff8a8a 0%,#e5282e 28%,#b3121a 62%,#e84a50 100%) border-box!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -2px 6px rgba(214,25,31,.12),0 4px 0 #8E0E14,0 12px 20px -8px rgba(214,25,31,.55)!important;margin-bottom:18px}
.ah .card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(118deg,rgba(255,255,255,.34) 0%,rgba(255,255,255,.12) 26%,rgba(255,255,255,0) 44%),linear-gradient(180deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,0) 38%)}
.ah button.card{display:flex;width:100%;text-align:start;cursor:pointer;color:inherit;font:inherit;align-items:center;gap:12px;-webkit-tap-highlight-color:transparent;transition:transform .12s}.ah button.card:active{transform:scale(.985)}
.ah .ab .v{font-size:22px;font-weight:700;line-height:1.2}.ah .ab .l{margin-top:2px}.ah .ab .l b{font-weight:700}
.ah .ab .bar2{margin-top:8px}.ah .ab .fl{min-width:0}`;
document.head.appendChild(st);
const bar=(t,icon,cls,big,small,extra)=>`<button class="card ab" data-a="tab" data-t="${t}"><div class="chip ${cls||''}" style="flex:none">${icon}</div><div class="fl"><div class="v">${big}</div><div class="l mut sm wrap">${small}</div>${extra||''}</div><span class="mut" style="flex:none">${ic('chev',20)}</span></button>`;
const _h=vHome;
vHome=function(){if(!isAdmin())return _h();
 const t=today(),a=active(),att=S.att[t]||[],c=k=>att.filter(x=>x.status===k).length,
  marked=att.filter(x=>stu(x.student_id)&&stu(x.student_id).status==='active').length,un=Math.max(0,a.length-marked),
  d=TA.mvDay(),ts=TA.teachers(),ss=ts.map(x=>TA.dayState(x.user_id,d)),n=(...k)=>ss.filter(s=>k.includes(s.k)).length,
  ps=S.profiles.filter(p=>p.role==='parent'&&p.active),dp=ps.filter(p=>p.must_change_password).length,
  pend=S.students.filter(s=>s.status==='pending').length,
  req=S.reqs.filter(r=>r.status==='pending').length+S.resets.filter(r=>r.status==='pending').length,apps=S.apps.filter(x=>x.status==='new').length;
 const {d:cd,t:tm}=CAL.status(t),ups=CAL.upcoming(t,5),prog=tm?Math.round(CAL.count(tm.from,t<tm.to?t:tm.to)/CAL.count(tm.from,tm.to)*100):null;
 const need=[[pend,'pending registration'],[req,'pending request'],[apps,'new application']].filter(x=>x[0]);
 return head('Assalaam Alaikum, '+(me.full_name||'there').split(' ')[0],new Date().toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+
 `<div class="ah">`+
 bar('students',ic('users',22),'info',a.length+' student'+(a.length===1?'':'s'),`<b>Students</b> · Attendance today: ${c('present')} present · ${c('absent')} absent · ${c('late')} late${un?' · '+un+' not marked':''}`,`<div class="bar2"><i style="width:${a.length?Math.round(marked/a.length*100):0}%"></i></div>`)+
 bar('teachers',ic('shield',22),'ok',ts.length+' active teacher'+(ts.length===1?'':'s'),`<b>Teachers</b> · Signed in today: ${n('present','late')} of ${ts.length}${n('late')?' · '+n('late')+' late':''}${n('wait','absent')?' · '+n('wait','absent')+' not yet':''}`)+
 bar('parents',ic('key',22),dp?'warn':'ok',ps.length+' parent'+(ps.length===1?'':'s'),`<b>Parents</b> · Default password: ${dp}${dp?' still to change':''}`)+
 (need.length?`<div class="msg info" role="status">${need.map(x=>x[0]+' '+x[1]+(x[0]>1?'s':'')).join(' · ')}</div>`:'')+
 `<div class="card"><div class="ch"><h2>${ic('calendar',18)} Academic calendar</h2>${CAL.badge(cd.type)}</div><p class="sm"><b>Today:</b> ${esc(cd.school===null?'Outside the 2026 calendar':cd.label)}</p>${tm?`<p class="xs mut mt2">${esc(tm.name)} · ${prog}% of school days done</p><div class="bar2 mt2"><i style="width:${prog}%"></i></div>`:`<p class="xs mut mt2">Between terms</p>`}<button class="btn s mt2" data-a="tab" data-t="calendar">Open calendar</button></div>`+
 `<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('calendar',18)} Upcoming events</h2><button class="btn s g" data-a="tab" data-t="calendar">Calendar</button></div>${ups.length?ups.map(e=>CAL.evRow(e,t)).join(''):'<div class="empty"><b>No upcoming events</b></div>'}</div></div>`};
if(me&&typeof draw==='function')draw();
})();
