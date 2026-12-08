/* Parent portal: upcoming school events on Home (next dates from the Ministry of Education calendar) and a full month calendar. Needs calendar.js. Loaded after parent4.js. */
(function(){
if(!window.CAL)return;
let month=null;
const MK='<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>';
const mn=m=>{const [y,n]=m.split('-').map(Number);return new Date(y,n-1,1).toLocaleDateString('en',{month:'long',year:'numeric'})};
const shift=(m,d)=>{const [y,n]=m.split('-').map(Number),x=new Date(y,n-1+d,1);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')};
function card(){const t=today(),ups=CAL.upcoming(t,5);
 return`<div class="card pad0"><div class="ch" style="padding:16px 16px 6px"><h2>${ic('calendar',18)} Upcoming events</h2><button class="btn s g" data-a="pe-cal">Calendar</button></div>${ups.length?ups.map(e=>CAL.evRow(e,t)).join(''):'<div class="empty"><b>No upcoming events</b></div>'}</div>`}
const _vh=vHome;
vHome=function(){const h=_vh();if(!kid())return h;const i=h.indexOf(MK);return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
function sheet(){const t=today();
 openSheet(`<h2>School calendar</h2><div class="row sp nw mt2"><button class="btn s" data-a="pe-m" data-v="-1" aria-label="Previous month">${ic('back',16)}</button><b>${esc(mn(month))}</b><button class="btn s" data-a="pe-m" data-v="1" aria-label="Next month">${ic('chev',16)}</button></div><div class="mt2">${CAL.view(month,t)}</div><button class="btn g blk mt2" data-a="close">Close</button>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='pe-')return;e.stopImmediatePropagation();
 if(a==='pe-cal'){month=today().slice(0,7);return sheet()}
 if(a==='pe-m'){month=shift(month,Number(t.dataset.v));return sheet()}
},true);
})();
