// Illustrations Flymanta (DA : nuit #071A21, crème #F3EEE4, orange #FF9466)
const P={navy:'#071A21',cream:'#F3EEE4',orange:'#FF9466',deep:'#E06A35',teal:'#0F3A47',teal2:'#2A6271',skin:'#F4C7A1',skin2:'#E9A983',brown:'#B87952',brown2:'#94603F',gold:'#FFC857'};
function santa(mode='happy'){
 const eyes = mode==='worried'
  ? `<path d="M158 202 q12 -8 24 0" stroke="${P.navy}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M218 202 q12 -8 24 0" stroke="${P.navy}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="170" cy="216" r="7" fill="${P.navy}"/><circle cx="230" cy="216" r="7" fill="${P.navy}"/>`
  : `<path d="M156 214 q14 -14 28 0" stroke="${P.navy}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M216 214 q14 -14 28 0" stroke="${P.navy}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 const phone = mode==='phone' ? `<g transform="rotate(-12 280 330)"><rect x="250" y="250" width="86" height="150" rx="16" fill="${P.navy}"/><rect x="258" y="262" width="70" height="120" rx="10" fill="${P.orange}" opacity=".9"/><circle cx="293" cy="300" r="16" fill="${P.cream}" opacity=".9"/><rect x="270" y="330" width="46" height="8" rx="4" fill="${P.cream}" opacity=".8"/><rect x="270" y="346" width="34" height="8" rx="4" fill="${P.cream}" opacity=".6"/></g><rect x="232" y="350" width="84" height="56" rx="28" fill="${P.deep}"/><rect x="232" y="384" width="84" height="18" rx="9" fill="${P.cream}"/>`:'';
 return `<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
 <path d="M60 420 C60 340 120 300 200 300 C280 300 340 340 340 420Z" fill="${P.deep}"/>
 <path d="M178 300 h44 v120 h-44z" fill="${P.cream}" opacity=".9"/>
 <circle cx="200" cy="214" r="84" fill="${P.skin}"/>
 <circle cx="118" cy="214" r="18" fill="${P.skin2}"/><circle cx="282" cy="214" r="18" fill="${P.skin2}"/>
 <g fill="${P.cream}"><circle cx="200" cy="300" r="70"/><circle cx="142" cy="262" r="46"/><circle cx="258" cy="262" r="46"/><circle cx="168" cy="318" r="48"/><circle cx="232" cy="318" r="48"/><circle cx="200" cy="352" r="44"/><circle cx="124" cy="226" r="26"/><circle cx="276" cy="226" r="26"/></g>
 <path d="M200 246 C178 228 140 236 136 256 C160 262 186 258 200 250 C214 258 240 262 264 256 C260 236 222 228 200 246Z" fill="#E4DCCB"/>
 <circle cx="200" cy="232" r="17" fill="${P.skin2}"/>
 <circle cx="152" cy="232" r="13" fill="${P.orange}" opacity=".45"/><circle cx="248" cy="232" r="13" fill="${P.orange}" opacity=".45"/>
 ${eyes}
 <path d="M108 156 C104 84 156 38 220 40 C278 42 314 84 332 136 L352 190 L318 176 C308 158 298 152 292 156 Z" fill="${P.orange}"/>
 <path d="M262 50 C304 66 334 112 352 190 L318 176 C312 136 296 100 266 74 Z" fill="${P.deep}"/>
 <circle cx="342" cy="194" r="25" fill="${P.cream}"/>
 <rect x="94" y="128" width="212" height="50" rx="25" fill="${P.cream}"/>
 <path d="M150 188 q18 -12 36 0" stroke="${P.cream}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M214 188 q18 -12 36 0" stroke="${P.cream}" stroke-width="10" fill="none" stroke-linecap="round"/>
 ${phone}
 </svg>`;
}
function renne(cup=false){
 return `<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
 <g stroke="${P.cream}" stroke-width="14" stroke-linecap="round" fill="none">
  <path d="M150 120 C130 80 110 60 96 20"/><path d="M124 70 C100 66 84 54 74 36"/><path d="M110 42 C120 30 124 18 122 6"/>
  <path d="M250 120 C270 80 290 60 304 20"/><path d="M276 70 C300 66 316 54 326 36"/><path d="M290 42 C280 30 276 18 278 6"/></g>
 <ellipse cx="120" cy="150" rx="34" ry="16" fill="${P.brown2}" transform="rotate(-25 120 150)"/><ellipse cx="280" cy="150" rx="34" ry="16" fill="${P.brown2}" transform="rotate(25 280 150)"/>
 <path d="M130 330 C130 250 150 200 200 130 C250 200 270 250 270 330Z" fill="${P.brown}"/>
 <ellipse cx="200" cy="190" rx="78" ry="82" fill="${P.brown}"/>
 <ellipse cx="200" cy="246" rx="56" ry="44" fill="${P.cream}"/>
 <ellipse cx="200" cy="226" rx="22" ry="16" fill="${P.navy}"/>
 <circle cx="166" cy="178" r="9" fill="${P.navy}"/><circle cx="234" cy="178" r="9" fill="${P.navy}"/><circle cx="169" cy="175" r="3" fill="#fff"/><circle cx="237" cy="175" r="3" fill="#fff"/>
 <path d="M184 262 q16 12 32 0" stroke="${P.navy}" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path d="M60 420 C70 340 120 310 200 310 C280 310 330 340 340 420Z" fill="${P.brown2}"/>
 <path d="M120 300 C160 322 240 322 280 300 L286 336 C240 356 160 356 114 336Z" fill="${P.orange}"/>
 <path d="M150 316 l0 30 M190 322 l0 30 M230 322 l0 30 M262 314 l0 30" stroke="${P.cream}" stroke-width="10" opacity=".8"/>
 <path d="M250 330 l20 70 l34 -6 l-24 -66Z" fill="${P.orange}"/>
 ${cup?`<g><path d="M268 300 q-6 -30 6 -40 M292 300 q-6 -30 6 -40" stroke="${P.cream}" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/><rect x="250" y="304" width="70" height="80" rx="14" fill="${P.cream}"/><path d="M320 322 c26 0 26 40 0 40" stroke="${P.cream}" stroke-width="12" fill="none"/><rect x="250" y="330" width="70" height="14" fill="${P.orange}"/></g>`:''}
 </svg>`;
}
function lutin(){
 return `<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
 <path d="M80 420 C90 340 140 310 200 310 C260 310 310 340 320 420Z" fill="${P.teal2}"/>
 <path d="M140 316 l20 30 l20 -30 l20 30 l20 -30 l20 30 l20 -30Z" fill="${P.cream}"/>
 <path d="M112 210 L62 168 L120 186Z" fill="${P.skin2}"/><path d="M288 210 L338 168 L280 186Z" fill="${P.skin2}"/>
 <circle cx="200" cy="220" r="90" fill="${P.skin}"/>
 <circle cx="164" cy="226" r="10" fill="${P.navy}"/><circle cx="236" cy="226" r="10" fill="${P.navy}"/><circle cx="167" cy="223" r="3.5" fill="#fff"/><circle cx="239" cy="223" r="3.5" fill="#fff"/>
 <path d="M150 200 l28 -8 M250 200 l-28 -8" stroke="${P.navy}" stroke-width="7" stroke-linecap="round"/>
 <circle cx="140" cy="258" r="15" fill="${P.orange}" opacity=".45"/><circle cx="260" cy="258" r="15" fill="${P.orange}" opacity=".45"/>
 <circle cx="200" cy="250" r="12" fill="${P.skin2}"/>
 <path d="M180 280 h40" stroke="${P.navy}" stroke-width="7" stroke-linecap="round"/>
 <path d="M104 176 C120 90 170 40 230 30 C270 26 300 50 318 74 C290 66 268 74 258 96 C276 120 290 150 296 176Z" fill="${P.teal2}"/>
 <circle cx="318" cy="74" r="22" fill="${P.orange}"/>
 <rect x="96" y="160" width="208" height="38" rx="19" fill="${P.cream}"/>
 <rect x="138" y="208" width="124" height="0" fill="none"/>
 </svg>`;
}
const ICONS={
 cookie:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#D9A066"/><circle cx="72" cy="30" r="12" fill="${P.navy}"/>${[[36,36],[58,56],[38,64],[62,40],[30,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="#6B3E26"/>`).join('')}</svg>`,
 sled:`<svg viewBox="0 0 100 100"><path d="M18 40 h52 c10 0 14 8 14 16 v6 h-66z" fill="${P.orange}"/><path d="M14 76 h62 c10 0 14 -6 14 -12" stroke="${P.cream}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 62 v14 M62 62 v14" stroke="${P.cream}" stroke-width="6"/><rect x="24" y="30" width="22" height="14" rx="4" fill="${P.teal2}"/></svg>`,
 snow:`<svg viewBox="0 0 100 100"><g stroke="#8FC5D6" stroke-width="7" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M50 14 v72 M38 24 l12 10 l12 -10 M38 76 l12 -10 l12 10" transform="rotate(${a} 50 50)"/>`).join('')}</g></svg>`,
 bell:`<svg viewBox="0 0 100 100"><path d="M24 70 c8 -8 6 -26 10 -36 c4 -10 10 -16 16 -16 c6 0 12 6 16 16 c4 10 2 28 10 36z" fill="${P.gold}"/><circle cx="50" cy="78" r="8" fill="${P.deep}"/></svg>`,
};
