/* traps.js — 🗣️ فخاخ النطق عند العرب
   كل فخ: شرح قصير + أمثلة مسموعة + تدريب (اسمع واختر / كيف تُنطق / انطق بالميكروفون).
   u = يُفتح بعد إنهاء هذه الوحدة (رقم الوحدة في المنهج). */
const TRAPS=[
 {id:'pb', u:0, e:'🅿️', t:'P أم B؟',
  why:'العربية ليس فيها حرف P، فيقول كثير من العرب B مكانه. في البرتغالية الفرق يغيّر المعنى: <b class="pt">pato</b> بطة، و<b class="pt">bato</b> أطرق. انطق P مثل B تمامًا، لكن <b>بدون صوت من الحلق</b> ومع نفخة هواء خفيفة من الشفتين.',
  pairs:[['pato','بطة','bato','أطرق'],['pelo','شَعر','belo','جميل'],['pomba','حمامة','bomba','قنبلة'],['pote','برطمان','bote','قارب صغير']]},
 {id:'vf', u:1, e:'✌️', t:'V أم F؟',
  why:'حرف V ليس في العربية، فيقول بعض العرب F مكانه. ضع أسنانك العليا على شفتك السفلى كما في F، لكن <b>شغّل صوتك</b> معه. <b class="pt">vaca</b> بقرة، و<b class="pt">faca</b> سكين!',
  pairs:[['vaca','بقرة','faca','سكين'],['vila','قرية صغيرة','fila','طابور'],['vez','مرة','fez','فعل'],['veia','وريد','feia','قبيحة']]},
 {id:'rr', u:1, e:'🚗', t:'R تُنطق «هـ» أحيانًا',
  why:'في البرازيل: R في <b>أول الكلمة</b> و<b>RR</b> تُنطق قريبة من «هـ» أو «خ» خفيفة: <b class="pt">rua</b> «هوا»، <b class="pt">carro</b> «كاهو». أما R الواحدة <b>بين حرفين متحركين</b> فتُنطق «ر» خفيفة جدًا: <b class="pt">caro</b> «كارو». والفرق يغيّر المعنى!',
  pairs:[['caro','غالٍ','carro','سيارة'],['era','كان','erra','يخطئ'],['coro','جوقة','corro','أركض'],['muro','سور','murro','لكمة']]},
 {id:'sz', u:1, e:'🏠', t:'S بين متحركين تُنطق «ز»',
  why:'إذا جاء حرف S وحده <b>بين حرفين متحركين</b> يُنطق «ز»: <b class="pt">casa</b> «كازا». وإذا أردت صوت «س» بينهما تُكتب SS أو Ç: <b class="pt">caça</b> «كاسا» ومعناها صيد.',
  pairs:[['casa','بيت','caça','صيد'],['rosa','وردة','roça','حقل'],['asa','جناح','assa','يشوي']]},
 {id:'h', u:1, e:'🤫', t:'H لا تُنطق أبدًا',
  why:'العربي ينطق الهاء دائمًا، لكن H في أول الكلمة البرتغالية <b>صامتة تمامًا</b>: <b class="pt">hotel</b> «أوتيو»، <b class="pt">hoje</b> «أوژي». (وفي NH وLH لها صوت آخر سنتعلمه.)',
  sounds:[['hotel','أوتيو','هوتيل'],['hoje','أوژي','هوجي'],['homem','أوميⁿ','هوميم'],['hora','أورا','هورا']]},
 {id:'end', u:1, e:'🔚', t:'E وO في آخر الكلمة',
  why:'في آخر الكلمة تقريبًا دائمًا: E تُنطق «ي» وO تُنطق «و» خفيفة. <b class="pt">nome</b> «نومي» وليس «نومي-إ»، و<b class="pt">carro</b> «كاهو» وليس «كاروه».',
  sounds:[['nome','نومي','نومِه'],['leite','لَيتشي','لَيتِه'],['obrigado','أوبريجادو','أوبريجادُه'],['tarde','تاردژي','تارده']]},
 {id:'td', u:2, e:'☕', t:'T وD قبل «ي» = «تش» و«دج»',
  why:'إذا جاء بعد T أو D صوت «ي» (حرف I، أو E في آخر الكلمة) يُنطق T «تش» وD «دج»: <b class="pt">tia</b> «تشيا»، <b class="pt">dia</b> «دژيا»، <b class="pt">leite</b> «لَيتشي». هذه أشهر علامة للهجة البرازيلية.',
  sounds:[['tia','تشيا','تيا'],['dia','دژيا','ديا'],['noite','نويتشي','نويتي'],['cidade','سيدادژي','سيدادي'],['gente','ژيⁿتشي','ژيⁿتي']]},
 {id:'l', u:1, e:'☀️', t:'L في آخر المقطع = «و»',
  why:'في البرازيل L في آخر المقطع تُنطق «و» وليس «ل»: <b class="pt">Brasil</b> «برازيو»، <b class="pt">sol</b> «سوو». لذلك <b class="pt">mal</b> و<b class="pt">mau</b> تُنطقان بنفس الطريقة!',
  sounds:[['Brasil','برازيو','برازيل'],['sol','سوو','سول'],['azul','أزوو','أزول'],['hotel','أوتيو','أوتيل']]},
 {id:'nh', u:1, e:'💤', t:'NH وLH',
  why:'<b>NH</b> تُنطق «نْي» مثل «ني» سريعة ملتصقة، و<b>LH</b> تُنطق «لْي». لا تنطقهما «ن» و«ل» عادية، لأن المعنى يتغيّر: <b class="pt">sono</b> نوم، و<b class="pt">sonho</b> حلم.',
  pairs:[['sono','نوم','sonho','حلم'],['fila','طابور','filha','بنت'],['vela','شمعة','velha','عجوز'],['mala','حقيبة','malha','قماش']]},
 {id:'nas', u:0, e:'👃', t:'الأصوات الأنفية',
  why:'إذا رأيت <b>~</b> فوق الحرف، أو M/N في آخر المقطع، فالصوت يخرج من <b>الأنف</b> ولا تنطق N كاملة: <b class="pt">pão</b> «پاوⁿ»، <b class="pt">sim</b> «سيⁿ». وبدون الأنف يتغيّر المعنى.',
  pairs:[['lã','صوف','lá','هناك'],['vim','جئتُ','vi','رأيتُ'],['som','صوت','só','فقط'],['mão','يد','mau','سيئ']]},
 {id:'oe', u:12, e:'👵', t:'é و ê ، ó و ô',
  why:'العلامة فوق الحرف تغيّر الصوت: <b>é وó</b> مفتوحتان (الفم مفتوح أكثر)، و<b>ê وô</b> مغلقتان. <b class="pt">avó</b> الجدة، و<b class="pt">avô</b> الجد!',
  pairs:[['avó','الجدة','avô','الجد'],['pode','يستطيع (الآن)','pôde','استطاع (في الماضي)'],['céu','سماء','seu','لك / ملكك']]},
];
function trapDone(id){ const t=(curP().traps||{})[id]; return !!(t&&t.pass); }
function trapOpen(T){ try{ if(ownerBypass()) return true; return maxDone()>=T.u; }catch(e){ return T.u===0; } }
/* أسئلة الفخ: نفس الفكرة بأشكال مختلفة (6–8 أسئلة) */
function trapQs(T){
  const qs=[], R=a=>shuffle(a.slice());
  if(T.pairs){
    R(T.pairs).forEach(([a,am,b,bm],k)=>{ const tgt=Math.random()<.5?0:1, w=tgt?b:a;
      qs.push({key:'TR'+T.id+'l'+k, noSrs:1, q:'🎧 أي كلمة سمعت؟', say:w, a:[`${a} · ${am}`,`${b} · ${bm}`], c:tgt});
      const w2=tgt?a:b; qs.push({key:'TR'+T.id+'m'+k, noSrs:1, q:`🎧 اسمع: ما معنى الكلمة؟`, say:w2, a:[am,bm], c:tgt?0:1}); });
    R(T.pairs).slice(0,2).forEach(([a,am,b,bm],k)=>{ const w=k%2?b:a; qs.push({key:'TR'+T.id+'s'+k, noSrs:1, speak:1, q:'🎙️ اسمع ثم انطق بالبرتغالية', say:w, ans:w, hint:k%2?bm:am}); });
  } else {
    R(T.sounds).forEach(([w,ok,bad],k)=>{ qs.push({key:'TR'+T.id+'h'+k, noSrs:1, q:`🎧 كيف تُنطق <b class="pt">${esc(w)}</b>؟`, say:w, a:[ok,bad], c:0});
      qs.push({key:'TR'+T.id+'s'+k, noSrs:1, speak:1, q:'🎙️ اسمع ثم انطق بالبرتغالية', say:w, ans:w, hint:'«'+ok+'»'}); });
  }
  const sp=qs.filter(q=>q.speak).slice(0,2), ot=R(qs.filter(q=>!q.speak));
  return [...ot.slice(0,8-sp.length), ...sp];
}
function trapsPage(id){
  needAudio(0);
  if(!id){ const box=subPage('🗣️ فخاخ النطق عند العرب','tools'), done=TRAPS.filter(t=>trapDone(t.id)).length;
    box.innerHTML=`<div class="why">🗣️ أصوات في البرتغالية تختلف عن العربية، ويخطئ فيها أغلب العرب. لكل فخ شرح قصير، ثم أسئلة قصيرة: تسمع وتميّز، ثم تنطق بالميكروفون. (${done}/${TRAPS.length})</div>
      ${TRAPS.map(T=>{ const op=trapOpen(T), dn=trapDone(T.id); return `<button class="card rowcard" ${op?`data-tr="${T.id}"`:'disabled style="opacity:.55"'}><span class="rc-i">${T.e}</span><span class="rc-t"><b>${typeof ncIso==="function"?ncIso(esc(T.t)):esc(T.t)}</b><small>${dn?'✅ أتقنته':op?'لم تتدرّب عليه بعد':'🔒 يُفتح بعد الوحدة '+(T.u+1)}</small></span><span class="arr">‹</span></button>`; }).join('')}`;
    box.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>location.hash='trap-'+b.dataset.tr); return; }
  const T=TRAPS.find(t=>t.id===id); if(!T) return go('traps');
  const box=subPage(T.e+' '+T.t,'traps'), ex=T.pairs?T.pairs.slice(0,3).map(([a,am,b,bm])=>`<div class="trrow"><button class="trw" data-say="${esc(a)}"><b class="pt">🔊 ${esc(a)}</b><small>${esc(am)}</small></button><span>≠</span><button class="trw" data-say="${esc(b)}"><b class="pt">🔊 ${esc(b)}</b><small>${esc(bm)}</small></button></div>`).join('')
    : T.sounds.slice(0,4).map(([w,ok])=>`<div class="trrow"><button class="trw" data-say="${esc(w)}"><b class="pt">🔊 ${esc(w)}</b><small>«${esc(ok)}»</small></button></div>`).join('');
  box.innerHTML=`<div class="card"><p style="margin:0;line-height:1.9">${typeof ncIso==="function"?ncIso(T.why):T.why}</p></div><div class="small center" style="margin:8px 0 4px">👂 اضغط واسمع الفرق:</div>${ex}<button class="btn wide" id="trGo" style="margin-top:10px">🎯 ابدأ التدريب</button>`;
  $('#trGo').onclick=()=>{ const pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, trapQs(T), {xp:5, onDone:r=>{ const p=curP(); p.traps=p.traps||{}; const o=p.traps[id]||{}, pass=r.right/r.total>=.75; p.traps[id]={best:Math.max(o.best||0,r.right),pass:!!(o.pass||pass),t:Date.now()}; persist(); sfxWin&&sfxWin();
      const nx=TRAPS.find(t=>t.id!==id&&trapOpen(t)&&!trapDone(t.id));
      box.innerHTML=`<div class="center result"><div class="bigemo">${pass?'🎉':'💪'}</div><h1>${r.right}/${r.total}</h1><p>${pass?'أحسنت! أذنك الآن تميّز هذا الصوت.':'تحتاج تدريبًا أكثر قليلًا. أعد التدريب بعد أن تسمع الأمثلة مرة أخرى.'}</p>
        ${pass&&nx?`<button class="btn wide" id="trN">التالي: ${nx.e} ${esc(nx.t)}</button>`:`<button class="btn wide" id="trA">🔁 أعد التدريب</button>`}<button class="btn sec wide" id="trL" style="margin-top:8px">🗣️ كل فخاخ النطق</button></div>`;
      const n=$('#trN'); if(n) n.onclick=()=>location.hash='trap-'+nx.id; const a=$('#trA'); if(a) a.onclick=()=>trapsPage(id); $('#trL').onclick=()=>go('traps'); }}); };
}
/* اقتراح في الرئيسية: أول فخ مفتوح لم يُتدرَّب عليه (يُخفى 3 أيام عند «لاحقًا») */
function trapHomeCard(){ try{ const p=curP(); if((p.trapSnooze||0)>Date.now()) return ''; const T=TRAPS.find(t=>trapOpen(t)&&!trapDone(t.id)&&maxDone()>=t.u+1); if(!T) return '';
  return `<div class="card ncnew" id="trHome"><b>🗣️ فخ نطق: ${T.e} ${esc(T.t)}</b><div class="small">دقيقتان تصلحان خطأ نطق شائعًا عند العرب.</div><div class="row2" style="margin-top:6px"><button class="btn" onclick="location.hash='trap-${T.id}'">ابدأ</button><button class="btn sec" id="trSn">لاحقًا</button></div></div>`; }catch(e){ return ''; } }
