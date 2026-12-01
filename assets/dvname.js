/* Dhivehi student name: required field in the add/edit student form (admin + teacher). Loaded after portal.js. */
(function(){
const THAANA=/[ހ-޿]/;
let pending=null,timer=0;
const _sf=stuForm;
stuForm=function(s){let h=_sf(s);s=s||{};
const f=`<label class="f"><span>Student name in Dhivehi * · ދަރިވަރުގެ ނަން</span><input name="name_dv" dir="rtl" lang="dv" maxlength="120" value="${esc(s.name_dv||'')}" required placeholder="ދަރިވަރުގެ ނަން ޖަހާ" style="font-size:17px;font-family:'Noto Sans Thaana','MV Elaaf',sans-serif"></label>`;
const i=h.indexOf('name="name"');if(i<0)return h;const j=h.indexOf('</label>',i);return j<0?h:h.slice(0,j+8)+f+h.slice(j+8)};
document.addEventListener('submit',e=>{const f=e.target;if(!f||f.dataset.s!=='stu-save')return;
const v=((f.elements.name_dv||{}).value||'').trim();
if(!v||!THAANA.test(v)){e.preventDefault();e.stopImmediatePropagation();toast(v?'Dhivehi name must be written in Dhivehi (Thaana) letters':'Enter the student name in Dhivehi',true);try{f.elements.name_dv.focus()}catch(_){}return}
pending=v;clearTimeout(timer);timer=setTimeout(()=>{pending=null},15000)},true);
const _from=sb.from.bind(sb);
sb.from=function(t){const q=_from(t);if(t!=='students')return q;
const wrap=k=>{const o=q[k].bind(q);q[k]=function(row,...r){if(pending&&row&&typeof row==='object'&&!Array.isArray(row)){row=Object.assign({},row,{name_dv:pending});if(k==='insert'||k==='update'){pending=null}}return o(row,...r)}};
wrap('insert');wrap('update');return q};
})();
