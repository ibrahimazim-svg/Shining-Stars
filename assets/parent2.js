/* Parent portal: ID card login, self-registration of new students, pending status, auto-sync. Loaded after parent.js, pcal.js. */
(function(){
const fld=(n,l,v,x)=>`<label class="f"><span>${l}</span><input name="${n}" value="${esc((v&&v[n])||'')}" ${x||''}></label>`;
const idOk=v=>/^[A-Za-z0-9]{4,20}$/.test(String(v||'').replace(/[\s-]/g,''));
const childFields=v=>`${fld('name','Student full name',v,'dir="auto" maxlength="120" required')}${fld('idc','Student ID card number',v,'autocapitalize="characters" autocomplete="off" maxlength="24" required')}
<div class="g2">${fld('dob','Date of birth',v,'type="date" max="'+today()+'" required')}<label class="f"><span>Gender</span><select name="gender" required><option value="">Choose</option>${['Male','Female'].map(g=>`<option ${v&&v.gender===g?'selected':''}>${g}</option>`).join('')}</select></label></div>
<div class="g2">${fld('address','Address',v,'dir="auto" maxlength="200" required')}${fld('island','Island',v,'dir="auto" maxlength="80" required')}</div>
<div class="g2">${fld('mother_name','Mother name',v,'dir="auto" maxlength="120"')}${fld('mother_phone','Mother phone',v,'type="tel" inputmode="tel" maxlength="30"')}${fld('father_name','Father name',v,'dir="auto" maxlength="120"')}${fld('father_phone','Father phone',v,'type="tel" inputmode="tel" maxlength="30"')}</div>`;

const _lv=loginView;
loginView=function(msg,ok,reg){_lv(msg,ok,reg);
R.innerHTML=R.innerHTML.replace("Sign in with your child's registration number.","Sign in with your child's ID card number.").replace('<span>Registration number</span>','<span>Student ID card number</span>')
.replace('First time? Your password is <b>0000</b>. You will be asked to choose a new one.','Account made by the school? Your first password is <b>0000</b> and you will choose a new one. Registered yourself? Use the password you chose.');
const f=R.querySelector('form[data-s=login]');if(f)f.insertAdjacentHTML('beforeend','<p class="sm mut mt" style="text-align:center">New to the school?</p><button type="button" class="btn blk mt2" data-a="reg-open">Register your child</button>')};
const _fs=forgotSheet;
forgotSheet=function(){_fs();const sh=document.querySelector('#ov .sh');if(sh)sh.innerHTML=sh.innerHTML.replace("child's registration number","child's ID card number").replace('<span>Registration number</span>','<span>Student ID card number</span>')};

function regView(msg,v){v=v||{};
R.innerHTML=`<div class="login">${brand('Parent Portal')}<form class="card" data-s="register" novalidate>${msg?`<div class="msg err" role="alert">${esc(msg)}</div>`:''}<h1 style="margin-bottom:4px">Register your child</h1><p class="mut sm" style="margin-bottom:16px">Create your account and send your child’s details. The school will approve the registration. You will sign in with your child’s ID card number.</p>
<h2 style="font-size:16px">Child</h2>${childFields(v)}
<h2 style="font-size:16px">Your account</h2>${fld('pname','Your full name',v,'dir="auto" maxlength="120" autocomplete="name" required')}
<label class="f"><span>Password (at least 6 characters)</span><input name="pw" type="password" autocomplete="new-password" minlength="6" required></label><label class="f"><span>Repeat password</span><input name="pw2" type="password" autocomplete="new-password" required></label>
<button class="btn p blk">Register</button><button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="reg-back">Back to sign in</button></form></div>`;window.scrollTo(0,0)}
function childSheet(){const k=kid()||{};return openSheet(`<h2>Register another child</h2><p class="mut sm mt2">The school will review the registration before your child is enrolled. You can already see it here as “pending”.</p><form data-s="reg-child" class="mt" novalidate>${childFields({address:k.address,island:k.island,mother_name:k.mother_name,mother_phone:k.mother_phone,father_name:k.father_name,father_phone:k.father_phone})}<div class="row"><button class="btn p fl">Send registration</button><button type="button" class="btn fl" data-a="close">Cancel</button></div></form>`)}
const chk=d=>{if(!(d.name||'').trim())return'Enter the student name.';if(!idOk(d.idc))return'Enter the student ID card number (4 to 20 letters or numbers).';if(!d.dob)return'Enter the date of birth.';if(!d.gender)return'Choose the gender.';
if(!(d.address||'').trim()||!(d.island||'').trim())return'Enter the address and island.';if(String((d.mother_phone||'')+(d.father_phone||'')).replace(/\D/g,'').length<7)return'Enter at least one parent phone number.';return''};
const args=d=>({p_id_card:d.idc,p_student_name:d.name,p_dob:d.dob,p_gender:d.gender,p_address:d.address,p_island:d.island,p_mother_name:d.mother_name||null,p_mother_phone:d.mother_phone||null,p_father_name:d.father_name||null,p_father_phone:d.father_phone||null});

const _vh=vHome;
vHome=function(){let h=_vh();const k=kid();if(!k)return h;
if(k.status==='pending')h=h.replace('<div class="grid">',`<div class="msg info" role="status">${ic('clock',16)} <b>Registration sent.</b> The school will review it and assign a class and fee. You can sign in any time to see the result.</div><div class="grid">`);
return h.replace('<dt>Registration</dt>',()=>`<dt>ID card</dt><dd>${esc(k.id_card||'–')}</dd><dt>Registration</dt>`)};
const _vf=vFees;
vFees=function(){const k=kid();return k&&k.status==='pending'?switcher()+`<div class="head"><div><h1>Fees</h1></div></div><div class="card"><p class="sm mut">Fees for ${esc(k.name)} will appear here after the school approves the registration.</p></div>`:_vf()};
const _vm=vMe;
vMe=function(){const h=_vm(),k=kid();if(!k)return h;
const det=`${switcher()}<div class="card"><div class="ch"><h2>${ic('user',18)} Student details</h2>${k.status==='active'?badge('Enrolled','ok'):k.status==='pending'?badge('Pending approval','warn'):badge(k.status)}</div><dl class="dl"><dt>Name</dt><dd dir="auto">${esc(k.name)}</dd><dt>ID card</dt><dd>${esc(k.id_card||'–')}</dd><dt>Registration</dt><dd>${esc(k.reg_no||'–')}</dd><dt>Class</dt><dd>${esc(k.class_name||'–')}</dd><dt>Born</dt><dd>${k.dob?esc(fdate(k.dob))+' · '+esc(ageOf(k.dob)):'–'}</dd><dt>Gender</dt><dd>${esc(k.gender||'–')}</dd><dt>Mother</dt><dd dir="auto">${esc(k.mother_name||'–')} ${esc(k.mother_phone||'')}</dd><dt>Father</dt><dd dir="auto">${esc(k.father_name||'–')} ${esc(k.father_phone||'')}</dd><dt>Address</dt><dd dir="auto">${esc([k.address,k.island].filter(Boolean).join(', ')||'–')}</dd>${k.status==='active'?`<dt>Monthly fee</dt><dd>MVR ${money(k.monthly_fee)}</dd>`:''}</dl></div>`;
const hd='<div class="head"><div><h1>Account</h1></div></div>',i=h.indexOf(hd);
let o=i<0?det+h:h.slice(0,i+hd.length)+det+h.slice(i+hd.length);
return o.replace('<button class="btn d blk" data-a="out">',()=>`<button class="btn blk" data-a="reg-child">${ic('plus',18)} Register another child</button><button class="btn d blk mt2" data-a="out">`)};
const _pg=page;
page=function(){if(P.kids.length)return _pg();const n=P.notes.slice(0,3);
return empty('users','No enrolled child','If you registered a child, the school will let you know here.')+n.map(x=>`<div class="msg" role="status"><b>${esc(x.title)}</b><div class="sm" dir="auto">${esc(x.body)}</div></div>`).join('')+`<button class="btn blk mt2" data-a="reg-child">${ic('plus',18)} Register a child</button><button class="btn d blk mt2" data-a="out">Sign out</button>`};

document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
if(a==='reg-open')return regView();if(a==='reg-back')return loginView();if(a==='reg-child')return childSheet()});
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset.s;if(s!=='register'&&s!=='reg-child')return;e.preventDefault();const d=fm(f);
if(s==='register')return guard(async()=>{const bad=chk(d)||(!(d.pname||'').trim()?'Enter your name.':(d.pw||'').length<6?'Use at least 6 characters for the password.':/^0+$/.test(d.pw)?'Please choose something other than 0000.':d.pw!==d.pw2?'The two passwords do not match.':'');
if(bad)return regView(bad,d);
const r=await sb.rpc('register_parent',Object.assign(args(d),{p_password:d.pw,p_parent_name:d.pname}));if(r.error)return regView(errText(r.error),d);
const em=await sb.rpc('parent_login_email',{p_reg:d.idc});const x=em.data&&await sb.auth.signInWithPassword({email:em.data,password:d.pw});
if(!x||x.error)return loginView('Registered! Sign in with your child’s ID card number and your password.',1,d.idc);await boot()});
if(s==='reg-child')return guard(async()=>{const bad=chk(d);if(bad)return toast(bad,true);await must(sb.rpc('register_child',args(d)));await load();closeSheet();draw();toast('Registration sent to the school')})});

if(!me&&R.querySelector('form[data-s=login]'))loginView();
let busy2=false;
async function sync(){if(!me||me.must_change_password||busy2||document.hidden||$('ov'))return;const ae=document.activeElement;if(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;
busy2=true;try{const a=JSON.stringify(P);await load();if(JSON.stringify(P)!==a&&!$('ov'))redraw()}catch(x){console.warn(x)}finally{busy2=false}}
setInterval(sync,40000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
})();
