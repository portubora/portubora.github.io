/* slang2.js — ♾️ العامية بلا نهاية: بعد الدروس المكتوبة يدويًا، كل درس جديد يُجهَّز تلقائيًا ويفتح عند إنهاء الذي قبله.
   كل درس: موقف من الشارع ← 5–6 تعبيرات حقيقية ← حوار شارع ← تدريب ← 📞 مكالمة يستعمل فيها التعبيرات.
   الأمان: عامية نظيفة فقط (فلتر كلمات + شرط ثقة عالية + عدم التكرار)، وزر «⚠️ أبلغ» يصل للمالك ويخفي التعبير.
   الدرس التالي يُجهَّز في الخلفية وأنت تذاكر الحالي. */
const SLX_TH=[
 ['🛒','في السوق والفيرا','at the street market (feira) and supermarket','بائع في الفيرا'],
 ['🚌','المواصلات','on the bus, metro and at the bus stop','راكب برازيلي'],
 ['💼','مع زملاء العمل','with coworkers at the office','زميل في العمل'],
 ['📱','رسائل الواتساب','in WhatsApp messages and voice notes (written slang and abbreviations)','صديق على الواتساب'],
 ['⚽','حديث الكرة','talking about football with friends','صديق يحب الكرة'],
 ['🏘️','مع الجيران','with neighbors in the building or street','جارك'],
 ['🍔','في المطعم والسناك بار','at a lanchonete, restaurant or bakery','نادل في سناك بار'],
 ['💸','المال والأسعار','about money, prices, expensive and cheap, bargaining','بائع في محل'],
 ['🚗','الازدحام والقيادة','about traffic, driving and parking','سائق تاكسي'],
 ['😮','الدهشة والإعجاب','to express surprise and admiration','صديق برازيلي'],
 ['😩','التعب والضغط','to talk about being tired, stressed or busy','زميل في العمل'],
 ['😄','الفرح والحماس','to express happiness and excitement','صديق برازيلي'],
 ['🙏','الاعتذار والمجاملة','to apologize politely and be kind','جارك'],
 ['😤','الشكوى بأدب','to complain politely about a problem','موظف خدمة العملاء'],
 ['⏰','الاستعجال والتأخير','about being late, hurrying and waiting','صديق ينتظرك'],
 ['📅','ترتيب المواعيد','to make, confirm or change plans','صديق برازيلي'],
 ['🙅','الرفض المهذب','to say no politely to an invitation or offer','صديق يدعوك'],
 ['🌦️','الطقس','about heat, rain and cold weather','جار في المصعد'],
 ['🍽️','الأكل والجوع','about food, hunger and taste','صديق في الغداء'],
 ['🔧','تصليحات البيت','with a plumber or repairman at home','عامل صيانة'],
 ['🏥','الصيدلية والصحة','at the pharmacy and talking about feeling sick','صيدلي'],
 ['🏫','مدرسة الأولاد','with other parents at the school gate','أب أو أم في المدرسة'],
 ['📞','المكالمات','on the phone: answering, bad signal, calling back','موظف على الهاتف'],
 ['🛍️','المحلات والتسوق','in clothes and shoe shops','بائعة في محل'],
 ['🤝','التعارف والسلام','meeting people and small talk','شخص تتعرف عليه'],
 ['💡','النصيحة والرأي','to give advice and opinions','صديق برازيلي'],
 ['🏖️','الإجازة والنزهة','about weekends, trips and the beach with family','صديق برازيلي'],
 ['🏋️','الرياضة والنادي','at the gym and sports','مدرب في النادي'],
 ['🌆','لهجة ساو باولو','typical expressions from São Paulo (tag region SP)','شخص من ساو باولو'],
 ['🏝️','لهجة ريو','typical expressions from Rio de Janeiro (tag region RJ)','شخص من ريو'],
 ['🌵','لهجة الشمال الشرقي','typical expressions from the Northeast (tag region Nordeste)','شخص من الشمال الشرقي'],
 ['🧉','لهجة الجنوب','typical expressions from the South, gaúcho (tag region Sul)','شخص من الجنوب'],
 ['🧀','لهجة ميناس','typical expressions from Minas Gerais (tag region MG)','شخص من ميناس']
];
const SLX_BAD=/\b(porra|caralh|puta|put[ao]s?\b|merda|fod[ae]|fud|buceta|cu\b|cuzão|pinto|pau\b|viad|bicha|maconh|droga|cacete|bosta|piranh|vagabund|transa|tesão|safad|cerveja|cachaça|bêbad|pinga|balada|crack|baseado|otári|idiot|burr[ao]|vadia|desgraç|diabo|inferno|bund|peito|pelad|sexo|beij|namor|pegar geral|corno|chifr)/i;
function slxP(){ const p=curP(); p.slx=p.slx||[]; p.slxBad=p.slxBad||[]; return p; }
function slxTh(n){ return SLX_TH[n%SLX_TH.length]; }
function slxHandAllDone(){ try{ for(let ui=0;ui<SLANG.length;ui++) for(let li=0;li<SLANG[ui].ls.length;li++) if(slangOpen(ui,li)&&!slangDone(ui,li)) return false; return maxDone()>=39; }catch(e){ return false; } }
function slxDone(n){ const r=(curP().slang||{})['x'+n]; return !!(r&&r.pass); }
function slxOpen(n){ if(ownerBypass()) return true; if(!slxHandAllDone()) return false; return n===0||slxDone(n-1); }
function slxKnown(){ const p=slxP(), S=new Set(); try{ SLANG.forEach(u=>u.ls.forEach(l=>l.it.forEach(x=>S.add(x.p.toLowerCase())))); }catch(e){} p.slx.forEach(L=>L&&(L.it||[]).forEach(x=>S.add(x.p.toLowerCase()))); return S; }
const SLX_GEN={};
async function slxGen(n){
  const p=slxP(); if(p.slx[n]) return p.slx[n]; if(SLX_GEN[n]) return SLX_GEN[n];
  return SLX_GEN[n]=(async()=>{ try{
    const sample=await getSample(); if(!sample) throw {code:'noai'};
    const th=slxTh(n), round=Math.floor(n/SLX_TH.length), known=[...slxKnown()].slice(-160).join(', ');
    let tries=0, L=null;
    while(tries<2&&!L){ tries++;
      const r=await sample.json(`You teach REAL Brazilian street Portuguese (gíria and everyday spoken expressions) to Arabic-speaking Muslim adults and families. Lesson topic: expressions used ${th[2]}. Learner level: ${lvText()}. Round ${round+1} (round 1 = the most common basics of this topic, later rounds = less basic but still very common expressions).
STRICT RULES: only expressions that Brazilians REALLY use today and that are widely understood; CLEAN only: no swear words, no sexual meaning or double meaning, no drugs/alcohol/parties/dating, no insults, nothing offensive to religion. If an expression is regional, set "reg" (SP, RJ, Nordeste, Sul, MG); else "". Do NOT repeat any of these already-taught expressions: ${known}.
Give 6 items. For each: "p" the expression, "r" its pronunciation in Arabic letters (Brazilian accent; use ڤ for v, پ for p, ژ for j), "m" meaning in simple Modern Standard Arabic (short), "f" the formal/standard equivalent in Portuguese, "l" literal meaning in Arabic if it is an idiom else "", "g" "g" if fine with anyone or "y" if only with friends, "reg", "ex" [a natural example sentence, its Arabic translation], "sure" 0-100 how sure you are this is real, common, current and clean.
Then "dlg": a natural street dialogue of 6-8 short lines between two Brazilians using at least 4 of the items: [["line pt","Arabic translation","A or B"],...]. And "t": a short Arabic title (3-5 words) for this lesson.
Return only JSON: {"t":"...","it":[...],"dlg":[...]}`, {modelTier:'quick',cache:false});
      const seen=slxKnown(), it=(r&&r.it||[]).filter(x=>x&&x.p&&x.m&&x.ex&&x.ex[0]&&(+x.sure||0)>=80&&!SLX_BAD.test(x.p+' '+x.ex[0]+' '+(x.f||''))&&!seen.has(String(x.p).toLowerCase()))
        .map(x=>({p:String(x.p).trim(),r:String(x.r||''),m:String(x.m),f:String(x.f||''),l:String(x.l||''),g:x.g==='y'?'y':'g',reg:String(x.reg||''),ex:[String(x.ex[0]),String(x.ex[1]||'')]}));
      const dlg=(r&&r.dlg||[]).filter(d=>Array.isArray(d)&&d[0]&&!SLX_BAD.test(d[0])).slice(0,8).map(d=>[String(d[0]),String(d[1]||''),d[2]==='B'?'B':'A']);
      if(it.length>=4) L={n,e:th[0],th:th[1],t:String(r.t||th[1]),it:it.slice(0,6),dlg,at:Date.now()}; }
    if(!L) throw {code:'ai_err'};
    p.slx[n]=L; persist(); return L;
  } finally{ delete SLX_GEN[n]; } })();
}
function slxPrefetch(n){ const p=slxP(); if(!p.slx[n]&&!SLX_GEN[n]) slxGen(n).catch(()=>{}); }

