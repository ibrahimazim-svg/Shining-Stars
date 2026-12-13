/* Faster start-up. The portal loads its data in a long chain of one-after-another requests.
   This remembers which data requests the last start-up made and fires them all at once the next time,
   so the chain finds the answers ready. It also shows a Retry button if loading stalls.
   Included twice in portal.html: first right after supabase-js (patches fetch), then late (wraps load). */
(function(){
'use strict';
var KEY='ss_pf3';
if(window.__ff){
  /* ---- late: wrap load() ---- */
  var ff=window.__ff;
  if(typeof load!=='function')return;
  var _l=load;
  load=async function(){
    var timer=setTimeout(function(){
      try{var r=document.getElementById('root');if(!r||!r.querySelector('.sk'))return;
        r.innerHTML='<div class="pg"><div class="card" style="text-align:center;padding:28px 18px"><h2>Still loading…</h2><p class="sm mut" style="margin:8px 0 16px">The connection looks slow. Your data is safe.</p><button class="btn p" onclick="location.reload()">Try again</button></div></div>'}catch(e){}
    },20000);
    try{await ff.prefetch()}catch(e){}
    ff.rec=new Map();
    try{return await _l.apply(this,arguments)}
    finally{clearTimeout(timer);try{ff.save()}catch(e){}ff.rec=null}
  };
  return;
}
var rawFetch=window.fetch.bind(window),cache=new Map(),ff=window.__ff={rec:null,apikey:''};
function hdr(init,input){try{return new Headers((init&&init.headers)||(input&&input.headers)||undefined)}catch(e){return new Headers()}}
function key(url,h){return url+'|'+(h.get('range')||'')+'|'+(h.get('accept')||'')+'|'+(h.get('accept-profile')||'')}
window.fetch=function(input,init){
  var url,method='GET',h;
  try{url=typeof input==='string'?input:(input&&input.url)||String(input);method=((init&&init.method)||(input&&input.method)||'GET').toUpperCase();
    if(method!=='GET'||url.indexOf('/rest/v1/')<0)return rawFetch(input,init);
    h=hdr(init,input)}catch(e){return rawFetch(input,init)}
  var k=key(url,h),hit=cache.get(k);
  if(hit){cache.delete(k);if(Date.now()-hit.t<30000)return hit.p.then(function(r){return r?r.clone():rawFetch(input,init)})}
  if(ff.rec){var a=h.get('apikey');if(a)ff.apikey=a;
    var o={};['range','range-unit','accept','accept-profile','prefer'].forEach(function(n){var v=h.get(n);if(v)o[n]=v});
    ff.rec.set(k,{u:url,h:o})}
  return rawFetch(input,init)};
ff.save=function(){if(!ff.rec||!ff.rec.size)return;
  try{localStorage.setItem(KEY,JSON.stringify({a:ff.apikey,l:Array.from(ff.rec.values()).slice(0,60)}))}catch(e){}};
ff.prefetch=async function(){
  var d;try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(!d||!d.a||!d.l||!d.l.length)return;
  var s=(await sb.auth.getSession()).data.session;if(!s)return;
  d.l.forEach(function(x){
    var h=new Headers(x.h||{});h.set('apikey',d.a);h.set('Authorization','Bearer '+s.access_token);
    var k=key(x.u,h);
    var p=rawFetch(x.u,{headers:h}).then(function(r){return r.ok?r:null},function(){return null});
    cache.set(k,{p:p,t:Date.now()})})};
})();
