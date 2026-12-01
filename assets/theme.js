(function(){
var K='ss-theme',d=document.documentElement,sc=document.currentScript,set=(sc&&sc.getAttribute('data-tokens'))||'ui';
var T={
ui:{light:'--bg:#F5F4F6;--sf:#fff;--sf2:#FAF9FB;--ink:#17141A;--mut:#6F6872;--line:#E8E4EA;--brand:#D6191F;--brand-d:#B0121A;--brand-s:#FDECEC;--ok:#12805A;--ok-s:#E2F5EC;--warn:#955300;--warn-s:#FDF0D5;--bad:#BE242B;--bad-s:#FCE8E9;--info:#2456C9;--info-s:#E6EEFC;--on:#fff;--sh:0 1px 2px rgba(23,20,26,.05),0 6px 18px rgba(23,20,26,.05)',
dark:'--bg:#0F0D10;--sf:#1A171C;--sf2:#201C23;--ink:#F4F0F5;--mut:#A79EAB;--line:#322D36;--brand:#F0484F;--brand-d:#FF8A90;--brand-s:#3A1A1D;--ok:#4CC38A;--ok-s:#153024;--warn:#E8B655;--warn-s:#3A2D12;--bad:#FF7A84;--bad-s:#3F1A1E;--info:#7BA3FF;--info-s:#17254A;--on:#170A0C;--sh:none'},
form:{light:'--bg:#F3F2F4;--surface:#fff;--ink:#1B1618;--muted:#6B6367;--line:#E0DBDD;--red:#D6191F;--red-ink:#B0121A;--red-soft:#FCE9EA;--ok:#17794F;--ok-soft:#E3F4EB;--bad:#A31621;--bad-soft:#FBE4E6;--on-red:#fff',
dark:'--bg:#110E10;--surface:#1D191B;--ink:#F3EFF0;--muted:#A99FA3;--line:#342E31;--red:#F0484F;--red-ink:#FF8A90;--red-soft:#3A1A1D;--ok:#4CC38A;--ok-soft:#173226;--bad:#FF7A84;--bad-soft:#3F1A1E;--on-red:#140A0C'}
}[set]||{};
var st=document.createElement('style');
st.textContent=':root[data-theme=light]{'+T.light+';color-scheme:light}:root[data-theme=dark]{'+T.dark+';color-scheme:dark}'+
'.thm{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}.thm-float{position:fixed;top:max(12px,env(safe-area-inset-top));inset-inline-end:max(12px,env(safe-area-inset-right));z-index:50}'+
'.thm-form{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;padding:6px 10px;font:inherit;line-height:1}';
document.head.appendChild(st);
function get(){try{return localStorage.getItem(K)==='dark'?'dark':'light'}catch(e){return'light'}}
function cur(){return d.getAttribute('data-theme')==='dark'?'dark':'light'}
var ICON={moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'};
function paint(b){var dk=cur()==='dark',t=b.getAttribute('data-txt');
b.setAttribute('aria-label',dk?'Switch to light theme':'Switch to dark theme');
b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(dk?ICON.sun:ICON.moon)+'"/></svg>'+(t?'<span>'+(dk?'Light theme':'Dark theme')+'</span>':'')}
function apply(t){d.setAttribute('data-theme',t);var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',t==='dark'?'#0F0D10':'#D6191F');var l=document.querySelectorAll('.thm');for(var i=0;i<l.length;i++)paint(l[i])}
apply(get());
function mk(cls,txt,style){var b=document.createElement('button');b.type='button';b.className='thm '+cls;if(txt)b.setAttribute('data-txt','1');if(style)b.setAttribute('style',style);paint(b);return b}
function ensure(){
var l,i,h;
l=document.querySelectorAll('.bar:not([data-thm])');for(i=0;i<l.length;i++){h=l[i];h.setAttribute('data-thm','1');h.appendChild(mk('btn s'))}
l=document.querySelectorAll('.side:not([data-thm])');for(i=0;i<l.length;i++){h=l[i];h.setAttribute('data-thm','1');h.appendChild(mk('btn blk','1','margin-top:8px;min-height:40px;font-size:14px'))}
l=document.querySelectorAll('.login:not([data-thm])');for(i=0;i<l.length;i++){h=l[i];h.setAttribute('data-thm','1');h.appendChild(mk('btn s thm-float'))}
l=document.querySelectorAll('header .lang:not([data-thm])');for(i=0;i<l.length;i++){h=l[i];h.setAttribute('data-thm','1');h.parentNode.insertBefore(mk('thm-form'),h)}
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.thm');if(!b)return;var n=cur()==='dark'?'light':'dark';try{localStorage.setItem(K,n)}catch(x){}apply(n)});
new MutationObserver(ensure).observe(d,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',ensure);
})();
