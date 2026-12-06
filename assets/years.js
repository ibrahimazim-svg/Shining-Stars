/* School year selector, core (staff portal). Each year has its own copy of the students, so attendance, fees, progress and reports stay separate per year. Must load BEFORE portal.js so the very first load already uses the chosen year. The screen part is in yearsui.js. */
(function(){
const NOW=new Date().getFullYear();
let YEAR=null,YEARS=[],RAW=false;
try{YEAR=parseInt(localStorage.getItem('ss_year'),10)||null}catch(_){}
if(!YEAR)YEAR=NOW;
window.SSYEAR=()=>YEAR;
const _from=sb.from.bind(sb);
sb.from=function(t){const q=_from(t);
  if(t==='students'){
    const sel=q.select.bind(q),ins=q.insert.bind(q);
    q.select=function(){const b=sel.apply(q,arguments);return RAW?b:b.eq('year',YEAR)};
    q.insert=function(r,o){const f=x=>x&&typeof x==='object'&&x.year==null?Object.assign({year:YEAR},x):x;return ins(Array.isArray(r)?r.map(f):f(r),o)}}
  return q};
async function fetchYears(){let p;RAW=true;try{p=sb.from('students').select('year')}finally{RAW=false}
  const r=await p;if(r.error)throw r.error;
  YEARS=[...new Set((r.data||[]).map(x=>x.year))].sort((a,b)=>b-a);
  if(YEARS.length&&!YEARS.includes(YEAR))YEAR=YEARS[0];if(!YEARS.length)YEARS=[YEAR]}
const _gs=sb.auth.getSession.bind(sb.auth);
let GB=false,GD=false;
sb.auth.getSession=async function(){const r=await _gs.apply(null,arguments);if(!GB&&!GD&&r&&r.data&&r.data.session){GB=true;try{await fetchYears();GD=true}catch(e){console.error(e)}finally{GB=false}}return r};
window.SSY={get years(){return YEARS},get year(){return YEAR},set year(y){YEAR=y;try{localStorage.setItem('ss_year',String(y))}catch(_){}},now:NOW,fetchYears,addYear(y){if(!YEARS.includes(y))YEARS=[y].concat(YEARS).sort((a,b)=>b-a)}};
})();
