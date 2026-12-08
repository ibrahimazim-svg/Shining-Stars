/* Top bar and bottom bar restyle (same colours): frosted glass bar with rounded bottom corners, rounded logo, portal name as a small tag, rounded square buttons; bottom bar rounded with a pill on the active item. Staff, admin and parent portals. Loaded last. */
(function(){
const st=document.createElement('style');
st.textContent=`.bar{background:var(--sf);background:color-mix(in srgb,var(--sf) 80%,transparent);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);border-bottom:1px solid var(--line);border-radius:0 0 22px 22px;box-shadow:0 10px 24px -14px rgba(0,0,0,.28);padding-top:calc(12px + env(safe-area-inset-top));padding-bottom:12px;gap:12px}
.bar .brand{gap:12px}.bar .brand img{width:46px;height:46px;border-radius:14px;border:1px solid var(--line);box-shadow:0 2px 8px -3px rgba(0,0,0,.25)}
.bar .brand b{font-size:15px;letter-spacing:.02em}
.bar .brand span{display:inline-block;margin-top:3px;padding:1px 9px;border-radius:99px;background:var(--brand-s);color:var(--brand-d);font-size:11px;font-weight:600;line-height:17px}
.bar .btn.s{width:44px;min-width:44px;height:44px;min-height:44px;padding:0;border-radius:14px;display:inline-grid;place-items:center;border:1px solid var(--line);background:var(--sf2);box-shadow:0 2px 8px -4px rgba(0,0,0,.25)}
.bnav{background:var(--sf);background:color-mix(in srgb,var(--sf) 82%,transparent);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);border-top:1px solid var(--line);border-radius:22px 22px 0 0;box-shadow:0 -10px 24px -14px rgba(0,0,0,.28);padding:8px 8px calc(8px + env(safe-area-inset-bottom))}
.bnav button{border-radius:16px;padding:8px 2px}
.bnav button[aria-current=page]{background:var(--brand-s)}.bnav button[aria-current=page]::before{display:none}`;
document.head.appendChild(st);
})();
