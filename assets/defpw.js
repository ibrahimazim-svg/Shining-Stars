/* Default parent password is now "welcome@123" (login = student ID card number). Updates the on-screen instructions in both portals. */
(function(){
const RE=/(^|[^0-9A-Za-z])0000(?![0-9A-Za-z])/g,NEW='welcome@123';
function fix(n){if(n.nodeType===3){if(n.nodeValue.indexOf('0000')>-1){const v=n.nodeValue.replace(RE,(m,p)=>p+NEW);if(v!==n.nodeValue)n.nodeValue=v}return}
if(n.nodeType!==1||/^(SCRIPT|STYLE|INPUT|TEXTAREA)$/.test(n.tagName))return;
for(let c=n.firstChild;c;c=c.nextSibling)fix(c)}
const mo=new MutationObserver(ms=>{mo.disconnect();try{ms.forEach(m=>{if(m.type==='characterData')fix(m.target);m.addedNodes.forEach(fix)})}finally{go()}});
function go(){mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
fix(document.body);go();
})();
