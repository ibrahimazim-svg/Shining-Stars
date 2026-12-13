/* Academic calendar integration for the staff portal (loaded after portal.js, books.js, calendar.js). */
(function(){
TABS.admin.splice(3,0,['calendar','Calendar','calendar']);
TABS.teacher.splice(3,0,['calendar','Calendar','calendar']);
ui.calm=today().slice(0,7);
const _page=page;
page=function(){return tab==='calendar'?vCal():_page()};
const _home=vHome;
vHome=function(){const h=_home(),k='</p></div></div>',i=h.indexOf(k),c=CAL.card(today(),4);return i<0?c+h:h.slice(0,i+k.length)+c+h.slice(i+k.length)};
const _att=vAtt;
vAtt=function(){const h=_att(),d=CAL.day(ui.day);
if(d.school===null||(d.school&&d.type==='school'))return h;
const b=`<div class="msg ${d.school?'info':'warn'}" role="status">${ic('calendar',16)} <b>${esc(fdate(ui.day))}:</b> ${esc(d.label)}${d.school?'':' — not a school day.'}</div>`;
const k='<div class="card">',i=h.indexOf(k);return i<0?h:h.slice(0,i)+b+h.slice(i)};
function vCal(){
const m=ui.calm,[y,n]=m.split('-').map(Number),mv=d=>{const x=new Date(y,n-1+d,1);return x.getFullYear()+'-'+pad(x.getMonth()+1)},lo='2026-01',hi='2027-12';
return head('Academic calendar','Ministry of Education 2026 · 2027 tentative')+
`<div class="card"><div class="row sp nw"><button class="btn s" data-a="calm" data-v="${mv(-1)}" aria-label="Previous month" ${m<=lo?'disabled':''}>${ic('back',16)}</button><b>${monthName(m)}</b><button class="btn s" data-a="calm" data-v="${mv(1)}" aria-label="Next month" ${m>=hi?'disabled':''}>${ic('chev',16)}</button></div><div class="mt">${CAL.monthHtml(m,today())}</div><div class="lgs">${CAL.legend()}</div></div>`+
`<div class="card pad0">${CAL.monthEvents(m).map(e=>CAL.evRow(e,today())).join('')||empty('calendar','No events this month')}</div>`+
`<div class="card"><div class="ch"><h2>Terms</h2></div>${CAL.TERMS.map(t=>`<div class="li"><div class="fl"><b>${esc(t.name)}</b><div class="xs mut">${esc(fdate(t.from))} – ${esc(fdate(t.to))}</div></div><span class="sm mut">${CAL.count(t.from,t.to)} school days</span></div>`).join('')}</div>`+
`<p class="xs mut" style="text-align:center;margin:12px 0">Source: Ministry of Education academic calendar 2026 (tentative, 10.08.2025). The 2027 dates follow the same pattern and are tentative: Islamic holidays are expected dates and will be updated when the Ministry publishes the 2027 calendar.</p>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;
if(t.dataset.a==='calm'){ui.calm=t.dataset.v;redraw()}},false);
document.addEventListener('click',e=>{const t=e.target.closest('[data-a="all-present"]');if(!t||t.__ok)return;const d=CAL.day(ui.day);if(d.school!==false)return;
e.stopImmediatePropagation();e.preventDefault();
ask('No school on this day',d.label+'. Mark everyone present anyway?','Mark present').then(ok=>{if(ok){t.__ok=1;t.click();t.__ok=0}})},true);
if(me)draw();
})();
