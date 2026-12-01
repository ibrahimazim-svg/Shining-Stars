/* "Remember me" on the sign-in forms of the staff portal and the parent portal. Loaded last. */
(function(){
const KEY='ss_cred_'+(/parent/i.test(location.pathname)?'parent':'staff');
const get=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&v.u&&v.p?v:null}catch(e){return null}};
const put=v=>{try{v?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)}catch(e){}};
let pending=null,newPw=null;
function decorate(){const f=document.querySelector('form[data-s=login]');if(!f||f.querySelector('[name=remember]'))return;
const u=f.querySelector('[name=email],[name=reg]'),p=f.querySelector('[name=password]'),b=f.querySelector('button.btn.p');if(!u||!p||!b)return;
const c=get();if(c){if(!u.value)u.value=c.u;p.value=c.p}
const l=document.createElement('label');l.className='row nw';l.style.cssText='gap:10px;margin:2px 0 14px';
l.innerHTML='<input type="checkbox" name="remember" style="width:auto;min-height:0" checked><span class="sm">Remember my '+(u.name==='reg'?'registration number':'email')+' and password on this device</span>';
b.parentNode.insertBefore(l,b)}
new MutationObserver(decorate).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});decorate();
document.addEventListener('submit',e=>{const f=e.target,s=f.dataset&&f.dataset.s;
if(s==='login'){const u=f.querySelector('[name=email],[name=reg]'),p=f.querySelector('[name=password]'),r=f.querySelector('[name=remember]');pending=r?{keep:r.checked,u:(u.value||'').trim(),p:p.value}:null}
if(s==='firstpw'||s==='pw'){const a=f.querySelector('[name=a]');newPw=a?a.value:null}},true);
if(typeof sb!=="undefined")sb.auth.onAuthStateChange(ev=>{
if(ev==='SIGNED_IN'&&pending){const x=pending;pending=null;put(x.keep&&x.u&&x.p?{u:x.u,p:x.p}:null)}
if(ev==='USER_UPDATED'&&newPw){const c=get();if(c)put({u:c.u,p:newPw});newPw=null}});
})();
