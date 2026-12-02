/* 🦜 الشخصيات: لورو + 5 معلمين — رسم SVG متحرك بالكود (بدون صور)
   charSvg(id, mood, size) → نص SVG · CHARS[id] = {n:الاسم, r:الدور, c:لون}
   الحركة بـ CSS داخل SVG (رمش، تمايل، جناح، ارتعاش) وتتوقف تلقائيًا لمن يفضّل تقليل الحركة. */
const CHARS={
  louro:{n:'لورو',r:'المشجّع',c:'#12A150'},
  yara:{n:'يارا',r:'معلمة الدرس',c:'#FFD23F'},
  sara:{n:'سارة',r:'معلمة التصحيح',c:'#8EC5FF'},
  karim:{n:'كريم',r:'معلم الأسئلة',c:'#0E7A4F'},
  thiago:{n:'تياجو',r:'معلم الحوار',c:'#FF8A3D'},
  lia:{n:'ليا',r:'معلمة الاستماع',c:'#9B6BFF'}
};
const CH_INK='#1d1d1b';
let CH_UID=0;
const CH_CSS=`.pbc-bob{animation:pbcBob 3.2s ease-in-out infinite;transform-origin:256px 400px}
.pbc-blink{animation:pbcBlink 4.6s infinite;transform-box:fill-box;transform-origin:center}
.pbc-wave{animation:pbcWave 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:85% 90%}
.pbc-shiver{animation:pbcShiver .18s linear infinite}
.pbc-float{animation:pbcFloat 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.pbc-spin{animation:pbcSpin 6s linear infinite;transform-box:fill-box;transform-origin:center}
.pbc-drop{animation:pbcDrop 2.2s ease-in infinite}
.pbc-pulse{animation:pbcPulse 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.pbc-fall{animation:pbcFall 2.6s linear infinite}
@keyframes pbcBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes pbcBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
@keyframes pbcWave{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg)}}
@keyframes pbcShiver{0%{transform:translate(0,0)}25%{transform:translate(2px,-1px)}50%{transform:translate(-2px,1px)}75%{transform:translate(1px,1px)}}
@keyframes pbcFloat{0%,100%{transform:translateY(0) scale(1);opacity:1}50%{transform:translateY(-10px) scale(1.12);opacity:.75}}
@keyframes pbcSpin{to{transform:rotate(360deg)}}
@keyframes pbcDrop{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(40px);opacity:0}}
@keyframes pbcPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
@keyframes pbcFall{0%{transform:translateY(-60px);opacity:0}10%{opacity:1}100%{transform:translateY(420px);opacity:0}}
@media (prefers-reduced-motion:reduce){.pbc-bob,.pbc-blink,.pbc-wave,.pbc-shiver,.pbc-float,.pbc-spin,.pbc-drop,.pbc-pulse,.pbc-fall{animation:none}}`;