/* قائمة الدروس تحت دروس العامية المكتوبة */
function slxSection(){ const p=slxP(), open=ownerBypass()||slxHandAllDone(); let last=0; while(p.slx[last]&&slxDone(last)) last++;
  const rows=[]; for(let n=Math.max(0,last-6);n<=last;n++){ const L=p.slx[n], th=slxTh(n), dn=slxDone(n), op=open&&slxOpen(n);
    rows.push(`<button class="btn ${dn?'sec':''} wide" style="margin-top:6px" ${op?`data-slx="${n}"`:'disabled'}>${dn?'✅ ':op?'':'🔒 '}${L?L.e+' '+esc(L.t):th[0]+' '+th[1]+(op?' · جديد':'')}</button>`); }
  return `<div class="card" style="margin-top:8px"><b>♾️ عامية الشارع بلا نهاية</b><div class="small">${open?'كل ما تنهي درسًا يجهز لك الذي بعده: مواقف جديدة من الشارع، وحوار، وتدريب، ومكالمة.':'تُفتح بعد أن تنهي دروس العامية التي فوق.'}</div>${rows.join('')}${last>6?`<div class="small center" style="margin-top:6px">أنهيت ${last} درسًا من عامية الشارع 👏</div>`:''}</div>`; }
(function(){ const sp=slangPage; slangPage=function(arg){ sp(arg); if(!arg){ try{ const box=$('#stp'); box.insertAdjacentHTML('beforeend',slxSection()); box.querySelectorAll('[data-slx]').forEach(b=>b.onclick=()=>location.hash='slx-'+b.dataset.slx); }catch(e){} } }; })();
(function(){ const sh=slangHomeCard; slangHomeCard=function(){ const h=sh(); if(h) return h; try{ const p=curP(); if((p.slSnooze||0)>Date.now()||!slxHandAllDone()) return ''; let n=0; while(slxDone(n)) n++; const th=slxTh(n);
  return `<div class="card ncnew" id="slHome"><b>😎 عامية الشارع: ${th[0]} ${th[1]}</b><div class="small">درس جديد ينتظرك: تعبيرات وحوار ومكالمة.</div><div class="row2" style="margin-top:6px"><button class="btn" onclick="location.hash='slx-${n}'">ابدأ</button><button class="btn sec" id="slSn">لاحقًا</button></div></div>`; }catch(e){ return ''; } }; })();

