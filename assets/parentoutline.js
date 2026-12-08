/* Parent portal: red outline on every bar (card) */
(function(){
const st=document.createElement('style');
st.textContent=`.card{border:1.5px solid var(--brand)!important}`;
document.head.appendChild(st);
})();