/* ---------- قطع مشتركة ---------- */
const chStar=(x,y,s,c)=>`<path class="pbc-float" style="animation-delay:${(x%7)/10}s" d="M${x} ${y-s} L${x+s*.3} ${y-s*.3} L${x+s} ${y} L${x+s*.3} ${y+s*.3} L${x} ${y+s} L${x-s*.3} ${y+s*.3} L${x-s} ${y} L${x-s*.3} ${y-s*.3}Z" fill="${c||'#FFD23F'}" stroke="${CH_INK}" stroke-width="3"/>`;
const chHeart=(x,y,s)=>`<path class="pbc-pulse" d="M${x} ${y+s*.9} C${x-s*1.6} ${y-s*.1} ${x-s*.7} ${y-s*1.3} ${x} ${y-s*.4} C${x+s*.7} ${y-s*1.3} ${x+s*1.6} ${y-s*.1} ${x} ${y+s*.9}Z" fill="#ef4565" stroke="${CH_INK}" stroke-width="5"/>`;
const chConfetti=()=>{ const C=['#12A150','#FFD23F','#2F6FED','#ef4565','#fff']; let s=''; for(let i=0;i<14;i++){ const x=40+i*32, d=(i*0.37)%2.6; s+=`<rect class="pbc-fall" style="animation-delay:${d.toFixed(2)}s" x="${x}" y="${70+(i%3)*14}" width="10" height="16" rx="2" fill="${C[i%5]}" stroke="${CH_INK}" stroke-width="2" transform="rotate(${(i*37)%60-30} ${x} 48)"/>`; } return s; };
const chQ=(x,y)=>`<g class="pbc-float"><path d="M${x-14} ${y-10} q0 -22 18 -22 q20 0 20 18 q0 12 -14 18 q-6 3 -6 12" fill="none" stroke="${CH_INK}" stroke-width="13" stroke-linecap="round"/><path d="M${x-14} ${y-10} q0 -22 18 -22 q20 0 20 18 q0 12 -14 18 q-6 3 -6 12" fill="none" stroke="#FFD23F" stroke-width="7" stroke-linecap="round"/><circle cx="${x+4}" cy="${y+30}" r="7" fill="#FFD23F" stroke="${CH_INK}" stroke-width="4"/></g>`;
const chSweat=(x,y)=>`<path class="pbc-drop" d="M${x} ${y} q12 22 0 30 q-12 -8 0 -30z" fill="#8fd3ff" stroke="${CH_INK}" stroke-width="4"/>`;
const chTear=(x,y)=>`<path class="pbc-drop" d="M${x} ${y} q10 18 0 26 q-10 -8 0 -26z" fill="#8fd3ff" stroke="${CH_INK}" stroke-width="4"/>`;
const chClock=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="40" fill="#fff" stroke="${CH_INK}" stroke-width="7"/><path d="M0 0 v-26" stroke="${CH_INK}" stroke-width="6" stroke-linecap="round"/><path class="pbc-spin" d="M0 0 h20" stroke="#ef4565" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="${CH_INK}"/></g>`;
const chZ=(x,y)=>`<g class="pbc-float" fill="none" stroke="${CH_INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M${x} ${y} h26 l-26 26 h26"/><path d="M${x+38} ${y-34} h18 l-18 18 h18" stroke-width="6"/></g>`;
const chSteam=(x,y)=>`<g class="pbc-float" fill="#fff" stroke="${CH_INK}" stroke-width="4"><circle cx="${x}" cy="${y}" r="14"/><circle cx="${x+16}" cy="${y-10}" r="11"/><circle cx="${x+30}" cy="${y+2}" r="10"/></g>`;
const chNotes=(x,y)=>`<g class="pbc-float" fill="${CH_INK}"><path d="M${x} ${y} v-34 l22 -6 v30" stroke="${CH_INK}" stroke-width="5" fill="none"/><ellipse cx="${x-6}" cy="${y}" rx="9" ry="7"/><ellipse cx="${x+16}" cy="${y-6}" rx="9" ry="7"/></g>`;

/* ---------- لورو ---------- */
function chLouro(mood,full){
  const bgc={worried:'#FFD23F',frozen:'#9bd8ff',angry:'#FF8A3D',sad:'#9fb3c8',sleep:'#2b3f7a',giveup:'#c9ced6'}[mood]||'#12A150';
  const shut=['happy','sleep','grateful','giveup','party'].includes(mood);
  const eye= shut
    ? (mood==='sleep'?`<path d="M212 206 q24 14 46 0" stroke="${CH_INK}" stroke-width="9" fill="none" stroke-linecap="round"/>`:`<path d="M212 204 q23 -26 46 0" stroke="${CH_INK}" stroke-width="9" fill="none" stroke-linecap="round"/>`)
    : `<g class="pbc-blink"><ellipse cx="236" cy="200" rx="25" ry="29" fill="#fff" stroke="${CH_INK}" stroke-width="6"/><circle cx="${mood==='think'?248:240}" cy="${mood==='think'?194:206}" r="13" fill="#2F6FED"/><circle cx="${mood==='think'?248:240}" cy="${mood==='think'?194:206}" r="7" fill="${CH_INK}"/><circle cx="${mood==='think'?252:245}" cy="${mood==='think'?189:200}" r="4" fill="#fff"/></g>`;
  const brow={worried:`<path d="M206 160 q30 -6 52 16" stroke="${CH_INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`,angry:`<path d="M204 164 l56 20" stroke="${CH_INK}" stroke-width="11" stroke-linecap="round"/>`,sad:`<path d="M210 176 q24 -18 50 -10" stroke="${CH_INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`,frozen:`<path d="M208 166 q26 -10 50 4" stroke="${CH_INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`}[mood]||'';
  const open=['happy','party','proud','base','fire','grateful'].includes(mood);
  const beakLow= open
    ? `<path d="M296 262 q20 40 66 26 q-6 -26 -30 -34z" fill="#ef4565" stroke="${CH_INK}" stroke-width="7" stroke-linejoin="round"/><path d="M296 262 q30 22 66 26" fill="none" stroke="${CH_INK}" stroke-width="7"/>`
    : (mood==='angry'||mood==='frozen'?`<path d="M298 266 q30 10 64 6" fill="none" stroke="${CH_INK}" stroke-width="8" stroke-dasharray="${mood==='frozen'?'8 6':'0'}"/>`:`<path d="M298 268 q28 14 62 6" fill="#E8890B" stroke="${CH_INK}" stroke-width="7"/>`);
  const wingUp=['base','happy','party','proud'].includes(mood);
  const wingL=wingUp
    ? `<g class="pbc-wave"><path d="M152 372 q-70 -50 -46 -150 q48 46 98 80z" fill="#2F6FED" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/><path d="M118 320 q-8 -40 0 -76 M138 336 q-6 -30 2 -60" stroke="#FFD23F" stroke-width="8" fill="none" stroke-linecap="round"/></g>`
    : (mood==='angry'
      ? `<path d="M170 420 q90 -40 180 0 q-90 30 -180 0z" fill="#2F6FED" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/><path d="M190 430 q70 -24 140 0" stroke="#FFD23F" stroke-width="6" fill="none"/>`
      : `<path d="M300 392 q66 -10 76 -76 q-54 10 -86 44z" fill="#2F6FED" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/>`);
  const props={
    happy:chStar(110,120,22)+chStar(410,110,16)+chStar(420,330,12),
    base:chStar(420,120,14),
    party:chConfetti()+`<g transform="rotate(-18 250 70)"><path d="M210 112 l40 -96 40 96z" fill="#ef4565" stroke="${CH_INK}" stroke-width="7" stroke-linejoin="round"/><path d="M222 84 h56 M232 58 h36" stroke="#FFD23F" stroke-width="8"/><circle cx="250" cy="14" r="12" fill="#FFD23F" stroke="${CH_INK}" stroke-width="5"/></g>`,
    proud:`<g class="pbc-pulse"><path d="M230 330 l-20 70 M290 330 l20 70" stroke="#ef4565" stroke-width="16"/><circle cx="260" cy="420" r="40" fill="#FFD23F" stroke="${CH_INK}" stroke-width="7"/><path d="M260 398 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#E8890B" stroke="${CH_INK}" stroke-width="3"/></g>`,
    grateful:chHeart(270,400,46)+chHeart(400,140,18)+chHeart(110,170,14),
    fire:`<g class="pbc-pulse"><path d="M380 450 q-70 -40 -30 -120 q10 40 34 40 q-14 -60 30 -100 q0 60 40 90 q30 70 -74 90z" fill="#FF8A3D" stroke="${CH_INK}" stroke-width="7" stroke-linejoin="round"/><path d="M386 440 q-30 -24 -10 -60 q14 26 34 24 q10 30 -24 36z" fill="#FFD23F" stroke="${CH_INK}" stroke-width="5"/></g>`,
    think:chQ(410,110),
    worried:chSweat(410,140)+chSweat(130,210),
    angry:chSteam(150,80)+chSteam(360,70),
    sad:chTear(226,236),
    sleep:chZ(370,120)+`<circle cx="430" cy="80" r="24" fill="#FFD23F" stroke="${CH_INK}" stroke-width="5"/><circle cx="442" cy="72" r="20" fill="#2b3f7a"/>`,
    giveup:`<g class="pbc-wave" style="animation-duration:2.4s"><path d="M392 470 v-300" stroke="#8a5a3b" stroke-width="12" stroke-linecap="round"/><path d="M398 176 q50 -14 80 6 q-12 30 0 56 q-36 -16 -80 2z" fill="#fff" stroke="${CH_INK}" stroke-width="6" stroke-linejoin="round"/></g>`,
    frozen:''
  }[mood]||'';
  const ice= mood==='frozen' ? `<rect x="96" y="60" width="320" height="380" rx="34" fill="#dff4ff" opacity=".55" stroke="#5bb8f0" stroke-width="8"/><path d="M130 90 l30 40 M380 100 l-26 34 M150 400 l26 -20" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M170 60 v26 M220 60 v36 M300 60 v22 M350 60 v32" stroke="#5bb8f0" stroke-width="8" stroke-linecap="round"/>` : '';
  const cheek=(shut||mood==='base'||mood==='fire')&&mood!=='sleep'&&mood!=='giveup'?`<ellipse cx="208" cy="250" rx="17" ry="10" fill="#ff8fa3" opacity=".75"/>`:'';
  const tilt=mood==='sad'||mood==='giveup'?'rotate(8 256 260)':mood==='sleep'?'rotate(14 256 300)':'';
  return {bg:bgc, body:`<g class="${mood==='frozen'?'pbc-shiver':'pbc-bob'}"><g transform="${tilt}">
   ${full?'':`<path d="M150 520 q-10 -150 60 -210 q90 -40 150 30 q50 60 40 180z" fill="#2F6FED" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M200 520 q0 -110 60 -150 q60 20 70 150z" fill="#FFD23F" stroke="${CH_INK}" stroke-width="7"/>`}
   ${wingL}
   <path d="M200 124 q-34 -70 26 -94 q-8 40 22 62 q-2 -62 60 -64 q-30 42 -8 84z" fill="#12A150" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M226 62 q10 30 22 40" stroke="#0b7a3a" stroke-width="5" fill="none"/>
   <path d="M140 250 q-10 -130 110 -150 q120 -10 140 100 q10 90 -60 120 q-110 40 -190 -70z" fill="#2F6FED" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M190 210 q0 -70 70 -70 q60 4 70 70 q-6 60 -70 64 q-70 0 -70 -64z" fill="#fff" stroke="${CH_INK}" stroke-width="6"/>
   <path d="M205 246 q10 6 20 0 M210 262 q10 6 20 0" stroke="#b9c7d8" stroke-width="4" fill="none"/>
   ${eye}${brow}${cheek}
   <path d="M290 200 q80 -20 100 50 q8 40 -26 70 q-10 -40 -40 -40 q-30 10 -50 0 q-10 -50 16 -80z" fill="#FFB020" stroke="${CH_INK}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M352 214 q16 6 22 22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
   ${beakLow}
   <circle cx="330" cy="222" r="5" fill="${CH_INK}"/>
   ${mood==='angry'?'<path d="M330 230 l10 6" stroke="#1d1d1b" stroke-width="0"/>':''}
  </g></g>${ice}`, props};
}

/* ---------- المعلمون (قالب بشري مشترك) ---------- */
const CH_PPL={
  yara:{skin:'#C98B5E',hair:'#3b2416',shirt:'#12A150',style:'long',acc:'flower'},
  sara:{skin:'#E2B48C',hair:'#2a1a12',shirt:'#2F6FED',style:'hijab',scarf:'#D98BA6',scarf2:'#c06f8c',acc:'glasses'},
  karim:{skin:'#C68E64',hair:'#1f1712',shirt:'#f4f1e8',style:'short',acc:'beard'},
  thiago:{skin:'#8D5A3B',hair:'#140d09',shirt:'#FFD23F',style:'curly',acc:'cap'},
  lia:{skin:'#B57A52',hair:'#4a2a18',shirt:'#ef4565',style:'bob',acc:'phones'}
};
function chPerson(id,mood,full){
  const gag=mood==='gag'; if(gag) mood='oops';
  const P=CH_PPL[id], S=P.skin, H=P.hair, I=CH_INK;
  const bg={worried:'#FFE9A8',sad:'#c9d6e6',oops:'#ffd9c2'}[mood]||CHARS[id].c;
  const hairBack={
    long:`<path d="M134 300 q-30 -190 122 -200 q152 10 122 200 q20 120 -20 200 h-204 q-40 -80 -20 -200z" fill="${H}" stroke="${I}" stroke-width="7"/>`,
    bob:`<path d="M150 300 q-26 -170 106 -180 q132 10 106 180 q6 40 -14 70 h-184 q-20 -30 -14 -70z" fill="${H}" stroke="${I}" stroke-width="7"/>`,
    hijab:'',
    short:'', curly:''
  }[P.style];
  const hairFront={
    long:`<path d="M162 240 q10 -122 100 -114 q80 4 92 114 q-40 -72 -96 -62 q-60 0 -96 62z" fill="${H}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`,
    bob:`<path d="M158 250 q4 -126 100 -124 q92 2 98 124 q-30 -50 -60 -64 q-20 30 -80 26 q-36 0 -58 38z" fill="${H}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><g fill="${H}" stroke="${I}" stroke-width="5"><circle cx="170" cy="200" r="22"/><circle cx="342" cy="200" r="22"/><circle cx="200" cy="146" r="22"/><circle cx="316" cy="146" r="22"/></g>`,
    hijab:`<path d="M158 262 q0 -128 99 -132 q99 4 99 132 q-12 -70 -99 -84 q-87 14 -99 84z" fill="${P.scarf}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M176 318 q24 58 81 60 q57 -2 81 -60 q4 30 -6 52 q-30 34 -75 36 q-45 -2 -75 -36 q-10 -22 -6 -52z" fill="${P.scarf}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M190 160 q30 -22 64 -26" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>
      <circle cx="338" cy="352" r="8" fill="#FFD23F" stroke="${I}" stroke-width="4"/>`,
    short:`<path d="M160 236 q-4 -112 98 -116 q102 4 98 116 q-14 -50 -40 -64 q-30 22 -70 12 q-40 -6 -58 -4 q-20 20 -28 56z" fill="${H}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`,
    curly:`<g fill="${H}" stroke="${I}" stroke-width="5">${[[176,190],[196,150],[232,126],[272,122],[310,134],[338,166],[350,206],[164,226]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="30"/>`).join('')}</g>`
  }[P.style];
  const happy=['happy','party','teach','talk'].includes(mood);
  const eyes= mood==='happy'||mood==='party'
    ? `<path d="M206 252 q16 -16 32 0 M276 252 q16 -16 32 0" stroke="${I}" stroke-width="7" fill="none" stroke-linecap="round"/>`
    : `<g class="pbc-blink"><ellipse cx="222" cy="254" rx="11" ry="${mood==='oops'?16:14}" fill="${I}"/><ellipse cx="292" cy="254" rx="11" ry="${mood==='oops'?16:14}" fill="${I}"/><circle cx="226" cy="248" r="4" fill="#fff"/><circle cx="296" cy="248" r="4" fill="#fff"/></g>`;
  const brows={worried:`<path d="M204 230 q18 -12 34 0 M276 230 q16 -12 34 0" stroke="${H}" stroke-width="7" fill="none" stroke-linecap="round"/>`,think:`<path d="M204 226 q18 -6 34 2 M276 222 q16 -10 34 -4" stroke="${H}" stroke-width="7" fill="none" stroke-linecap="round"/>`,oops:`<path d="M204 222 q18 -10 34 -2 M276 220 q16 -8 34 2" stroke="${H}" stroke-width="7" fill="none" stroke-linecap="round"/>`,sad:`<path d="M206 230 l30 -10 M308 230 l-30 -10" stroke="${H}" stroke-width="7" stroke-linecap="round"/>`}[mood]||`<path d="M206 226 q16 -8 32 0 M276 226 q16 -8 32 0" stroke="${H}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const mouth={happy:`<path d="M224 298 q33 36 66 0 q-33 10 -66 0z" fill="#fff" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`,party:`<path d="M224 296 q33 44 66 0z" fill="#ef4565" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`,teach:`<path d="M230 300 q27 22 54 0" stroke="${I}" stroke-width="6" fill="none" stroke-linecap="round"/>`,talk:`<ellipse cx="257" cy="306" rx="18" ry="13" fill="#ef4565" stroke="${I}" stroke-width="6"/>`,think:`<path d="M240 308 q16 -6 32 2" stroke="${I}" stroke-width="6" fill="none" stroke-linecap="round"/>`,worried:`<path d="M236 310 q22 -10 42 0" stroke="${I}" stroke-width="6" fill="none" stroke-linecap="round"/>`,oops:`<ellipse cx="257" cy="308" rx="11" ry="9" fill="#7a2a2a" stroke="${I}" stroke-width="5"/>`,sad:`<path d="M234 314 q23 -16 46 0" stroke="${I}" stroke-width="6" fill="none" stroke-linecap="round"/>`}[mood]||'';
  const acc={
    flower:`<g transform="translate(332 166)"><g class="pbc-pulse"><g fill="#FFD23F" stroke="${I}" stroke-width="4"><circle cy="-16" r="11"/><circle cx="15" cy="-5" r="11"/><circle cx="9" cy="13" r="11"/><circle cx="-9" cy="13" r="11"/><circle cx="-15" cy="-5" r="11"/></g><circle r="8" fill="#E8890B" stroke="${I}" stroke-width="4"/></g></g>`,
    glasses:`<g fill="none" stroke="${I}" stroke-width="6"><circle cx="222" cy="254" r="26" fill="#fff" fill-opacity=".18"/><circle cx="292" cy="254" r="26" fill="#fff" fill-opacity=".18"/><path d="M248 252 q9 -6 18 0"/></g>`,
    beard:`<path d="M168 268 q6 90 90 98 q84 -8 90 -98 q-14 40 -40 44 q-20 -18 -50 -18 q-30 0 -50 18 q-26 -4 -40 -44z" fill="${H}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`,
    cap:`<path d="M170 170 q10 -80 90 -80 q84 0 92 80 q-90 -26 -182 0z" fill="#12A150" stroke="${I}" stroke-width="7"/><path d="M170 170 q-46 -6 -62 22 q40 4 70 -6z" fill="#0b7a3a" stroke="${I}" stroke-width="6"/>`,
    phones:''
  }[P.acc];
  const neckAcc= P.acc==='phones' ? `<path d="M178 392 q78 -60 156 0" fill="none" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M178 392 q78 -60 156 0" fill="none" stroke="#12A150" stroke-width="9" stroke-linecap="round"/><rect x="152" y="380" width="44" height="56" rx="16" fill="#12A150" stroke="${I}" stroke-width="6"/><rect x="316" y="380" width="44" height="56" rx="16" fill="#12A150" stroke="${I}" stroke-width="6"/>`
    : P.acc==='beard' ? `<path d="M200 410 q56 30 112 0" stroke="#FFD23F" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M200 410 q56 30 112 0" stroke="#12A150" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="14 12"/>` : '';
  const pin= id==='yara' ? `<g transform="translate(336 448)"><rect x="-15" y="-11" width="30" height="22" fill="#12A150" stroke="${I}" stroke-width="3"/><path d="M-11 0 l11 -8 11 8 -11 8z" fill="#FFD23F"/><circle r="4" fill="#2F6FED"/></g>` : '';
  const prop={
    yara:{teach:`<g transform="translate(256 476) rotate(-6)"><g class="pbc-float" style="animation-duration:3s"><path d="M-92 -42 q46 -14 92 6 q46 -20 92 -6 v72 q-46 -14 -92 6 q-46 -20 -92 -6z" fill="#fff" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><path d="M0 -36 v72" stroke="${I}" stroke-width="6"/><path d="M-72 -16 h52 M-72 4 h52 M20 -16 h52 M20 4 h52" stroke="#b9c7d8" stroke-width="5"/></g></g>`},
    sara:{teach:`<g transform="translate(390 330) rotate(30)"><g class="pbc-wave" style="transform-origin:50% 100%"><rect x="-10" y="-90" width="20" height="110" rx="8" fill="#ef4565" stroke="${I}" stroke-width="6"/><path d="M-10 20 l10 26 10 -26z" fill="#f4d9b0" stroke="${I}" stroke-width="5"/></g></g>`,happy:`<path class="pbc-pulse" d="M370 140 l22 24 44 -50" fill="none" stroke="#12A150" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`},
    karim:{teach:`<g transform="translate(392 420)"><path d="M-34 -40 h68 l-8 74 h-52z" fill="#fff" stroke="${I}" stroke-width="7"/><path d="M34 -24 q26 4 22 26 q-4 18 -26 14" fill="none" stroke="${I}" stroke-width="7"/><path class="pbc-float" d="M-14 -56 q-10 -16 4 -30 M10 -56 q-10 -16 4 -30" stroke="#9aa" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,think:`<g class="pbc-pulse"><circle cx="410" cy="110" r="36" fill="#FFD23F" stroke="${I}" stroke-width="7"/><rect x="396" y="146" width="28" height="22" rx="4" fill="#9aa" stroke="${I}" stroke-width="5"/></g>`},
    thiago:{talk:`<g class="pbc-float"><path d="M372 70 h90 a22 22 0 0 1 22 22 v34 a22 22 0 0 1 -22 22 h-50 l-24 22 v-22 h-16 a22 22 0 0 1 -22 -22 v-34 a22 22 0 0 1 22 -22z" fill="#fff" stroke="${I}" stroke-width="6"/><circle cx="398" cy="110" r="7" fill="${I}"/><circle cx="420" cy="110" r="7" fill="${I}"/><circle cx="442" cy="110" r="7" fill="${I}"/></g>`},
    lia:{teach:chNotes(400,150)+chNotes(110,180), happy:chNotes(400,150)+chNotes(110,180)}
  }[id]||{};
  const extra=(prop[mood]||prop.teach&&mood==='base'&&prop.teach||'')
    +(mood==='think'&&!prop.think?chQ(410,110):'')
    +(mood==='worried'?chClock(410,120)+chSweat(360,200):'')
    +(mood==='oops'?chSweat(370,190):'')
    +(mood==='sad'?chTear(224,272):'')
    +(mood==='party'?chConfetti():'')
    +(mood==='happy'&&id!=='sara'&&id!=='lia'?chStar(110,120,20)+chStar(410,120,16):'');
  const fb=full?chBody(id,P,gag?'gag_'+id:mood):null; const gagFx=gag?chGag(id,P):'';
  return {bg, fullArms:fb?fb.arms:'', body:`<g class="pbc-bob">${hairBack}
   ${fb?fb.body:`<path d="M110 520 q10 -110 90 -130 h112 q80 20 90 130z" fill="${P.shirt}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>`}
   <path d="M226 390 l30 34 30 -34" fill="none" stroke="${I}" stroke-width="6"/>${pin}
   <rect x="232" y="330" width="50" height="62" fill="${S}" stroke="${I}" stroke-width="7"/>
   ${neckAcc}
   ${P.style==='hijab'?`<path d="M146 290 q-14 -176 111 -180 q125 4 111 180 q-4 40 -26 70 q60 30 74 100 q-4 40 -16 60 h-286 q-12 -20 -16 -60 q14 -70 74 -100 q-22 -30 -26 -70z" fill="${P.scarf}" stroke="${I}" stroke-width="7" stroke-linejoin="round"/><path d="M330 370 q-40 50 -120 70 M318 400 q-30 30 -80 44" stroke="${P.scarf2}" stroke-width="7" fill="none" stroke-linecap="round"/>`:''}
   <ellipse cx="257" cy="260" rx="96" ry="108" fill="${S}" stroke="${I}" stroke-width="8"/>
   ${P.style==='short'||P.style==='curly'?`<ellipse cx="160" cy="262" rx="16" ry="24" fill="${S}" stroke="${I}" stroke-width="6"/><ellipse cx="354" cy="262" rx="16" ry="24" fill="${S}" stroke="${I}" stroke-width="6"/>`:''}
   ${P.acc==='beard'?acc:''}
   ${hairFront}${P.acc!=='beard'&&P.acc!=='glasses'?acc:''}
   ${eyes}${P.acc==='glasses'?acc:''}${brows}
   <ellipse cx="198" cy="292" rx="16" ry="9" fill="#e9707f" opacity="${happy?'.55':'.3'}"/><ellipse cx="316" cy="292" rx="16" ry="9" fill="#e9707f" opacity="${happy?'.55':'.3'}"/>
   <path d="M257 264 q-7 18 4 22" stroke="#7a4a2c" stroke-width="5" fill="none" stroke-linecap="round"/>
   ${mouth}${gagFx}</g>`, props:gag?'':extra};
}

/* ---------- الجسم الكامل ---------- */
CH_PPL.yara.low='#2F6FED'; CH_PPL.yara.lowT='skirt';
CH_PPL.sara.low='#c06f8c'; CH_PPL.sara.lowT='dress';
CH_PPL.karim.low='#3b4a5c'; CH_PPL.karim.lowT='pants';
CH_PPL.thiago.low='#2F6FED'; CH_PPL.thiago.lowT='shorts';
CH_PPL.lia.low='#36507a'; CH_PPL.lia.lowT='pants';
/* أوضاع اليدين: [كوع، يد] لكل ذراع، بإحداثيات الرسم */
const CH_POSE={
  base:{L:[[150,520],[152,610]],R:[[364,520],[362,610]]},
  teach:{L:[[150,520],[152,610]],R:[[400,400],[410,300]]},
  talk:{L:[[150,520],[152,610]],R:[[420,470],[462,410]]},
  happy:{L:[[110,360],[96,260]],R:[[404,360],[418,260]],up:1},
  party:{L:[[100,360],[80,250]],R:[[414,360],[434,250]],up:1},
  think:{L:[[150,520],[160,600]],R:[[380,470],[300,360]],front:1},
  worried:{L:[[150,520],[200,560]],R:[[364,520],[314,560]]},
  oops:{L:[[150,520],[152,610]],R:[[400,330],[330,170]],front:1},
  sad:{L:[[170,530],[210,610]],R:[[344,530],[304,610]]},
  gag_yara:{L:[[150,520],[152,610]],R:[[372,330],[300,236]],front:1},
  gag_sara:{L:[[150,520],[152,610]],R:[[400,400],[410,300]]},
  gag_karim:{L:[[150,520],[152,610]],R:[[420,470],[440,430]]},
  gag_lia:{L:[[120,380],[180,200]],R:[[394,380],[334,200]],front:1},
  gag_thiago:{L:[[150,520],[152,610]],R:[[400,330],[330,170]],front:1}
};
/* حركات الغلط الكوميدية الخاصة بكل معلم (تُرسم فوق الوجه) */
function chGag(id,P){ const I=CH_INK;
  if(id==='yara') return `<g transform="translate(250 196) rotate(-12)"><rect x="-70" y="-34" width="140" height="56" rx="6" fill="#2F6FED" stroke="${I}" stroke-width="7"/><rect x="-62" y="-28" width="124" height="44" rx="4" fill="#fff" stroke="${I}" stroke-width="3"/><path d="M0 -28 v44" stroke="${I}" stroke-width="4"/></g><g class="pbc-float"><text x="340" y="130" font-size="44">💥</text></g>`;
  if(id==='sara') return `<g fill="#1d1d1b"><path d="M206 244 q10 -14 24 -6 q14 -8 18 8 q10 6 -2 18 q4 14 -12 12 q-10 10 -20 -2 q-16 2 -12 -14 q-10 -10 4 -16z"/><path d="M278 240 q12 -12 24 -2 q14 -6 16 10 q8 8 -4 18 q2 14 -14 10 q-12 8 -20 -4 q-14 0 -10 -14 q-8 -12 8 -18z"/><path class="pbc-drop" d="M226 276 q6 12 0 18 q-6 -6 0 -18z"/><path class="pbc-drop" style="animation-delay:.6s" d="M298 272 q6 12 0 18 q-6 -6 0 -18z"/></g>`;
  if(id==='karim') return `<path d="M200 470 q20 -30 50 -6 q30 -20 46 10 q30 6 16 34 q10 30 -24 30 q-20 26 -48 6 q-34 6 -36 -24 q-24 -20 -4 -50z" fill="#7a4a2a" opacity=".85" stroke="${I}" stroke-width="4"/><g transform="translate(450 410) rotate(-60)"><path d="M-30 -36 h60 l-8 66 h-44z" fill="#fff" stroke="${I}" stroke-width="7"/></g><g class="pbc-drop" fill="#7a4a2a" stroke="${I}" stroke-width="3"><circle cx="420" cy="440" r="7"/><circle cx="400" cy="462" r="5"/></g>`;
  if(id==='lia') return `<path d="M150 180 q100 -120 210 0 q40 80 -40 120 q-100 30 -150 -40 q-20 -60 60 -70 q80 -6 70 60" fill="none" stroke="${I}" stroke-width="13" stroke-linecap="round"/><path d="M150 180 q100 -120 210 0 q40 80 -40 120 q-100 30 -150 -40 q-20 -60 60 -70 q80 -6 70 60" fill="none" stroke="#12A150" stroke-width="7" stroke-linecap="round"/><rect x="330" y="96" width="40" height="52" rx="14" fill="#12A150" stroke="${I}" stroke-width="6" transform="rotate(30 350 122)"/>`;
  return `<g class="pbc-float"><text x="340" y="130" font-size="40">💫</text></g>`; }
function chArm(sh,el,ha,c,S){ const I=CH_INK, d=`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${ha[0]} ${ha[1]}`;
  return `<path d="${d}" fill="none" stroke="${I}" stroke-width="46" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="32" stroke-linecap="round"/><circle cx="${ha[0]}" cy="${ha[1]}" r="22" fill="${S}" stroke="${I}" stroke-width="7"/>`; }
function chBody(id,P,mood){ const I=CH_INK, S=P.skin, c=P.lowT==='dress'?P.shirt:P.shirt, po=CH_POSE[mood]||CH_POSE.base;
  const sleeve=P.style==='hijab'?P.scarf2:P.shirt;
  const legs= P.lowT==='dress'
    ? `<path d="M178 600 l-30 230 h218 l-30 -230z" fill="${P.low}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="218" cy="838" rx="34" ry="16" fill="#3a2a22" stroke="${I}" stroke-width="6"/><ellipse cx="296" cy="838" rx="34" ry="16" fill="#3a2a22" stroke="${I}" stroke-width="6"/>`
    : P.lowT==='skirt'
    ? `<rect x="206" y="700" width="32" height="120" fill="${S}" stroke="${I}" stroke-width="7"/><rect x="276" y="700" width="32" height="120" fill="${S}" stroke="${I}" stroke-width="7"/><path d="M180 600 l-26 130 h206 l-26 -130z" fill="${P.low}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="214" cy="830" rx="34" ry="16" fill="#ef4565" stroke="${I}" stroke-width="6"/><ellipse cx="300" cy="830" rx="34" ry="16" fill="#ef4565" stroke="${I}" stroke-width="6"/>`
    : P.lowT==='shorts'
    ? `<rect x="200" y="690" width="36" height="130" fill="${S}" stroke="${I}" stroke-width="7"/><rect x="278" y="690" width="36" height="130" fill="${S}" stroke="${I}" stroke-width="7"/><path d="M182 600 h150 l8 110 h-74 l-9 -40 l-9 40 h-74z" fill="${P.low}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M180 826 h66 v-14 q-30 -10 -60 0z M268 826 h66 v-14 q-30 -10 -60 0z" fill="#fff" stroke="${I}" stroke-width="6"/>`
    : `<path d="M184 600 h146 l10 226 h-66 l-17 -170 l-17 170 h-66z" fill="${P.low}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="208" cy="832" rx="36" ry="16" fill="#2a2a2a" stroke="${I}" stroke-width="6"/><ellipse cx="306" cy="832" rx="36" ry="16" fill="#2a2a2a" stroke="${I}" stroke-width="6"/>`;
  const torso=`<path d="M172 430 q8 -50 85 -50 q77 0 85 50 l-6 180 h-158z" fill="${P.shirt}" stroke="${I}" stroke-width="8" stroke-linejoin="round"/>`;
  const shL=[186,430], shR=[328,430];
  const arms=chArm(shL,po.L[0],po.L[1],sleeve,S)+chArm(shR,po.R[0],po.R[1],sleeve,S);
  return {body:`<ellipse cx="257" cy="846" rx="150" ry="18" fill="#000" opacity=".12" class="pbc-shadow"/>${legs}${torso}${po.front?'':arms}`, arms:po.front?arms:''};
}
function chLouroFull(mood){ const d=chLouro(mood,1), I=CH_INK; const bigIce=mood==='frozen'?`<rect x="80" y="10" width="352" height="712" rx="40" fill="#dff4ff" opacity=".5" stroke="#5bb8f0" stroke-width="9"/><path d="M120 60 l34 44 M392 80 l-30 36 M130 640 l30 -24 M380 600 l-26 30" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M150 10 v34 M220 10 v46 M300 10 v30 M370 10 v40" stroke="#5bb8f0" stroke-width="9" stroke-linecap="round"/>`:'';
  /* ذيل خلف الجسم، جسم بيضاوي قصير، أرجل قصيرة */
  const tail=`<path d="M232 600 l-40 150 l46 -54 l22 80 l20 -80 l46 54 l-40 -190z" fill="#ef4565" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><path d="M250 600 l-8 120 M272 600 l10 110" stroke="#FFD23F" stroke-width="7" stroke-linecap="round"/>`;
  const egg=`<path d="M160 300 q-70 250 97 330 q167 -80 97 -330z" fill="#2F6FED" stroke="${I}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="257" cy="500" rx="62" ry="108" fill="#FFD23F" stroke="${I}" stroke-width="7"/><path d="M226 440 q31 14 62 0 M222 480 q35 14 70 0 M224 520 q33 14 66 0" stroke="#e8b923" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M150 420 q-30 90 20 170 q30 -60 26 -150z" fill="#1f56c9" stroke="${I}" stroke-width="7" stroke-linejoin="round"/>`;
  const legs=`<ellipse cx="257" cy="730" rx="120" ry="15" fill="#000" opacity=".12"/><path d="M226 618 v86 M290 618 v86" stroke="#8a8f99" stroke-width="18" stroke-linecap="round"/><path d="M196 712 h58 M224 704 l-22 18 M262 712 h58 M290 704 l22 18" stroke="#E8890B" stroke-width="15" stroke-linecap="round"/>`;
  return {bg:'none', short:1, body:tail+egg+legs+d.body.replace(/<rect x="96" y="60"[^>]*>.*$/s,'')+bigIce, props:d.props}; }
function charFull(id,mood,h,opt){ id=CHARS[id]?id:'louro'; mood=mood||'base'; h=h||160; opt=opt||{};
  const d=id==='louro'?chLouroFull(mood):chPerson(id,mood,true); let w;
  const anim=opt.still?'':({happy:'pbc-jump',party:'pbc-jump',oops:'pbc-shake',worried:'pbc-shake',sad:'pbc-sag'}[mood]||'pbc-float2');
  const vh=d.short?790:900; w=Math.round(h*532/vh);
  return `<svg class="pbfull${opt.still?' pbstill':''}" xmlns="http://www.w3.org/2000/svg" viewBox="-10 -40 532 ${vh}" width="${w}" height="${h}" role="img" aria-label="${CHARS[id].n}">
  ${opt.noCss?'':`<style>${CH_CSS}${CH_CSS2}${opt.still?'.pbstill *{animation:none!important}':''}</style>`}
  <g class="${anim}">${d.body}${d.fullArms||''}${d.props||''}</g></svg>`; }
const CH_CSS2=`.pbc-float2{animation:pbcF2 3.4s ease-in-out infinite}
.pbc-jump{animation:pbcJump .9s cubic-bezier(.3,1.6,.5,1) infinite;transform-origin:256px 850px}
.pbc-shake{animation:pbcShake 1.6s ease-in-out infinite;transform-origin:256px 850px}
.pbc-sag{animation:pbcSag 3s ease-in-out infinite;transform-origin:256px 850px}
@keyframes pbcF2{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes pbcJump{0%,100%{transform:translateY(0) scale(1,1)}15%{transform:translateY(0) scale(1.06,.92)}45%{transform:translateY(-70px) scale(.96,1.05)}75%{transform:translateY(0) scale(1.04,.95)}}
@keyframes pbcShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-4deg)}40%{transform:rotate(4deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(1deg)}}
@keyframes pbcSag{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.97)}}
@media (prefers-reduced-motion:reduce){.pbc-float2,.pbc-jump,.pbc-shake,.pbc-sag{animation:none}}`;

/* ---------- الواجهة العامة ---------- */
function charSvg(id, mood, size, opt){
  id=CHARS[id]?id:'louro'; mood=mood||'base'; size=size||64; opt=opt||{};
  const u='c'+(++CH_UID), d=id==='louro'?chLouro(mood):chPerson(id,mood);
  const still=opt.still?' style="--x:0"':'';
  /* الأحجام الصغيرة: تكبير على الوجه حتى تظهر التفاصيل */
  const zoom=opt.zoom!=null?opt.zoom:size<=110, cy=zoom?(id==='louro'?208:250):256, r=zoom?(id==='louro'?182:150):250;
  return `<svg class="pbchar${opt.still?' pbstill':''}" xmlns="http://www.w3.org/2000/svg" viewBox="${256-r} ${cy-r} ${2*r} ${2*r}" width="${size}" height="${size}" role="img" aria-label="${CHARS[id].n}"${still}>
  <defs><clipPath id="${u}"><circle cx="256" cy="${cy}" r="${r}"/></clipPath></defs>
  ${opt.noCss?'':`<style>${CH_CSS}${opt.still?'.pbstill *{animation:none!important}':''}</style>`}
  <g clip-path="url(#${u})"><rect x="0" y="0" width="512" height="520" fill="${d.bg}"/>
  <circle cx="200" cy="170" r="190" fill="#fff" opacity=".13"/>
  ${d.body}${zoom?d.props:''}</g>${zoom?'':d.props}
  <circle cx="256" cy="${cy}" r="${r-(zoom?4:2)}" fill="none" stroke="${CH_INK}" stroke-width="${zoom?7:6}" opacity=".9"/>
</svg>`;
}
/* المعلم المناسب لكل نوع سؤال */
function charForQ(q){
  if(!q) return 'yara';
  if(q.say||q.listen||q.audio||q.shadow||q.speak) return 'lia';
  if(q.write) return 'sara';
  if(q.order||q.words||q.dlg||q.chat) return 'thiago';
  if(q.tf||q.rule||q.grammar||/صح أم خطأ/.test(String(q.q||''))) return 'karim';
  return 'yara';
}
/* جمل رد الفعل بعد الإجابة — لكل معلم أسلوبه */
const CH_SAY={
  louro:{ok:['أحسنت! 🎉','رائع جدًا!','هكذا تكون البطولة!','لورو فخور بك 🦜','ممتاز، استمر!'],bad:['لا بأس، سنعيدها لاحقًا 💪','قريب جدًا!','حتى الببغاء يخطئ أحيانًا 🦜','تعلّمنا شيئًا جديدًا!']},
  yara:{ok:['Muito bem! أحسنت 👏','Perfeito! ممتاز','هذا هو الدرس بالضبط!','Isso! صحيح','أنت تتقدّم بسرعة!'],bad:['انظر للإجابة الصحيحة واحفظها 😊','Calma! خطوة خطوة','سأذكّرك بها في المراجعة','الخطأ جزء من التعلّم']},
  sara:{ok:['كتابة صحيحة ✍️','بدون أي خطأ! ✅','إملاء ممتاز','أعجبتني دقّتك'],bad:['انتبه للحروف والعلامات ✍️','قارن كتابتك بالصحيحة','حرف واحد يصنع الفرق','سنصححها معًا في المراجعة']},
  karim:{ok:['فهمت القاعدة تمامًا 💡','إجابة ذكية!','بالضبط، هذا هو المنطق','أحسنت التفكير'],bad:['فكّر في القاعدة مرة أخرى 💡','سؤال صعب فعلًا، لا تقلق','اسألني في «اسأل» إن احتجت شرحًا','سنعود لهذه القاعدة']},
  thiago:{ok:['Show! رائع 🤙','Mandou bem! أحسنت','كأنك برازيلي!','Valeu! ممتاز'],bad:['Tranquilo! لا مشكلة 🤙','جرّب ترتيبًا آخر في المرة القادمة','الحوار يحتاج تدريبًا، استمر','Bora! هيا نكمل']},
  lia:{ok:['سمعك ممتاز 🎧','سمعتها صحيحة!','Lindo! جميل','تركيز رائع'],bad:['استمع مرة أخرى بهدوء 🎧','جرّب السرعة البطيئة 🐢','الأذن تتعوّد مع الوقت','أعد الاستماع وستلتقطها']}
};
function charSay(id,ok){ const L=(CH_SAY[id]||CH_SAY.louro)[ok?'ok':'bad']; return L[Math.floor(Math.random()*L.length)]; }
function charTag(id,mood,size){ id=CHARS[id]?id:'louro'; return `<span class="chtag">${charSvg(id,mood||'teach',size||34)}<b>${CHARS[id].n}</b></span>`; }
