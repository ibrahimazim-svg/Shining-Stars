/* Cover pages tab: kids-style red notebook covers. Choose a subject, then download a cover (PDF) for one student or a whole class.
   Arabi + Dhivehi = Dhivehi cover, A5. English + Mathematics = English cover, A5. My Reading Log = A4. The preview is interactive (tap to sparkle). Loaded after portfolio.js. */
(function(){
const SCH='Shining Stars Pre-school',SCH_DV='ޝައިނިންގ ސްޓާރސް ޕްރީ-ސުކޫލް',TT='ކަވަރ ޕޭޖް';
const R='#D6191F',D='#8f1013',LR='#ff6b6e',PK='#ffd9da',Y='#FFC93C',YD='#d99a00',K='#4a1214',TINT='#fdecec';
const SUBJ={
 arabi:{en:'Arabi',dv:'ޢަރަބި',lang:'dv',size:'a5',letters:['أ','ب','ت'],lf:"'Noto Naskh Arabic','Amiri','Geeza Pro','Traditional Arabic','Arial',serif",art:'arabi'},
 dhivehi:{en:'Dhivehi',dv:'ދިވެހި',lang:'dv',size:'a5',letters:['ހ','ށ','ނ'],lf:"'MV Waheed','Faruma',sans-serif",art:'dhivehi'},
 english:{en:'English',lang:'en',size:'a5',letters:['A','B','C'],lf:"'Public Sans',system-ui,sans-serif",art:'english'},
 maths:{en:'Mathematics',lang:'en',size:'a5',letters:['1','2','3'],lf:"'Public Sans',system-ui,sans-serif",art:'maths'},
 reading:{en:'My Reading Log',lang:'en',size:'a4',art:'reading'}};
const ORDER=['arabi','dhivehi','english','maths','reading'];
const SZ={a5:{mm:[148,210],px:560,name:'A5'},a4:{mm:[210,297],px:794,name:'A4'}};
const L={en:{n:'Name',c:'Class'},dv:{n:'ނަން',c:'ކުލާސް'}};
TABS.admin.splice(Math.max(0,TABS.admin.findIndex(t=>t[0]==='portfolio'))+1,0,['covers','Cover pages · '+TT,'book']);
TABS.teacher.splice(Math.max(0,TABS.teacher.findIndex(t=>t[0]==='portfolio'))+1,0,['covers','Cover pages · '+TT,'book']);
ui.cvs='arabi';ui.cvc='';ui.cvq='';ui.cvid=null;
const st=document.createElement('style');
st.textContent=`.cv{position:relative;box-sizing:border-box;background:#fff8f7;color:#2a1011;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden;font-family:'Public Sans','Noto Sans Thaana',system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cv *{box-sizing:border-box}
.cv-bg{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.cv-top,.cv-bot{position:relative;width:100%;flex:none;color:#fff}
.cv-top{height:16u}.cv-bot{height:13u;margin-top:auto}
.cv-top svg,.cv-bot svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.cv-top b{position:relative;display:block;font-size:3.5u;line-height:1;padding-top:3.4u;letter-spacing:.05em;text-transform:uppercase}
.cv-bot span{position:absolute;left:0;right:0;bottom:3.2u;font-size:2.8u;font-weight:700;letter-spacing:.05em}
.cv-bd{position:relative;flex:none;width:17u;height:17u;margin-top:-6u;border-radius:50%;background:#fff;border:1.1u solid ${R};box-shadow:0 .8u 0 ${D};display:flex;align-items:center;justify-content:center}
.cv-bd img{width:11.6u;height:11u;object-fit:contain;display:block}
.cv-tbx{position:relative;flex:none;margin-top:2.6u;max-width:92%}
.cv-ti{margin:0;display:inline-block;background:${R};color:#fff;border-radius:7u;padding:1.4u 7.5u 1.6u;box-shadow:0 1.1u 0 ${D};font-weight:800;line-height:1.2}
.cv-ti.dv{font:400 10.5u/1.25 'MV Waheed','Faruma',sans-serif;padding:.6u 9u 1.2u}.cv-ti.en{font-size:8.6u;letter-spacing:.02em;text-transform:uppercase}.cv-ti.sm{font-size:7.2u;padding:1.6u 6u 1.8u}
.cv-tbx svg{position:absolute;width:6u;height:6u;top:-2.2u}.cv-tbx svg.l{left:-1.5u}.cv-tbx svg.r{right:-1.5u;top:auto;bottom:-2u}
.cv-art{position:relative;flex:1 1 auto;min-height:20u;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6u;margin-top:1.4u}
.cv-sc{display:block;flex:none;overflow:visible}.cv-sc.dvs{overflow:hidden;border-radius:4u}
.cv-row{display:flex;align-items:center;justify-content:center;gap:3.6u;flex:none}
.cv-tl{width:14u;height:14u;border-radius:3.6u;background:#fff;border:.9u solid ${R};color:${R};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:9.4u;line-height:1;box-shadow:0 1u 0 ${D};--r:0deg;transform:rotate(var(--r))}
.cv-tl:nth-child(1){--r:-7deg;background:${R};border-color:${D};color:#fff}.cv-tl:nth-child(2){--r:3deg;background:${Y};border-color:${YD};color:${D}}.cv-tl:nth-child(3){--r:7deg}
.cv-tl.d{font-size:12.5u;padding-top:.3u}
.cv-mc{position:absolute;width:14u;height:14u;display:block;transform-origin:50% 90%}
.cv-dc{position:absolute;display:block}
.cv-f{position:relative;width:calc(100% - 14u);flex:none;margin:1.6u 0 2.2u;background:#fff;border:.9u solid ${R};border-radius:4u;box-shadow:0 1u 0 ${D};padding:.9u 3.4u 1u;display:flex;flex-direction:column;gap:.3u}
.cv-f>div{text-align:start;border-bottom:.5u dashed ${LR};padding:.1u 0 .6u}.cv-f>div:last-child{border-bottom:0;padding-bottom:0}
.cv-f small{display:block;font-size:2.3u;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:${R}}
.cv-f span{display:block;font-size:4.2u;line-height:1.25;font-weight:700;margin-top:.1u;overflow-wrap:anywhere}
.cv.dv .cv-f small{font:400 3.6u/1.3 'Faruma',sans-serif;letter-spacing:0;text-transform:none}
.cv.dv .cv-f span{font:400 5.8u/1.35 'MV Waheed','Faruma',sans-serif;text-align:right}
.cv.dv .cv-top b,.cv.dv .cv-bot span{font-family:'MV Waheed','Faruma',sans-serif;font-weight:400;letter-spacing:0;text-transform:none}.cv.dv .cv-top b{font-size:5u;line-height:1.1;padding-top:3u}.cv.dv .cv-bot span{font-size:4u;bottom:4.2u;line-height:1.2}
.cv-pv{overflow:hidden;border:1px solid var(--line,#e3e3e3);border-radius:10px;margin:10px auto;background:#eee;touch-action:manipulation}.cv-pv>div{transform-origin:0 0}
.cvch{display:flex;flex-wrap:wrap;gap:8px}.cvch button{border:2px solid ${R};background:#fff;color:${R};border-radius:999px;padding:8px 14px;font:700 14px/1.2 inherit;cursor:pointer;min-height:40px}.cvch button.on{background:${R};color:#fff;box-shadow:0 3px 0 ${D}}
.cv-live .cv-fl{animation:cvfl 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.cv-live .cv-tw{animation:cvtw 1.9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.cv-live .cv-tl{animation:cvtile 3.6s ease-in-out infinite}.cv-live .cv-tl:nth-child(2){animation-delay:.4s}.cv-live .cv-tl:nth-child(3){animation-delay:.8s}
.cv-live .cv-mc{animation:cvmc 2.8s ease-in-out infinite}
.cv-live .cv-mc.jump,.cv-live .cv-tl.pop{animation:cvjump .7s ease-out}
.cv-live .cv{cursor:pointer}
.cv-bs{position:absolute;display:block;pointer-events:none;width:5u;height:5u;margin:-2.5u 0 0 -2.5u;animation:cvbs .85s ease-out forwards}
@keyframes cvfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.6u)}}
@keyframes cvtw{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(.55) rotate(25deg);opacity:.55}}
@keyframes cvtile{0%,100%{transform:rotate(var(--r)) translateY(0)}50%{transform:rotate(calc(var(--r)*-1)) translateY(-1.2u)}}
@keyframes cvmc{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) translateY(-.8u)}}
@keyframes cvjump{0%{transform:translateY(0) scale(1)}35%{transform:translateY(-5u) scale(1.18) rotate(-12deg)}70%{transform:translateY(0) scale(.94)}100%{transform:translateY(0) scale(1)}}
@keyframes cvbs{from{transform:translate(0,0) scale(.4) rotate(0);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(1.2) rotate(200deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.cv-live *{animation:none!important}}`.replace(/(-?[\d.]*\d)u\b/g,'calc(var(--u)*$1)');
document.head.appendChild(st);
let LG='assets/logo.svg';
const lgP=fetch('assets/logo.svg').then(r=>r.text()).then(t=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([t.replace('width="586" height="552"','width="1000" height="942"')],{type:'image/svg+xml'})),i=new Image();
i.onload=()=>{try{const c=document.createElement('canvas');c.width=1000;c.height=942;c.getContext('2d').drawImage(i,0,0,1000,942);LG=c.toDataURL('image/png')}catch(e){console.error(e)}URL.revokeObjectURL(u);ok()};i.onerror=()=>ok();i.src=u})).catch(()=>{});
/* shapes */
const SP='M0 -1L.3 -.3L1 -.25L.45 .2L.6 .95L0 .55L-.6 .95L-.45 .2L-1 -.25L-.3 -.3Z';
const gs=(x,y,s,c,cls)=>`<g class="${cls||'cv-tw'}"><path transform="translate(${x} ${y}) scale(${s})" d="${SP}" fill="${c||Y}"/></g>`;
const sv=(inner,w,h)=>`<svg class="cv-sc" viewBox="0 0 100 44" style="width:${w||78}u;height:${h||34.3}u">${inner}</svg>`;
const mascot=(sty,cls)=>`<div class="cv-mc ${cls||''}" style="${sty}"><svg viewBox="0 0 24 24" style="width:100%;height:100%;display:block"><path d="M12 1.5l3 7 7.5.7-5.7 5 1.8 7.4L12 17.6l-6.6 4 1.8-7.4-5.7-5L9 8.5z" fill="${Y}" stroke="${YD}" stroke-width=".8" stroke-linejoin="round"/><circle cx="9.9" cy="10.6" r="1.05" fill="${K}"/><circle cx="14.1" cy="10.6" r="1.05" fill="${K}"/><circle cx="10.25" cy="10.25" r=".38" fill="#fff"/><circle cx="14.45" cy="10.25" r=".38" fill="#fff"/><path d="M9.9 13.1Q12 15.4 14.1 13.1" stroke="${K}" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="8.1" cy="12.9" r="1.1" fill="${LR}" opacity=".6"/><circle cx="15.9" cy="12.9" r="1.1" fill="${LR}" opacity=".6"/></svg></div>`;
const tiles=S=>`<div class="cv-row">${S.letters.map(l=>`<div class="cv-tl${S.lang==='dv'?' d':''}" style="font-family:${S.lf}">${l}</div>`).join('')}</div>`;
const ops=()=>['+','−','×','÷'].map((o,i)=>`<span class="cv-dc cv-tw" style="${['left:4%;top:1%','right:4%;top:1%','right:3%;bottom:3%','right:14%;bottom:3%'][i]};width:7u;height:7u;border-radius:50%;background:${i%2?Y:R};color:${i%2?D:'#fff'};font:800 5.2u/1.3 'Public Sans',sans-serif;text-align:center;box-shadow:0 .6u 0 ${D}">${o}</span>`).join('');
const SC={
arabi:()=>sv(`<ellipse cx="50" cy="42" rx="50" ry="7" fill="${PK}"/>
<path d="M16 3.2A9 9 0 1 0 16 18.8A7.8 7.8 0 1 1 16 3.2Z" fill="${Y}" class="cv-fl"/>
<rect x="19" y="17" width="7" height="25" rx="1" fill="#fff" stroke="${D}" stroke-width=".9"/><path d="M18 17L22.5 7L27 17Z" fill="${R}"/><circle cx="22.5" cy="5.6" r="1.3" fill="${Y}"/><path d="M21 24h3v5h-3z" fill="${PK}"/>
<rect x="74" y="17" width="7" height="25" rx="1" fill="#fff" stroke="${D}" stroke-width=".9"/><path d="M73 17L77.5 7L82 17Z" fill="${R}"/><circle cx="77.5" cy="5.6" r="1.3" fill="${Y}"/><path d="M76 24h3v5h-3z" fill="${PK}"/>
<rect x="30" y="27" width="40" height="15" fill="#fff" stroke="${D}" stroke-width=".9"/>
<path d="M31 27A19 19 0 0 1 69 27Z" fill="${R}" stroke="${D}" stroke-width=".9"/><path d="M39 26A11 11 0 0 1 61 26" fill="none" stroke="#fff" stroke-width=".9" opacity=".55"/>
<path d="M50 8V3.4" stroke="${D}" stroke-width="1"/><path d="M52 .6A2.6 2.6 0 1 0 52 5.8A2.1 2.1 0 1 1 52 .6Z" fill="${Y}"/>
<path d="M45 42V35A5 5 0 0 1 55 35V42Z" fill="${D}"/><path d="M33.5 42V36A2.5 2.5 0 0 1 38.5 36V42Z" fill="${PK}" stroke="${D}" stroke-width=".5"/><path d="M61.5 42V36A2.5 2.5 0 0 1 66.5 36V42Z" fill="${PK}" stroke="${D}" stroke-width=".5"/>
<path d="M91 0V8" stroke="${D}" stroke-width=".6"/><g class="cv-fl"><path d="M91 8L88.4 11.2H93.6Z" fill="${D}"/><rect x="88.4" y="11.2" width="5.2" height="9" rx="1.8" fill="${R}"/><rect x="89.9" y="12.8" width="2.2" height="5.4" rx="1" fill="${Y}"/><rect x="89" y="20" width="4" height="1.6" rx=".8" fill="${D}"/></g>
${gs(34,6,2.4)}${gs(66,12,1.9,LR)}${gs(8,28,1.8,YD)}${gs(96,32,1.6)}`),
dhivehi:()=>sv(`<rect width="100" height="44" rx="6" fill="#fff0ee"/><g class="cv-fl"><circle cx="82" cy="11" r="6" fill="${Y}"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M82 2.2V.2" stroke="${Y}" stroke-width="1.5" stroke-linecap="round" transform="rotate(${a} 82 11)"/>`).join('')}</g>
<path d="M0 33Q6 30 12.5 33T25 33T37.5 33T50 33T62.5 33T75 33T87.5 33T100 33V44H0Z" fill="${PK}"/><path d="M0 37Q6 34 12.5 37T25 37T37.5 37T50 37T62.5 37T75 37T87.5 37T100 37V44H0Z" fill="${LR}" opacity=".55"/><path d="M0 41Q6 38.5 12.5 41T25 41T37.5 41T50 41T62.5 41T75 41T87.5 41T100 41V44H0Z" fill="${R}" opacity=".85"/>
<ellipse cx="26" cy="35" rx="24" ry="5.6" fill="#ffe7a6"/>
<path d="M25 35C27 27 29 20 33 12" stroke="${D}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
${[-70,-25,25,150,200,245].map((a,i)=>`<g transform="rotate(${a} 33 12)"><path d="M33 12Q41 5 51 11Q41 9.4 33 12Z" fill="${i%2?LR:R}"/></g>`).join('')}
<circle cx="32.2" cy="14" r="1.4" fill="${Y}"/><circle cx="34.8" cy="14.6" r="1.4" fill="${Y}"/>
<g class="cv-fl"><path d="M58 31H88L84 36.4H62Z" fill="${R}" stroke="${D}" stroke-width=".7"/><path d="M60 33H86" stroke="${Y}" stroke-width="1"/><path d="M73 31V16" stroke="${D}" stroke-width="1"/><path d="M73.8 17L73.8 30L85 30Z" fill="#fff" stroke="${D}" stroke-width=".7"/><path d="M73 16L69.4 17.6L73 19.2Z" fill="${Y}"/></g>
<path d="M50 9q3 -3 6 0q3 -3 6 0" stroke="${D}" stroke-width=".9" fill="none" stroke-linecap="round"/>
${gs(10,8,1.8)}${gs(46,21,1.4,LR)}`),
english:()=>sv(`<path d="M52 11C45 6 36 6 30 8V33C36 31 45 31 52 36Z" fill="#fff" stroke="${R}" stroke-width="1.2" stroke-linejoin="round"/><path d="M52 11C59 6 68 6 74 8V33C68 31 59 31 52 36Z" fill="#fff" stroke="${R}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M34 13C39 12 44 13 48 15M34 18C39 17 44 18 48 20M34 23C39 22 44 23 48 25M56 15C60 13 65 12 70 13M56 20C60 18 65 17 70 18" stroke="${PK}" stroke-width="1.1" fill="none"/>
<path d="M57 26Q60 22 63 26T69 26" stroke="${R}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M20 40C9 40 6 30 11 25.5C14.5 23 17 25 20 25C23 25 25.5 23 29 25.5C34 30 31 40 20 40Z" fill="${R}"/><path d="M20 25Q20 19 26 17.5Q26 23 20 25Z" fill="${Y}"/><path d="M13 29Q14 26.5 17 26" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".6"/>
<g class="cv-fl"><g transform="rotate(-32 86 24)"><rect x="70" y="21" width="24" height="6.4" rx="1" fill="${Y}"/><path d="M70 21L62 24.2L70 27.4Z" fill="#f1d8b4"/><path d="M62 24.2L64.4 23.2V25.2Z" fill="${K}"/><rect x="94" y="21" width="4.2" height="6.4" rx="1.2" fill="${R}"/><path d="M72 23.2H94M72 25.2H94" stroke="${YD}" stroke-width=".5"/></g></g>
${gs(42,3,2.2)}${gs(92,6,1.8,LR)}${gs(4,10,1.6,YD)}`),
maths:()=>sv(`<rect x="28" y="5" width="44" height="32" rx="3.5" fill="#fff" stroke="${D}" stroke-width="1.8"/>
${[12,19.5,27,34.5].map(y=>`<path d="M31 ${y}H69" stroke="${D}" stroke-width=".6"/>`).join('')}
${[[12,[0,1,2,3],R],[19.5,[0,1,2],Y],[27,[0,1,6,7],LR],[34.5,[0,1,2,3,4],D]].map(([y,ix,c])=>ix.map(i=>`<circle cx="${34+i*3.9+(i>3?6:0)}" cy="${y}" r="2.4" fill="${c}" stroke="#fff" stroke-width=".4"/>`).join('')).join('')}
<path d="M5 39L26 39L5 13Z" fill="${PK}" stroke="${R}" stroke-width="1.2" stroke-linejoin="round"/><path d="M9 34L9 27L14 34Z" fill="#fff" stroke="${R}" stroke-width=".6"/>
<g class="cv-fl"><g transform="rotate(-24 87 24)"><rect x="75" y="19" width="24" height="7.4" rx="1" fill="${Y}" stroke="${YD}" stroke-width=".7"/><path d="M78 19v3M81 19v2M84 19v3M87 19v2M90 19v3M93 19v2M96 19v3" stroke="${D}" stroke-width=".6"/></g></g>
${gs(50,1.5,1.8)}${gs(93,38,1.5,LR)}${gs(6,5,1.6,YD)}`)  ,
reading:()=>sv(`<ellipse cx="50" cy="41.5" rx="50" ry="6" fill="${PK}"/>
<rect x="3" y="30" width="22" height="5.4" rx="1" fill="${R}"/><rect x="5" y="24.6" width="19" height="5.4" rx="1" fill="${Y}"/><rect x="2" y="35.4" width="24" height="5.6" rx="1" fill="${D}"/><path d="M8 32.7h8M9 27.3h7" stroke="#fff" stroke-width=".7" opacity=".7"/>
<path d="M50 20C41 14 28 14 20 17V38C28 35 41 35 50 41Z" fill="#fff" stroke="${R}" stroke-width="1.3" stroke-linejoin="round"/><path d="M50 20C59 14 72 14 80 17V38C72 35 59 35 50 41Z" fill="#fff" stroke="${R}" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M25 22C32 20 40 21 46 24M25 27C32 25 40 26 46 29M25 32C32 30 40 31 46 34M54 24C60 21 68 20 75 22M54 29C60 26 68 25 75 27" stroke="${PK}" stroke-width="1.2" fill="none"/>
<path d="M66 15V29L69 26.6L72 29V16Z" fill="${R}"/>
<g class="cv-fl"><path d="M46 17C42 8 52 4 55 10S64 11 66 7" stroke="${LR}" stroke-width="5.4" fill="none" stroke-linecap="round"/><circle cx="68" cy="6" r="5" fill="${Y}" stroke="${YD}" stroke-width=".7"/><circle cx="66" cy="5" r="2.1" fill="#fff" stroke="${D}" stroke-width=".7"/><circle cx="71" cy="5" r="2.1" fill="#fff" stroke="${D}" stroke-width=".7"/><path d="M68 5H69" stroke="${D}" stroke-width=".7"/><circle cx="66.2" cy="5.2" r=".8" fill="${K}"/><circle cx="71.2" cy="5.2" r=".8" fill="${K}"/><path d="M66.8 8.4Q68.6 10 70.6 8.4" stroke="${K}" stroke-width=".8" fill="none" stroke-linecap="round"/></g>
${gs(86,10,2.4)}${gs(94,26,1.8,LR)}${gs(34,6,2)}${gs(80,34,1.4,YD)}`,84,37)};
function art(k,S){const a=S.art;
 if(a==='reading')return SC.reading()+`<div class="cv-row">${[0,1,2,3,4].map(i=>`<svg viewBox="-1.2 -1.2 2.4 2.4" style="width:6.4u;height:6.4u" class="${i%2?'cv-tw':'cv-fl'}"><path d="${SP}" fill="${i<4?Y:'none'}" stroke="${YD}" stroke-width=".13" stroke-linejoin="round"/></svg>`).join('')}</div>`+mascot('left:5%;bottom:2%;width:15u;height:15u','');
 if(a==='maths')return SC.maths()+tiles(S)+ops()+mascot('left:3%;bottom:1%;width:13u;height:13u','');
 return (a==='dhivehi'?SC[a]().replace('class="cv-sc"','class="cv-sc dvs"'):SC[a]())+tiles(S)+mascot('left:3%;bottom:1%;width:13u;height:13u','')}
function year(){const y=window.SSYEAR&&SSYEAR();return y?String(y):''}
const U=h=>h.replace(/style="([^"]*)"/g,(m,v)=>'style="'+v.replace(/(-?[\d.]*\d)u\b/g,'calc(var(--u)*$1)')+'"');
const scallop='M0 0H100V9'+'a5 5 0 0 1 -10 0'.repeat(10)+'Z';
const topBand=()=>`<svg viewBox="0 0 100 16" preserveAspectRatio="none"><path d="${scallop}" transform="translate(0 1.5)" fill="${D}"/><path d="${scallop}" fill="${R}"/></svg>`;
const botBand=()=>`<svg viewBox="0 0 100 13" preserveAspectRatio="none"><path d="M0 5C14 -1 26 11 40 5S66 -1 80 5 94 9 100 5V13H0Z" transform="translate(0 -1.3)" fill="${D}"/><path d="M0 5C14 -1 26 11 40 5S66 -1 80 5 94 9 100 5V13H0Z" fill="${R}"/></svg>`;
const bgSvg=()=>`<svg class="cv-bg" viewBox="0 0 100 142" preserveAspectRatio="none"><defs><pattern id="cvd" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.2" cy="2.2" r="1.15" fill="#fbd0d2"/><circle cx="6.7" cy="6.7" r=".7" fill="#fde3e3"/></pattern></defs><rect width="100" height="142" fill="#fff8f7"/><rect width="100" height="142" fill="url(#cvd)"/><rect x="2.4" y="2.4" width="95.2" height="137.2" rx="5" fill="none" stroke="${R}" stroke-width=".7" stroke-dasharray="2.2 2" opacity=".55"/></svg>`;
function cover(s,k){k=k||ui.cvs;const S=SUBJ[k],Z=SZ[S.size],dv=S.lang==='dv',T=L[S.lang],px=Z.px,h=Math.round(px*Z.mm[1]/Z.mm[0]),
 nm=dv?((s.name_dv||'').trim()||(s.name||'').trim()):(s.name||'').trim(),cl=(s.class_name||'').trim()||'–',
 title=dv?`<h1 class="cv-ti dv" lang="dv">${S.dv}</h1>`:`<h1 class="cv-ti en${S.en.length>12?' sm':''}">${esc(S.en)}</h1>`,
 tb=`<div class="cv-tbx">${title}<svg class="l cv-tw" viewBox="-1.2 -1.2 2.4 2.4"><path d="${SP}" fill="${Y}" stroke="${YD}" stroke-width=".1"/></svg><svg class="r cv-tw" viewBox="-1.2 -1.2 2.4 2.4"><path d="${SP}" fill="${Y}" stroke="${YD}" stroke-width=".1"/></svg></div>`;
 return U(`<section class="cv${dv?' dv':''}"${dv?' dir="rtl"':''} data-sz="${S.size}" style="width:${px}px;height:${h}px;--u:${px/100}px;font-size:calc(var(--u)*3)">${bgSvg()}
<div class="cv-top">${topBand()}<b>${dv?SCH_DV:SCH}</b></div>
<div class="cv-bd"><img src="${LG}" alt=""></div>${tb}
<div class="cv-art">${art(k,S)}</div>
<div class="cv-f"><div><small>${T.n}</small><span dir="auto">${esc(nm||'–')}</span></div><div><small>${T.c}</small><span dir="auto">${esc(cl)}</span></div></div>
<div class="cv-bot">${botBand()}<span>${dv?SCH_DV:SCH}${year()?' · '+year():''}</span></div></section>`)}
/* Dhivehi fonts (also loaded by the report book; checked first so they are not fetched twice) */
const FP={'Faruma':'f0 f1 f2 f3 g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10'.split(' '),'MV Waheed':'w0 w1 w2 w3 w4 w5 w6a w6b w7 w8 w9 w10 w11 w12 w13'.split(' ')};
async function fonts(){if(!window.FontFace||!document.fonts)return;
 for(const fam of Object.keys(FP)){let have=false;try{have=[...document.fonts].some(f=>f.family.replace(/["']/g,'')===fam&&f.status==='loaded')}catch(e){}
  if(have)continue;try{const bufs=await Promise.all(FP[fam].map(p=>fetch('assets/fonts/p/'+p).then(x=>{if(!x.ok)throw new Error('font');return x.arrayBuffer()})));
  const f=new FontFace(fam,await new Blob(bufs).arrayBuffer());await f.load();document.fonts.add(f)}catch(e){console.error('Dhivehi fonts',e)}}
 try{await document.fonts.ready}catch(e){}}
const lib=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load the PDF tools. Check your internet connection and try again.'));document.head.appendChild(s)});
async function libs(){if(!window.html2canvas)await lib('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');if(!window.jspdf)await lib('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}
let working=false;
async function makePdf(list,k,file){if(working)return;working=true;let host;
 try{toast('Preparing PDF…');await libs();await lgP;await fonts();const S=SUBJ[k],Z=SZ[S.size];
  host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:'+Z.px+'px';host.innerHTML=list.map(s=>cover(s,k)).join('');document.body.appendChild(host);
  await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):0));await new Promise(r=>setTimeout(r,60));
  const pdf=new window.jspdf.jsPDF({unit:'mm',format:Z.mm,orientation:'portrait',compress:true}),secs=[...host.querySelectorAll('.cv')];
  for(let i=0;i<secs.length;i++){if(secs.length>1)toast('Preparing '+(i+1)+' of '+secs.length+'…');
   const c=await window.html2canvas(secs[i],{scale:Z.px<600?4:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
   if(i)pdf.addPage(Z.mm,'portrait');pdf.addImage(c.toDataURL('image/jpeg',0.93),'JPEG',0,0,Z.mm[0],Z.mm[1],undefined,'FAST')}
  pdf.save(file);toast('Downloaded '+file)}
 catch(e){console.error(e);toast(errText?errText(e):String(e&&e.message||e),true)}
 finally{if(host)host.remove();working=false}}
const low=v=>String(v||'').trim().toLowerCase();
const classes=()=>{const m=new Map();(S.classes||[]).forEach(c=>m.set(low(c.name),c.name.trim()));active().forEach(s=>{const n=(s.class_name||'').trim();if(n&&!m.has(low(n)))m.set(low(n),n)});return[...m.values()].sort((a,b)=>a.localeCompare(b))};
const inClass=()=>active().filter(s=>!ui.cvc||low(s.class_name)===low(ui.cvc)).sort((a,b)=>String(a.name).localeCompare(b.name));
const find=()=>{const q=low(ui.cvq);return inClass().filter(s=>!q||low(s.name).includes(q)||low(s.name_dv).includes(q)||low(s.reg_no).includes(q)||low(s.class_name).includes(q))};
const BTN='width:100%;border:0;background:none;text-align:start;cursor:pointer;color:inherit;font:inherit';
const row=s=>`<button class="li" style="${BTN}" data-a="cv-open" data-id="${s.id}">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:av(s.name)}<div class="fl"><b class="ell" style="display:block" dir="auto">${esc(s.name)}</b><span class="mut xs ell" style="display:block" dir="ltr">${esc([s.class_name,s.name_dv].filter(Boolean).join(' · ')||'No class')}</span></div>${ic('chev',18)}</button>`;
const list=()=>{const l=find();return l.length?l.map(row).join(''):empty('users','No students')};
const fmt=k=>{const S=SUBJ[k];return SZ[S.size].name+' · '+(S.lang==='dv'?'Dhivehi cover':'English cover')};
const subjSel=()=>`<label class="f" style="margin:0"><span>Subject</span><select data-i="cvs">${ORDER.map(k=>{const S=SUBJ[k];return`<option value="${k}" ${ui.cvs===k?'selected':''}>${S.en}${S.dv?' ('+S.dv+')':''}</option>`}).join('')}</select></label>`;
function vCovers(){const cl=classes(),n=inClass().length;
 return head('Cover pages · '+TT,'Notebook covers with the student’s name and class')+
 `<div class="card"><div class="cvch" role="group" aria-label="Subject">${ORDER.map(k=>`<button type="button" data-a="cv-subj" data-k="${k}" class="${ui.cvs===k?'on':''}" aria-pressed="${ui.cvs===k}">${SUBJ[k].en}${SUBJ[k].dv?' · '+SUBJ[k].dv:''}</button>`).join('')}</div><div class="mut sm mt2" id="cvfmt">${fmt(ui.cvs)}</div>
<div class="cv-pv cv-live" id="cvmain" style="max-width:${SUBJ[ui.cvs].size==='a4'?380:330}px"><div></div></div><p class="xs mut" style="text-align:center;margin:0">Tap the cover and the stars sparkle. The PDF is the still version.</p></div>
<div class="srch">${ic('search',18)}<input data-i="cvq" type="search" placeholder="Search student" value="${esc(ui.cvq)}" aria-label="Search students"></div>
<div class="row nw mt2"><select data-i="cvc" class="fl" aria-label="Class"><option value="">All classes (${active().length})</option>${cl.map(x=>`<option value="${esc(x)}" ${low(ui.cvc)===low(x)?'selected':''}>${esc(x)}</option>`).join('')}</select><button class="btn p" data-a="cv-all" ${n?'':'disabled'}>${ic('download',16)} ${ui.cvc?'Class':'All'} (${n})</button></div>
<div class="card pad0 mt" id="cvlist">${list()}</div>`}
const _page=page;
page=function(){if(tab==='covers'){setTimeout(drawMain,40);return vCovers()}return _page()};
function sheet(s){return`<div class="row nw">${s.photo?`<img class="ph-av" alt="" src="${s.photo}" style="width:56px;height:56px;border-radius:50%;object-fit:cover">`:av(s.name,'lg')}<div class="fl"><h2 class="wrap" dir="auto" style="font-size:19px">${esc(s.name)}</h2><div class="mut sm" dir="ltr">${esc([s.class_name,s.name_dv].filter(Boolean).join(' · '))}</div></div></div>
<div class="g2 mt">${subjSel()}</div><div class="mut sm mt2" id="cvfmt2">${fmt(ui.cvs)}</div>
<div class="cv-pv cv-live" id="cvpv"><div></div></div>
<p class="xs mut">Name (Dhivehi covers use the Dhivehi name when saved) and class come from the student profile.</p>
<div class="row mt2"><button class="btn p fl" data-a="cv-dl">${ic('download',16)} Download PDF</button></div>
<button type="button" class="btn g blk mt2" style="min-height:40px;font-size:14px" data-a="close">Close</button>`}
async function paint(id,s){const w=document.getElementById(id);if(!w||!s)return;await lgP;await fonts();if(document.getElementById(id)!==w)return;
 const i=w.firstElementChild;i.innerHTML=cover(s);const c=i.firstElementChild,px=c.offsetWidth,hh=c.offsetHeight,k=Math.min(1,w.clientWidth/px);i.style.width=px+'px';i.style.transform='scale('+k+')';w.style.height=Math.ceil(hh*k)+'px'}
const draw2=()=>paint('cvpv',ui.cvid&&stu(ui.cvid));
const sample=()=>{const dv=SUBJ[ui.cvs].lang==='dv';return find()[0]||{name:'Student Name',name_dv:dv?'ދަރިވަރުގެ ނަން':'',class_name:'Class'}};
const drawMain=()=>paint('cvmain',sample());
/* tap the live cover: star burst, mascot and letter blocks jump */
document.addEventListener('click',e=>{const sec=e.target.closest&&e.target.closest('.cv-live .cv');if(!sec||e.target.closest('[data-a]'))return;
 const r=sec.getBoundingClientRect(),k=r.width/sec.offsetWidth||1,x=(e.clientX-r.left)/k,y=(e.clientY-r.top)/k;
 const j=e.target.closest('.cv-mc,.cv-tl');if(j){const c=j.classList.contains('cv-mc')?'jump':'pop';j.classList.remove(c);void j.offsetWidth;j.classList.add(c);setTimeout(()=>j.classList.remove(c),800)}
 for(let n=0;n<10;n++){const b=document.createElement('span'),a=Math.random()*Math.PI*2,d=(40+Math.random()*60);b.className='cv-bs';
  b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--dx',Math.round(Math.cos(a)*d)+'px');b.style.setProperty('--dy',Math.round(Math.sin(a)*d)+'px');
  b.innerHTML='<svg viewBox="-1.2 -1.2 2.4 2.4" style="width:100%;height:100%;display:block"><path d="'+SP+'" fill="'+(n%3===0?'#fff':n%3===1?Y:R)+'" stroke="'+(n%3===0?R:YD)+'" stroke-width=".12"/></svg>';
  sec.appendChild(b);setTimeout(()=>b.remove(),900)}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a.slice(0,3)!=='cv-')return;e.stopImmediatePropagation();
 if(a==='cv-open'){ui.cvid=t.dataset.id;const s=stu(ui.cvid);if(!s)return;openSheet(sheet(s));return setTimeout(draw2,30)}
 if(a==='cv-subj'){const kk=t.dataset.k;if(SUBJ[kk]){ui.cvs=kk;redraw()}return}
 const s=ui.cvid&&stu(ui.cvid);
 if(a==='cv-dl'&&s)return makePdf([s],ui.cvs,'Cover-'+SUBJ[ui.cvs].en.replace(/\s+/g,'-')+'-'+RB2.fname(s.name)+'.pdf');
 if(a==='cv-all'){const l=inClass();if(!l.length)return toast('No students',true);return makePdf(l,ui.cvs,'Covers-'+SUBJ[ui.cvs].en.replace(/\s+/g,'-')+'-'+RB2.fname(ui.cvc||'All-classes')+'.pdf')}},true);
document.addEventListener('input',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(i==='cvq'){ui.cvq=t.value;const l=document.getElementById('cvlist');if(l)l.innerHTML=list()}});
document.addEventListener('change',e=>{const t=e.target,i=t.dataset&&t.dataset.i;if(!i||i.slice(0,2)!=='cv')return;
 if(i==='cvc'){ui.cvc=t.value;return redraw()}
 if(i==='cvs'){ui.cvs=SUBJ[t.value]?t.value:'arabi';if(document.getElementById('cvpv'))return draw2().then(()=>{const f=document.getElementById('cvfmt2');if(f)f.textContent=fmt(ui.cvs)});return redraw()}});
})();
