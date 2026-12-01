/* Teacher attendance (sign in / sign out) + working hours. Staff portal extension, loaded after portal.js and calendar.js. */
(function(){
const MV='Indian/Maldives';
const mvDay=()=>new Date().toLocaleDateString('en-CA',{timeZone:MV});
const mvNow=()=>new Date().toLocaleTimeString('en-GB',{timeZone:MV,hour:'2-digit',minute:'2-digit',hour12:false});
const tm=s=>s?new Date(s).toLocaleTimeString('en',{hour:'numeric',minute:'2-digit',timeZone:MV}):'–';
const tin=s=>s?new Date(s).toLocaleTimeString('en-GB',{timeZone:MV,hour:'2-digit',minute:'2-digit',hour12:false}):'';
const hm=s=>String(s||'').slice(0,5);
const h12=s=>{const [h,m]=hm(s).split(':').map(Number);return (h%12||12)+':'+pad(m)+' '+(h<12?'AM':'PM')};
const until=c=>{const [h,m]=hm(c.signin_time).split(':').map(Number),t=h*60+m+Number(c.grace_min||0);return pad(Math.floor(t/60))+':'+pad(t%60)};
const at=(d,t)=>t?new Date(d+'T'+t+':00+05:00').toISOString():null;
const dow=d=>new Date(d+'T00:00:00').getDay();
const isSchool=d=>{const c=CAL.day(d);return c.school===null?dow(d)<=4:c.school};
const teachers=()=>S.profiles.filter(p=>p.role==='teacher'&&p.active);
S.tatt=[];S.taM={};S.taP={};S.cfg={signin_time:'07:30:00',signout_time:'13:30:00',grace_min:0,late_deduction:0};
TABS.admin.splice(2,0,['tattend','Teacher attendance','clock']);
TABS.teacher.splice(2,0,['tatt','My attendance','clock']);
AUDG.attendance=/^(teacher_attendance|staff_settings)/;
ui.tad=null;

async function loadCfg(){const r=await sb.from('staff_settings').select('*').eq('id',1).maybeSingle();if(r.error)throw r.error;if(r.data)S.cfg=r.data}
async function taMonth(m,force){if(!force&&S.taM[m])return;const [y,n]=m.split('-').map(Number),a=m+'-01',b=m+'-'+pad(new Date(y,n,0).getDate());
const r=await all(()=>sb.from('teacher_attendance').select('*').gte('day',a).lte('day',b).order('day').order('teacher_user'));
S.tatt=S.tatt.filter(x=>!x.day.startsWith(m)).concat(r);S.taM[m]=1}
function need(m){if(S.taM[m]||S.taP[m])return;S.taP[m]=1;taMonth(m).catch(e=>toast(errText(e),true)).finally(()=>{delete S.taP[m];S.taM[m]=1;redraw()})}

const _load=load;
load=async function(){await _load();S.taM={};await Promise.all([loadCfg(),taMonth(mvDay().slice(0,7),true),taMonth((ui.month||mvDay().slice(0,7)),true)])};
const _reload=reload;
reload=function(k){const ks=[].concat(k),mine=ks.filter(x=>x==='tatt'||x==='cfg'),rest=ks.filter(x=>x!=='tatt'&&x!=='cfg'),p=[];
if(rest.length)p.push(_reload(rest));
if(mine.includes('cfg'))p.push(loadCfg());
if(mine.includes('tatt'))p.push(taMonth(mvDay().slice(0,7),true),taMonth(ui.tad?ui.tad.slice(0,7):mvDay().slice(0,7),true));
return Promise.all(p)};

const rowOf=(uid,d)=>S.tatt.find(x=>x.teacher_user===uid&&x.day===d);
const joined=uid=>{const p=uid===me.user_id?me:profOf(uid);return p&&p.created_at?new Date(p.created_at).toLocaleDateString('en-CA',{timeZone:MV}):''};
function dayState(uid,d){const r=rowOf(uid,d),td=mvDay();if(r)return{k:r.status,r};if(!isSchool(d))return{k:'off'};
if(d<td||(d===td&&mvNow()>hm(S.cfg.signout_time)))return{k:'absent',auto:1};return d>td?{k:'future'}:{k:'wait'}}
function stats(uid,m){const [y,n]=m.split('-').map(Number),dim=new Date(y,n,0).getDate(),jn=joined(uid),o={total:0,elapsed:0,present:0,late:0,absent:0,leave:0,att:0};
for(let i=1;i<=dim;i++){const d=m+'-'+pad(i);if(!isSchool(d))continue;o.total++;if(d<jn)continue;const s=dayState(uid,d);
if(s.k==='future'||s.k==='wait'||s.k==='off')continue;o.elapsed++;o[s.k]++;if(s.k==='present'||s.k==='late')o.att++}
return o}
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function repRows(uid,m){const [y,n]=m.split('-').map(Number),dim=new Date(y,n,0).getDate(),o=[];
for(let i=1;i<=dim;i++){const d=m+'-'+pad(i),s=dayState(uid,d),sch=isSchool(d);let lab=s.k==='off'?(CAL.day(d).label||WD[dow(d)]+' (weekend)'):s.k==='future'?'':s.k==='wait'?'Not signed in yet':SB[s.k][0];if(s.k==='wait'||s.k==='future')lab=lab||'–';o.push({d,wd:WD[dow(d)],k:s.k,lab,inn:s.r&&s.r.sign_in?tm(s.r.sign_in):'',out:s.r&&s.r.sign_out?tm(s.r.sign_out):'',note:(s.r&&s.r.note)||''})}return o}
const nameOfT=uid=>{const p=uid===me.user_id?me:profOf(uid);return (p&&(p.full_name||p.email))||'Teacher'};
const SB={present:['Present','ok'],late:['Late','warn'],absent:['Absent','bad'],leave:['On leave','info']};
const stBadge=s=>s.k==='off'?badge('No school'):s.k==='future'?badge('–'):s.k==='wait'?badge('Not signed in','warn'):badge(SB[s.k][0],SB[s.k][1]);

function todayCard(){const d=mvDay(),r=rowOf(me.user_id,d),c=S.cfg,cal=CAL.day(d),sch=isSchool(d);
return`<div class="card"><div class="ch"><h2>${ic('clock',18)} My attendance today</h2>${stBadge(r&&r.sign_in?{k:r.status}:{k:sch?'wait':'off'})}</div>
<div class="row sp nw mt2"><div><div class="xs mut">Sign-in window</div><b>${h12(c.signin_time)} – ${h12(until(c))}</b><div class="xs mut">late after this</div></div><div style="text-align:center"><div class="xs mut">Signed in</div><b>${tm(r&&r.sign_in)}</b></div><div style="text-align:end"><div class="xs mut">Signed out</div><b>${tm(r&&r.sign_out)}</b></div></div>
<p class="xs mut mt2" style="margin-bottom:0">Sign in within the window to be marked present. After it you are marked late. No sign-in by the end of the day is absent. Sign-out time (set by the office): <b>${h12(c.signout_time)}</b>.</p>
${sch?'':`<div class="msg info mt2">${ic('calendar',16)} ${esc(cal.label||'Weekend')} — not a school day.</div>`}
<div class="mt">${!r||!r.sign_in?`<button class="btn p blk" data-a="ta-in">Sign in now</button>`:!r.sign_out?`<button class="btn p blk" data-a="ta-out">Sign out</button>`:`<div class="msg ok">You have signed out for today. Thank you!</div>`}</div></div>`}
function recLi(uid,d,name){const s=dayState(uid,d);return`<div class="li" style="align-items:flex-start"><div class="fl"><b>${esc(name||fdate(d))}</b><div class="xs mut">${name?esc(fdate(d))+' · ':''}In ${tm(s.r&&s.r.sign_in)} · Out ${tm(s.r&&s.r.sign_out)}</div>${s.r&&s.r.note?`<div class="xs wrap" dir="auto">${esc(s.r.note)}</div>`:''}</div>${stBadge(s)}</div>`}

function vMine(){const d=mvDay(),cm=d.slice(0,7),m=ui.tam&&ui.tam<=cm?ui.tam:cm;need(m);const st=stats(me.user_id,m),days=S.tatt.filter(x=>x.teacher_user===me.user_id&&x.day.startsWith(m)).map(x=>x.day).sort().reverse();
return head('My attendance','Sign in when you arrive and sign out when you leave',`<div class="row"><button class="btn" data-a="ta-csv">${ic('download',16)} CSV</button><button class="btn p" data-a="ta-pdf">${ic('download',16)} PDF</button></div>`)+todayCard()+
`<div class="grid">${kpi('check','Present',st.present+st.late,'ok',st.late+' late')}${kpi('alert','Absent',st.absent,st.absent?'bad':'ok','of '+st.total+' school days')}</div>
<div class="card mt"><div class="row sp nw"><button class="btn s" data-a="ta-mon" data-v="-1" aria-label="Previous month" ${m<='2026-01'?'disabled':''}>${ic('back',16)}</button><b>${esc(monthName(m))}</b><button class="btn s" data-a="ta-mon" data-v="1" aria-label="Next month" ${m>=cm?'disabled':''}>${ic('chev',16)}</button></div></div><div class="card pad0">${days.length?days.map(x=>recLi(me.user_id,x)).join(''):empty('clock','No records this month')}</div>`}

function vAdm(){const d=ui.tad||(ui.tad=mvDay()),m=d.slice(0,7),c=S.cfg,ts=teachers();need(m);
const rows=ts.map(t=>({t,s:dayState(t.user_id,d)})),cnt=k=>rows.filter(r=>r.s.k===k).length;
return head('Teacher attendance','Sign-in window '+h12(c.signin_time)+' – '+h12(until(c))+' · sign-out '+h12(c.signout_time),`<div class="row"><button class="btn" data-a="ta-csv">${ic('download',16)} CSV</button><button class="btn p" data-a="ta-pdf">${ic('download',16)} PDF</button></div>`)+
`<form class="card" data-s="cfg-save" novalidate><h2>${ic('clock',18)} Working hours</h2><div class="g2 mt2"><label class="f"><span>Sign-in opens (present from)</span><input type="time" name="in" value="${hm(c.signin_time)}" required></label><label class="f"><span>On time until (late after)</span><input type="time" name="until" value="${until(c)}" required></label><label class="f"><span>Sign-out time</span><input type="time" name="out" value="${hm(c.signout_time)}" required></label></div><p class="xs mut" style="margin:-4px 0 12px">Example: 7:00 to 7:15. A teacher who signs in inside the window is Present. After 7:15 the teacher is Late. A teacher who does not sign in is Absent. Late days are still paid; only absent days reduce salary. Friday, Saturday and public holidays are never counted.</p><button class="btn p">Save working hours</button></form>
<div class="card"><div class="row sp nw"><button class="btn s" data-a="ta-day" data-v="-1" aria-label="Previous day">${ic('back',16)}</button><input type="date" data-i="tad" value="${d}" aria-label="Date" style="max-width:190px"><button class="btn s" data-a="ta-day" data-v="1" aria-label="Next day">${ic('chev',16)}</button></div>
<div class="row mt2" style="justify-content:center">${d!==mvDay()?'<button class="btn s g" data-a="ta-day" data-v="0">Today</button>':''}${isSchool(d)?'':badge(CAL.day(d).label||'No school')}</div></div>
<div class="grid">${kpi('ok','Present',cnt('present'),'ok')}${kpi('clock','Late',cnt('late'),cnt('late')?'warn':'ok')}${kpi('alert','Absent',cnt('absent'),cnt('absent')?'bad':'ok')}${kpi('users','On leave',cnt('leave'),'info')}</div>
<div class="card pad0">${rows.length?rows.map(({t,s})=>`<button class="li" style="width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit" data-a="ta-edit" data-id="${t.user_id}">${av(t.full_name||t.email)}<div class="fl"><b class="ell" style="display:block">${esc(t.full_name||t.email)}</b><span class="mut xs">In ${tm(s.r&&s.r.sign_in)} · Out ${tm(s.r&&s.r.sign_out)}</span></div>${stBadge(s)}${ic('edit',16)}</button>`).join(''):empty('users','No active teachers','Add teachers in the Teachers tab.')}</div>
<h2 class="mt">${esc(monthName(m))} summary</h2><div class="card pad0">${ts.map(t=>{const x=stats(t.user_id,m);return`<div class="li"><div class="fl"><b>${esc(t.full_name||t.email)}</b><div class="xs mut">${x.elapsed} of ${x.total} school days counted</div></div><span class="sm">${badge('P '+x.present,'ok')} ${badge('L '+x.late,x.late?'warn':'')} ${badge('A '+x.absent,x.absent?'bad':'')}${x.leave?' '+badge('Lv '+x.leave,'info'):''}</span></div>`}).join('')||empty('users','No teachers')}</div>`}

function editSheet(uid,d){const t=profOf(uid),r=rowOf(uid,d)||{},c=S.cfg;
return openSheet(`<h2 class="wrap">${esc(t.full_name||t.email)}</h2><p class="mut sm">${esc(fdate(d))} · sign-in window ${h12(c.signin_time)} – ${h12(until(c))}</p>
<form data-s="ta-save" data-id="${uid}" data-d="${d}" class="mt" novalidate><div class="g2"><label class="f"><span>Sign in</span><input type="time" name="in" value="${tin(r.sign_in)}"></label><label class="f"><span>Sign out</span><input type="time" name="out" value="${tin(r.sign_out)}"></label></div>
<label class="f"><span>Status</span><select name="status"><option value="auto" ${r.status?'':'selected'}>Automatic (from sign-in time)</option>${Object.keys(SB).map(k=>`<option value="${k}" ${r.status===k?'selected':''}>${SB[k][0]}</option>`).join('')}</select></label>
<label class="f"><span>Note</span><input name="note" dir="auto" maxlength="300" value="${esc(r.note||'')}"></label>
<div class="row"><button class="btn p fl">Save</button><button type="button" class="btn fl" data-a="close">Cancel</button></div>${r.id?`<button type="button" class="btn d blk mt2" style="min-height:40px;font-size:14px" data-a="ta-del" data-id="${r.id}">Remove this record</button>`:''}</form>`)}

const _page=page;
page=function(){return tab==='tatt'?vMine():tab==='tattend'?vAdm():_page()};
const _home=vHome;
vHome=function(){const h=_home();if(isAdmin())return h;const k='</p></div></div>',i=h.indexOf(k),c=todayCard();return i<0?c+h:h.slice(0,i+k.length)+c+h.slice(i+k.length)};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,id=t.dataset.id;
if(a==='ta-in')return guard(async()=>{const c=CAL.day(mvDay());if(c.school===false&&!(await ask('No school today',(c.label||'Weekend')+'. Sign in anyway?','Sign in')))return;
await must(sb.rpc('teacher_sign_in'));await taMonth(mvDay().slice(0,7),true);redraw();const r=rowOf(me.user_id,mvDay());toast(r&&r.status==='late'?'Signed in — marked late':'Signed in. Have a good day!')});
if(a==='ta-out')return guard(async()=>{if(mvNow()<hm(S.cfg.signout_time)&&!(await ask('Before sign-out time','The sign-out time set by the office is '+h12(S.cfg.signout_time)+'. Sign out anyway?','Sign out')))return;await must(sb.rpc('teacher_sign_out'));await taMonth(mvDay().slice(0,7),true);redraw();toast('Signed out. See you tomorrow!')});
if(a==='ta-day'){const v=Number(t.dataset.v);ui.tad=v===0?mvDay():CAL.add(ui.tad||mvDay(),v);redraw();return}
if(a==='ta-edit')return editSheet(id,ui.tad||mvDay());
if(a==='ta-del')return ask('Remove record?','The teacher will show as absent on a school day.','Remove',true).then(ok=>ok&&guard(async()=>{await must(sb.from('teacher_attendance').delete().eq('id',id));await reload('tatt');S.audit=null;closeSheet();redraw();toast('Removed')}))});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.i==='tad'&&t.value){ui.tad=t.value;redraw()}});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(s!=='cfg-save'&&s!=='ta-save')return;e.preventDefault();const d=fm(f);
if(s==='cfg-save')return guard(async()=>{if(!d.in||!d.until||!d.out)return toast('Enter all three times',true);if(d.until<d.in)return toast('The on-time limit cannot be before the sign-in start',true);if(d.out<=d.until)return toast('Sign-out must be after the sign-in window',true);
const [a1,a2]=d.in.split(':').map(Number),[b1,b2]=d.until.split(':').map(Number),g=(b1*60+b2)-(a1*60+a2);
await must(sb.from('staff_settings').update({signin_time:d.in,signout_time:d.out,grace_min:g,late_deduction:0}).eq('id',1));await reload('cfg');S.audit=null;redraw();toast('Working hours saved')});
if(s==='ta-save')return guard(async()=>{const uid=f.dataset.id,day=f.dataset.d;let st=d.status;
if(d.in&&d.out&&d.out<=d.in)return toast('Sign-out must be after sign-in',true);
if(st==='auto'){if(!d.in)return toast('Enter the sign-in time or choose a status',true);const lim=hm(S.cfg.signin_time).split(':').map(Number),mins=lim[0]*60+lim[1]+Number(S.cfg.grace_min||0),x=d.in.split(':').map(Number);st=x[0]*60+x[1]>mins?'late':'present'}
if((st==='present'||st==='late')&&!d.in)return toast('Enter the sign-in time',true);
await must(sb.from('teacher_attendance').upsert({teacher_user:uid,day,sign_in:at(day,d.in),sign_out:at(day,d.out),status:st,note:nul(d.note)},{onConflict:'teacher_user,day'}));
await reload('tatt');S.audit=null;closeSheet();redraw();toast('Attendance saved')})});
const st2=document.createElement('style');st2.textContent=`.rb2-tb{width:100%;border-collapse:collapse;font-size:11px}.rb2-tb th{background:#fdf0f0;text-align:start;padding:3px 8px;border-bottom:1px solid #eee;font-weight:600}.rb2-tb td{padding:2px 8px;border-bottom:1px solid #f0f0f0}.rb2-tb tr.off td{color:#999;background:#fafafa}.rb2-tb .late{color:#b45309;font-weight:600}.rb2-tb .absent{color:#c0262d;font-weight:600}.rb2-tb .present{color:#1a7f37}`;document.head.appendChild(st2);
function repPage(o){const rows=repRows(o.uid,o.m),x=stats(o.uid,o.m),c=S.cfg,name=nameOfT(o.uid);
return`<section class="rb2"><div class="rb2-h"><img src="${LOGO}" alt=""><div><b>Shining Stars Pre-school</b><span>Teacher Attendance Report</span></div><div class="r">${esc(monthName(o.m))}</div></div><div class="rb2-b"><div><b style="font-size:16px" dir="auto">${esc(name)}</b><div style="color:#666">Sign-in window ${h12(c.signin_time)} – ${h12(until(c))} · sign-out ${h12(c.signout_time)}</div></div><div class="rb2-stats"><div><b>${x.present}</b><span>Present</span></div><div><b>${x.late}</b><span>Late</span></div><div><b>${x.absent}</b><span>Absent</span></div><div><b>${x.total}</b><span>Working days (no Fri, Sat or holidays)</span></div></div><table class="rb2-tb"><tr><th>Date</th><th>Day</th><th>Status</th><th>Sign in</th><th>Sign out</th></tr>${rows.map(r=>`<tr class="${r.k==='off'?'off':''}"><td>${esc(fdate(r.d))}</td><td>${r.wd}</td><td class="${r.k}">${esc(r.lab)}${r.note?' · '+esc(r.note):''}</td><td>${r.inn||'–'}</td><td>${r.out||'–'}</td></tr>`).join('')}</table></div><div class="rb2-f"><span>Shining Stars Pre-school · Attendance</span><span dir="auto">${esc(name)}</span><span>Generated ${esc(fdate(mvDay()))}</span></div></section>`}
const monthFor=()=>isAdmin()?(ui.tad||mvDay()).slice(0,7):(ui.tam&&ui.tam<=mvDay().slice(0,7)?ui.tam:mvDay().slice(0,7));
const uidsFor=()=>isAdmin()?teachers().map(t=>t.user_id):[me.user_id];
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
if(a==='ta-mon'){const m=monthFor(),[y,n]=m.split('-').map(Number),x=new Date(y,n-1+Number(t.dataset.v),1),v=x.getFullYear()+'-'+pad(x.getMonth()+1);if(v<'2026-01'||v>mvDay().slice(0,7))return;ui.tam=v;redraw();return}
if(a==='ta-csv')return guard(async()=>{const m=monthFor(),u=uidsFor();await taMonth(m,true);const rows=[['Teacher','Date','Day','Status','Sign in','Sign out','Note']],sm=[['Teacher','Present','Late','Absent','Working days']];
u.forEach(id=>{repRows(id,m).forEach(r=>rows.push([nameOfT(id),r.d,r.wd,r.lab,r.inn,r.out,r.note]));const x=stats(id,m);sm.push([nameOfT(id),x.present,x.late,x.absent,x.total])});
return download('Teacher-Attendance-'+m+'.csv',csv(rows.concat([[]],[['Summary for '+monthName(m)]],sm)))});
if(a==='ta-pdf')return guard(async()=>{const m=monthFor(),u=uidsFor();if(!u.length)return toast('No teachers to include',true);if(!window.RB2)return toast('PDF tools are not ready. Reload the page.',true);await taMonth(m,true);
await window.RB2.makePdf(u.map(id=>({uid:id,m})),isAdmin()?'Teacher-Attendance-'+m+'.pdf':'Attendance-'+window.RB2.fname(nameOfT(me.user_id))+'-'+m+'.pdf',repPage)})});
window.TA={mvDay,mvNow,tm,h12,hm,stats,rowOf,isSchool,dayState,stBadge,editSheet,need,taMonth,teachers,todayCard};
if(me)Promise.all([loadCfg(),taMonth(mvDay().slice(0,7),true)]).then(()=>draw()).catch(x=>toast(errText(x),true));
})();
