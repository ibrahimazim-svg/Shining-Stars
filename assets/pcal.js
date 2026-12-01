/* Academic calendar for the parent portal (loaded after parent.js and calendar.js). */
(function(){
NAV.splice(2,0,['cal','Calendar','calendar']);
pui.calm=today().slice(0,7);
const _page=page;
page=function(){return tab==='cal'&&P.kids.length?vCal():_page()};
const _home=vHome;
vHome=function(){const h=_home(),k='<div class="card pad0"><div class="ch"',i=h.indexOf(k),c=CAL.card(today(),3);return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const _att=vAtt;
vAtt=function(){return _att()+`<div class="card"><p class="sm mut">${ic('calendar',16)} Weekends (Friday–Saturday), public holidays and school breaks are not school days. See the Calendar tab for term dates.</p></div>`};
function vCal(){
const m=pui.calm,[y,n]=m.split('-').map(Number),mv=d=>{const x=new Date(y,n-1+d,1);return x.getFullYear()+'-'+pad(x.getMonth()+1)},lo='2026-01',hi='2027-01';
return`<div class="head"><div><h1>School calendar</h1><p>Ministry of Education 2026 (tentative)</p></div></div><div class="card"><div class="row sp nw"><button class="btn s" data-a="calm" data-v="${mv(-1)}" aria-label="Previous month" ${m<=lo?'disabled':''}>${ic('back',16)}</button><b>${monthName(m)}</b><button class="btn s" data-a="calm" data-v="${mv(1)}" aria-label="Next month" ${m>=hi?'disabled':''}>${ic('chev',16)}</button></div><div class="mt">${CAL.monthHtml(m,today())}</div><div class="lgs">${CAL.legend()}</div></div>`+
`<div class="card pad0">${CAL.monthEvents(m).map(e=>CAL.evRow(e,today())).join('')||empty('calendar','No events this month')}</div>`+
`<div class="card"><div class="ch"><h2>Terms</h2></div>${CAL.TERMS.map(t=>`<div class="li"><div class="fl"><b>${esc(t.name)}</b><div class="xs mut">${esc(fdate(t.from))} – ${esc(fdate(t.to))}</div></div></div>`).join('')}</div>`+
`<p class="xs mut" style="text-align:center;margin:12px 0">Source: Ministry of Education academic calendar 2026 (tentative). The school will announce any changes.</p>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a="calm"]');if(t){pui.calm=t.dataset.v;redraw()}});
if(me)draw();
})();
