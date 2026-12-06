/* Admin only: on a student's sheet, send the parent login by Telegram to the mother's registered number. Loaded after portfolio.js. */
(function(){
const URL_='https://shining-stars-pi.vercel.app/parent',PW='welcome@123';
const num=s=>{const t=String(s||'').split(/[^0-9]+/).filter(Boolean).map(x=>x.length===10&&x.slice(0,3)==='960'?x.slice(3):x).find(x=>x.length===7);return t||''};
const msg=(s,login)=>`Shining Stars Pre-school - Parent Portal\nStudent: ${s.name}\nLogin (ID card no.): ${login}\nPassword: ${PW}\nLink: ${URL_}\nYou will be asked to choose a new password the first time you sign in.`;
let cur='';
function inject(id){
  if(!isAdmin())return;
  const s=stu(id),p=s&&parentOf(id),sh=[...document.querySelectorAll('#ov .sh')].pop();if(!s||!p||!sh)return;
  const card=[...sh.querySelectorAll('.card.flat')].find(c=>/Parent account/.test(c.textContent));if(!card||card.querySelector('#tgbox'))return;
  const login=(s.id_card||s.reg_no||'').trim(),ph=num(s.mother_phone)||num(s.father_phone),w=document.createElement('div');w.id='tgbox';w.className='mt2';
  if(!p.must_change_password)w.innerHTML=`<p class="xs mut">The parent has already chosen their own password, so it cannot be sent. Use “Reset to default” first if they need a new one.</p>`;
  else if(!login)w.innerHTML=`<p class="xs mut">Add the ID card number first.</p>`;
  else{cur=msg(s,login);w.innerHTML=`<div class="xs mut" style="margin-bottom:8px">Telegram message with the login and default password${ph?` to <b dir="ltr">+960 ${ph}</b>`:''}.</div><div class="row">${ph?`<a class="btn p fl" data-tg="send" href="https://t.me/+960${ph}" target="_blank" rel="noopener">${ic('send',16)} Send via Telegram</a>`:''}<a class="btn fl" data-tg="pick" href="https://t.me/share/url?url=${encodeURIComponent(URL_)}&text=${encodeURIComponent(cur)}" target="_blank" rel="noopener">Choose contact</a><button type="button" class="btn fl" data-tg="copy">Copy message</button></div><p class="xs mut" style="margin-top:8px">The message is copied automatically. Paste it into the chat. Works if the number is on Telegram.</p>`}
  card.appendChild(w)}
const _ss=stuSheet;
stuSheet=function(){const r=_ss.apply(this,arguments);try{inject(arguments[0])}catch(e){console.error(e)}return r};
document.addEventListener('click',e=>{const t=e.target.closest('[data-tg]');if(!t||!isAdmin()||!cur)return;const k=t.dataset.tg;
  if(k==='pick')return;
  try{navigator.clipboard.writeText(cur).then(()=>toast(k==='copy'?'Message copied':'Message copied. Paste it in the Telegram chat.'),()=>toast('Could not copy. Select the text manually.',true))}catch(_){toast('Could not copy.',true)}},true);
})();