/* صفحة الدرس */
async function slxPage(n){ n=+n||0; needAudio(0);
  if(!slxOpen(n)) return go('slang');
  const box=subPage('😎 '+slxTh(n)[0]+' '+slxTh(n)[1],'slang'), p=slxP();
  let L=p.slx[n]; if(!L){ box.innerHTML='<div class="card center">✍️ يجهّز المعلم درسك من عامية الشارع…</div>';
    try{ L=await slxGen(n); }catch(e){ box.innerHTML=`<div class="warn">${capFor(e&&e.code)}</div><button class="btn wide" id="sxR">🔁 حاول مرة أخرى</button><button class="btn sec wide" style="margin-top:8px" onclick="go('slang')">راجع الدروس السابقة</button>`; $('#sxR').onclick=()=>slxPage(n); return; } }
  slxPrefetch(n+1);
  const it=L.it.filter(x=>!p.slxBad.includes(x.p)); let k=0;
  const card=()=>{ const x=it[k];
    box.innerHTML=`<div class="small center">${k+1} من ${it.length} · ${esc(L.t)}</div><div class="card center" style="margin-top:6px">
      <button class="say huge" data-say="${esc(x.p)}">🔊</button><div class="pt" style="font-size:1.5rem;font-weight:800;margin-top:4px" dir="ltr">${esc(x.p)}</div>${x.r?`<div class="small">«${esc(x.r)}»</div>`:''}
      <div style="font-size:1.1rem;font-weight:700;margin:6px 0">${esc(x.m)}</div>${x.l?`<div class="small">حرفيًا: ${esc(x.l)}</div>`:''}${x.f?`<div class="small">الرسمي: <b class="pt" dir="ltr">${esc(x.f)}</b></div>`:''}
      <div class="small" style="margin-top:4px">${SLG_G[x.g]}${x.reg?' · 📍 '+esc(x.reg):''}</div></div>
      <div class="card" style="margin-top:8px"><button class="link" data-say="${esc(x.ex[0])}">🔊 <b class="pt">${esc(x.ex[0])}</b></button><div class="small">${esc(x.ex[1])}</div></div>
      <div class="row2" style="margin-top:10px">${k?'<button class="btn sec" id="sxB">→ السابق</button>':''}<button class="btn" id="sxN">${k<it.length-1?'التالي ←':(L.dlg.length?'🎧 حوار من الشارع':'🎯 ابدأ التدريب')}</button></div>
      <button class="link small" id="sxBad" style="display:block;margin:10px auto 0">⚠️ أبلغ: هذا التعبير غير صحيح أو غير مناسب</button>`;
    try{ speak(x.p); }catch(e){}
    const bb=$('#sxB'); if(bb) bb.onclick=()=>{ k--; card(); };
    $('#sxN').onclick=()=>{ if(k<it.length-1){ k++; card(); } else if(L.dlg.length) dlg(); else practice(); };
    $('#sxBad').onclick=()=>{ p.slxBad.push(x.p); persist(); try{ pbOutboxAdd({kind:'edit',items:[{d:'⚠️ تعبير عامية غير مناسب: '+x.p+' = '+x.m+'\n'+(x.ex&&x.ex[0]||''),f:{field:'exp'},page:'#slang',title:'',q:'',ver:APP_VER,app:IS_APP?'أندرويد':'ويب',w:'',time:new Date().toLocaleString('ar-EG')}]},true); }catch(e){} toastMini('شكرًا، أخفينا هذا التعبير'); it.splice(k,1); if(!it.length) return go('slang'); k=Math.min(k,it.length-1); card(); }; };
  const dlg=()=>{ let show=false; const draw=()=>{ box.innerHTML=`<div class="card"><b>🎧 حوار من الشارع</b><div class="small">اسمعه بالسرعة الطبيعية، ثم افتح الترجمة إن احتجت.</div>
      <button class="btn wide" id="sxPl">▶️ اسمع الحوار كله</button>
      ${L.dlg.map(d=>`<div class="sxl ${d[2]==='B'?'b':''}"><button class="link" data-say="${esc(d[0])}">🔊 <span class="pt" dir="ltr">${esc(d[0])}</span></button>${show?`<div class="small">${esc(d[1])}</div>`:''}</div>`).join('')}
      <button class="link" id="sxT" style="margin-top:6px">${show?'🙈 أخفِ الترجمة':'👁️ اعرض الترجمة'}</button></div><button class="btn wide" id="sxGo">🎯 ابدأ التدريب</button>`;
    $('#sxT').onclick=()=>{ show=!show; draw(); }; $('#sxGo').onclick=practice;
    $('#sxPl').onclick=()=>{ const Q=L.dlg.map((d,i)=>({id:'sx'+i,l:'pt',t:d[0],p:450,r:typeof rateVal==='function'?rateVal():1})); if(window.AndroidApp&&AndroidApp.podPlay){ try{ AndroidApp.podPlay(JSON.stringify(Q)); return; }catch(e){} } let i=0; const nx=()=>{ if(i>=L.dlg.length) return; const t=L.dlg[i++][0]; try{ const u=new SpeechSynthesisUtterance(t); u.lang='pt-BR'; u.onend=()=>setTimeout(nx,450); speechSynthesis.speak(u); }catch(e){} }; nx(); }; }; draw(); };
  const practice=()=>{ const pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl); const U={id:'x'+n};
    player(pl, slangQs(U,{it}), {xp:5, onDone:r=>{ const key='x'+n, o=(p.slang=p.slang||{})[key]||{}, pass=r.right/r.total>=.75; p.slang[key]={best:Math.max(o.best||0,r.right),pass:!!(o.pass||pass),t:Date.now()}; persist(); try{ sfxWin(); }catch(e){} if(pass) slxPrefetch(n+1);
      box.innerHTML=`<div class="center result"><div class="bigemo">${pass?'😎':'💪'}</div><h1>${r.right}/${r.total}</h1><p>${pass?'أحسنت! الآن جرّبها بلسانك.':'راجع البطاقات مرة أخرى ثم أعد التدريب.'}</p>
        ${pass?'<button class="btn wide mcall" id="sxC">📞 جرّبها في مكالمة</button><button class="btn wide" id="sxX" style="margin-top:8px">الدرس التالي ←</button>':'<button class="btn wide" id="sxA">🔁 أعد الدرس</button>'}<button class="btn sec wide" id="sxL" style="margin-top:8px">😎 كل دروس العامية</button></div>`;
      const c=$('#sxC'); if(c) c.onclick=()=>slxCall(n,L,it); const x=$('#sxX'); if(x) x.onclick=()=>location.hash='slx-'+(n+1); const a=$('#sxA'); if(a) a.onclick=()=>slxPage(n); $('#sxL').onclick=()=>go('slang'); }}); };
  card(); }
function slxCall(n,L,it){ const th=slxTh(n), use=shuffle(it.slice()).slice(0,3);
  callStart({id:'slx'+n,e:th[0],t:'عامية: '+L.t,back:'slang',who:['متعلم يعيش في البرازيل',th[3]],
    role:`a friendly Brazilian (${th[3]}) chatting casually ${th[2]}. Speak informal, clean, everyday Brazilian Portuguese and naturally use some of these expressions: ${it.map(x=>x.p).join(', ')}`,
    g:use.map(x=>`استعمل <bdi dir="ltr">«${esc(x.p)}»</bdi>`)}); }
