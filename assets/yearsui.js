/* School year selector, screen part: year box, switching and "New year". Loads after portal.js (needs its page, load and draw). */
(function(){
if(!window.SSY)return;
const NOW=SSY.now,YEARS_=()=>SSY.years;
const _load=load;
load=async function(){await SSY.fetchYears();return _load.apply(this,arguments)};
const bar=()=>`<div class="row nw" style="justify-content:flex-end;align-items:center;gap:8px;margin-bottom:8px"><label class="xs mut" style="display:flex;align-items:center;gap:6px">School year <select data-i="ssyr" aria-label="School year" style="min-height:36px;border-radius:10px;border:1px solid var(--line);padding:0 10px;font:inherit;background:var(--bg);color:inherit">${SSY.years.map(y=>`<option value="${y}" ${y===SSY.year?'selected':''}>${y}</option>`).join('')}</select></label>${isAdmin()?`<button type="button" class="btn s" data-yr="new">${ic('plus',14)} New year</button>`:''}</div>`;
const _page=page;
page=function(){const h=_page();return typeof h==='string'&&SSY.years.length?bar()+h:h};
async function sw(y){SSY.year=y;
  closeSheet();ui.sid=null;ui.cview=null;ui.cls='';ui.q='';
  const mo=y===NOW?today().slice(0,7):y+(y<NOW?'-12':'-01');ui.month=mo;ui.day=y===NOW?today():mo+'-15';
  S.att={};S.audit=null;
  await Promise.all([reload('students'),reload('marks'),reload('fees'),reload('links')]);await loadAtt(ui.day);
  draw();toast('School year '+y)}
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||t.dataset.i!=='ssyr')return;e.stopImmediatePropagation();
  const y=parseInt(t.value,10);if(y&&y!==SSY.year)guard(()=>sw(y))},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-yr]');if(!t||!isAdmin())return;e.stopImmediatePropagation();
  const last=Math.max(...SSY.years),nx=last+1;
  openSheet(`<h2>Start a new year</h2><p class="mut sm mt2">This copies every active student of ${last} into the new year, with their details, class, monthly fee and parent logins. ${last} is not changed. In the new year you can change anything.</p><form id="ssnew" class="mt" novalidate><label class="f"><span>New year</span><input name="y" type="number" inputmode="numeric" min="2020" max="2100" value="${nx}" required></label><div class="row"><button class="btn p fl">Start year</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)},true);
document.addEventListener('submit',e=>{const f=e.target;if(!f||f.id!=='ssnew')return;e.preventDefault();e.stopImmediatePropagation();
  const y=parseInt(f.elements.y.value,10);if(!y||y<2020||y>2100)return toast('Enter a valid year',true);
  guard(async()=>{const r=await sb.rpc('start_school_year',{p_year:y});if(r.error)return toast(errText(r.error),true);
    SSY.addYear(y);await sw(y);toast('Year '+y+' started with '+r.data+' students')})},true);
})();
