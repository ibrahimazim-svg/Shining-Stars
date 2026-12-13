/* Academic calendar 2026 (Ministry of Education, Republic of Maldives, tentative 10.08.2025) and a tentative 2027 calendar built on the same pattern. Shared by staff and parent portals. */
(function(w){
const TERMS=[{name:'Term 1 2026',from:'2026-01-25',to:'2026-07-16',open:'2026-01-27'},{name:'Term 2 2026',from:'2026-08-02',to:'2026-12-17',open:'2026-08-02'},{name:'Term 1 2027',from:'2027-01-17',to:'2027-07-15',open:'2027-01-17'},{name:'Term 2 2027',from:'2027-08-01',to:'2027-12-16',open:'2027-08-01'}];
const SCHOOL=[['2026-01-27','2026-07-16'],['2026-08-02','2026-12-17'],['2027-01-17','2027-07-15'],['2027-08-01','2027-12-16']];
const COVER=['2026-01-01','2027-12-31'];
const EV=[
['2026-01-01','2026-01-01','holiday','New Year 2026'],
['2026-01-25','2026-01-25','staff','Teachers’ Reporting Day'],
['2026-01-27','2026-01-27','milestone','Beginning of Academic Year 2026'],
['2026-02-18','2026-02-18','holiday','First of Ramadan'],
['2026-03-01','2026-03-08','pd','Professional Development Days'],
['2026-03-09','2026-03-19','holiday','Last 10 days of Ramadan'],
['2026-03-20','2026-03-20','holiday','Eid-al-Fitr'],
['2026-03-21','2026-03-22','holiday','Eid-al-Fitr holidays'],
['2026-05-01','2026-05-01','holiday','Labour Day'],
['2026-05-10','2026-05-10','half','Children’s Day (half day)'],
['2026-05-17','2026-06-15','info','School Transfer Period 1'],
['2026-05-24','2026-05-30','break','First Term Mid-Break'],
['2026-05-26','2026-05-26','holiday','Hajj Day'],
['2026-05-27','2026-05-27','holiday','Eid-al-Adha'],
['2026-05-28','2026-05-30','holiday','Eid-al-Adha holidays'],
['2026-06-07','2026-06-07','info','Beginning of AL Batch 2026'],
['2026-06-16','2026-06-16','holiday','Islamic New Year 1448'],
['2026-06-30','2026-07-09','exam','First Term Exam'],
['2026-07-12','2026-07-16','prep','Report preparation'],
['2026-07-16','2026-07-16','milestone','End of First Term 2026'],
['2026-07-17','2026-08-01','break','First Term Holidays'],
['2026-07-26','2026-07-26','holiday','Independence Day'],
['2026-07-27','2026-07-27','holiday','Independence Day holiday'],
['2026-07-12','2026-08-31','info','New admission: LKG & Gr. 1'],
['2026-08-02','2026-08-02','milestone','Beginning of Second Term 2026'],
['2026-08-14','2026-08-14','holiday','National Day'],
['2026-08-22','2026-08-25','info','Camps and Activities (KS1–KS4)'],
['2026-08-25','2026-08-25','holiday','Prophet Muhammad’s (PBUH) Birthday'],
['2026-09-13','2026-09-19','break','Second Term Mid-Break'],
['2026-09-13','2026-09-13','holiday','The Day Maldives Embraced Islam'],
['2026-10-05','2026-10-05','half','Teachers’ Day (half day)'],
['2026-10-18','2026-11-17','info','School Transfer Period 2'],
['2026-11-03','2026-11-03','holiday','Victory Day'],
['2026-11-11','2026-11-11','holiday','Republic Day'],
['2026-11-12','2026-11-12','pd','Professional Development Day'],
['2026-12-01','2026-12-10','exam','Second Term Exam'],
['2026-12-13','2026-12-17','prep','Report preparation'],
['2026-12-17','2026-12-17','milestone','End of Second Term 2026'],
['2026-12-18','2027-01-12','break','Second Term Holidays'],
['2027-01-01','2027-01-01','holiday','New Year 2027'],
['2027-01-13','2027-01-13','staff','Teachers’ Reporting Day 2027'],
['2027-01-17','2027-01-17','milestone','Beginning of Academic Year 2027'],
['2027-02-08','2027-02-08','holiday','First of Ramadan (expected)'],
['2027-02-21','2027-02-27','pd','Professional Development Days'],
['2027-02-28','2027-03-09','holiday','Last 10 days of Ramadan'],
['2027-03-10','2027-03-10','holiday','Eid-al-Fitr (expected)'],
['2027-03-11','2027-03-12','holiday','Eid-al-Fitr holidays'],
['2027-05-01','2027-05-01','holiday','Labour Day'],
['2027-05-10','2027-05-10','half','Children’s Day (half day)'],
['2027-05-16','2027-05-22','break','First Term Mid-Break'],
['2027-05-16','2027-05-16','holiday','Hajj Day (expected)'],
['2027-05-17','2027-05-17','holiday','Eid-al-Adha (expected)'],
['2027-05-18','2027-05-19','holiday','Eid-al-Adha holidays'],
['2027-05-16','2027-06-14','info','School Transfer Period 1'],
['2027-06-06','2027-06-06','holiday','Islamic New Year 1449 (expected)'],
['2027-06-29','2027-07-08','exam','First Term Exam'],
['2027-07-11','2027-07-15','prep','Report preparation'],
['2027-07-15','2027-07-15','milestone','End of First Term 2027'],
['2027-07-16','2027-07-31','break','First Term Holidays'],
['2027-07-26','2027-07-26','holiday','Independence Day'],
['2027-08-01','2027-08-01','milestone','Beginning of Second Term 2027'],
['2027-08-14','2027-08-14','holiday','National Day'],
['2027-08-15','2027-08-15','holiday','Prophet Muhammad’s (PBUH) Birthday (expected)'],
['2027-09-12','2027-09-18','break','Second Term Mid-Break'],
['2027-09-13','2027-09-13','holiday','The Day Maldives Embraced Islam'],
['2027-10-05','2027-10-05','half','Teachers’ Day (half day)'],
['2027-10-17','2027-11-16','info','School Transfer Period 2'],
['2027-11-03','2027-11-03','holiday','Victory Day'],
['2027-11-11','2027-11-11','holiday','Republic Day'],
['2027-11-30','2027-12-09','exam','Second Term Exam'],
['2027-12-12','2027-12-16','prep','Report preparation'],
['2027-12-16','2027-12-16','milestone','End of Second Term 2027'],
['2027-12-17','2027-12-31','break','Second Term Holidays']
].map(e=>({from:e[0],to:e[1],type:e[2],label:e[3]}));
const NOSCHOOL=['holiday','break','pd'],PRI={holiday:0,break:1,pd:2,half:3,exam:4,prep:5,milestone:6,staff:7,info:8};
const TYPES={holiday:['Public holiday','bad'],break:['No school','ok'],pd:['No school (staff PD)','warn'],half:['Half day','warn'],exam:['Exam period','info'],prep:['Report preparation','info'],milestone:['Term date','brand'],staff:['Staff only',''],info:['Notice',''],school:['School day','ok'],weekend:['Weekend',''],unknown:['','']};
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dt=s=>new Date(s+'T00:00:00');
const add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function on(s){return EV.filter(e=>e.from<=s&&s<=e.to).sort((a,b)=>PRI[a.type]-PRI[b.type])}
function day(s){
if(s<COVER[0]||s>COVER[1])return{school:null,type:'unknown',label:''};
const ev=on(s),dow=dt(s).getDay(),blk=ev.find(e=>NOSCHOOL.includes(e.type));
if(blk)return{school:false,type:blk.type,label:blk.label,ev};
if(dow===5||dow===6)return{school:false,type:'weekend',label:'Weekend',ev};
if(!SCHOOL.some(r=>r[0]<=s&&s<=r[1]))return{school:false,type:'break',label:s<'2026-01-27'?'Before the academic year begins':'School holidays',ev};
const e=ev.find(x=>['half','exam','prep'].includes(x.type));
return{school:true,type:e?e.type:'school',label:e?e.label:'School day',ev}}
function count(from,to){let n=0;for(let s=from;s<=to;s=add(s,1))if(day(s).school===true)n++;return n}
function term(s){return TERMS.find(t=>t.from<=s&&s<=t.to)||null}
function upcoming(from,n){return EV.filter(e=>e.to>=from&&e.type!=='info').sort((a,b)=>a.from<b.from?-1:a.from>b.from?1:PRI[a.type]-PRI[b.type]).slice(0,n)}
function rng(e){const f=dt(e.from),t=dt(e.to),o={day:'numeric',month:'short'};return e.from===e.to?f.toLocaleDateString('en',o):f.toLocaleDateString('en',o)+' – '+t.toLocaleDateString('en',o)}
function badge(type){const t=TYPES[type]||['',''];return`<span class="badge ${t[1]}">${esc(t[0])}</span>`}
function evRow(e,today){const live=e.from<=today&&today<=e.to;return`<div class="li" style="align-items:flex-start"><div class="fl"><b class="wrap">${esc(e.label)}</b><div class="xs mut">${esc(rng(e))}${live?' · now':''}</div></div>${badge(e.type)}</div>`}
function monthHtml(m,today){
const [y,n]=m.split('-').map(Number),first=new Date(y,n-1,1).getDay(),days=new Date(y,n,0).getDate();
const head=['S','M','T','W','T','F','S'].map(d=>`<div class="h">${d}</div>`).join('');
const cells=Array.from({length:days},(_,i)=>{const s=m+'-'+pad(i+1),d=day(s);return`<div class="cd c-${d.type}${s===today?' today':''}" title="${esc(d.label)}" aria-label="${i+1}: ${esc(d.label)}">${i+1}</div>`}).join('');
return`<div class="cal calx">${head}${'<div style="visibility:hidden"></div>'.repeat(first)}${cells}</div>`}
function monthEvents(m){const a=m+'-01',b=m+'-31';return EV.filter(e=>e.to>=a&&e.from<=b).sort((x,y)=>x.from<y.from?-1:x.from>y.from?1:PRI[x.type]-PRI[y.type])}
function legend(){return['school','weekend','holiday','break','pd','half','exam','prep'].map(k=>`<span class="lg"><i class="cd c-${k}"></i>${esc(({school:'School day',weekend:'Weekend (Fri–Sat)',holiday:'Public holiday',break:'No school',pd:'Staff PD',half:'Half day',exam:'Exams',prep:'Report prep'})[k])}</span>`).join('')}
function status(today){const d=day(today),t=term(today);return{d,t}}
const st=document.createElement('style');
st.textContent=`.calx>.cd{aspect-ratio:1;border-radius:10px;display:grid;place-items:center;font-size:13px;font-weight:600}
.cd.c-school{background:var(--sf2);color:var(--ink)}.cd.c-weekend,.cd.c-unknown{background:var(--sf2);color:var(--mut);opacity:.7}
.cd.c-holiday{background:var(--bad-s);color:var(--bad)}.cd.c-break{background:var(--ok-s);color:var(--ok)}.cd.c-pd{background:var(--warn-s);color:var(--warn)}.cd.c-half{background:var(--warn-s);color:var(--warn);box-shadow:inset 0 0 0 1.5px var(--warn)}
.cd.c-exam,.cd.c-prep{background:var(--info-s);color:var(--info)}.cd.c-prep{box-shadow:inset 0 0 0 1.5px var(--info)}
.calx .today{outline:2px solid var(--brand)}
.lgs{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:12px;font-size:12px;color:var(--mut)}.lg{display:inline-flex;align-items:center;gap:6px}.lg i{width:14px;height:14px;border-radius:4px;display:inline-block}`;
document.head.appendChild(st);
w.CAL={TERMS,EV,day,on,count,term,upcoming,add,iso,monthHtml,monthEvents,legend,evRow,rng,badge,status,
card(today,n){const {d,t}=status(today),ups=upcoming(today,n||4);
const prog=t?Math.round(count(t.from,today<t.to?today:t.to)/count(t.from,t.to)*100):null;
return`<div class="card"><div class="ch"><h2>Academic calendar</h2>${badge(d.type)}</div>
<p class="sm"><b>Today:</b> ${esc(d.school===null?'Outside the school calendar':d.label)}</p>${t?`<p class="xs mut mt2">${esc(t.name)} · ${prog}% of school days done</p><div class="bar2 mt2"><i style="width:${prog}%"></i></div>`:`<p class="xs mut mt2">Between terms</p>`}
<div class="mt">${ups.map(e=>evRow(e,today)).join('')}</div></div>`},
view(m,today){const ev=monthEvents(m);
return`<div class="card">${monthHtml(m,today)}<div class="lgs">${legend()}</div></div><div class="card pad0">${ev.length?ev.map(e=>evRow(e,today)).join(''):'<div class="empty"><b>No events this month</b></div>'}</div><p class="xs mut" style="text-align:center;margin:12px 0">Source: Ministry of Education academic calendar 2026 (tentative, 10.08.2025). The 2027 dates are tentative and follow the same pattern. The school may announce changes.</p>`}};
})(window);
