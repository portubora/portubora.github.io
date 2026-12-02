/* 📘 دليل الاستخدام — بصوت PortuBora، بالفصحى البسيطة.
   يُفتح من «🎧 الدعم والمساعدة» فقط (بلا أزرار إضافية في التطبيق)،
   ويجيب منه المعلم الذكي عن أسئلة «كيف/أين…» الخاصة بالتطبيق دون أن تُحسب من أسئلته اليومية. */
const PB_GUIDE=[
 {id:'start',ic:'🏠',t:'خطة اليوم والصفحة الرئيسية',kw:['الرئيسية','خطة اليوم','خطه','ابدأ','أبدأ','من أين','الزر الأصفر','تابع'],go:'home',
  d:'أجهّز لك كل يوم خطة قصيرة: درسًا جديدًا، ومراجعة لما تحتاجه، وتحدي اليوم. الزر الأصفر الكبير يأخذك دائمًا إلى الخطوة التالية.',
  s:['افتح الصفحة الرئيسية.','اضغط الزر الأصفر «تابع» لتبدأ من حيث توقفت.','أكمل خطوات الدائرة حتى تمتلئ.']},
 {id:'lessons',ic:'📚',t:'الدروس والوحدات',kw:['الدروس','درس','وحدة','الوحدات','مقفول','مقفل','قفل','يفتح الدرس','الدرس التالي'],go:'path',
  d:'المنهج مقسّم إلى وحدات، وكل وحدة فيها دروس قصيرة. يُفتح الدرس التالي عندما تُنهي الذي قبله، ويمكنك الرجوع إلى أي درس أنهيته في أي وقت.',
  s:['اضغط «الدروس» في الشريط السفلي.','افتح الوحدة واختر الدرس.','تعلّم الكلمات، ثم أجب عن أسئلة الدرس لتفتح ما بعده.']},
 {id:'review',ic:'🔁',t:'المراجعة',kw:['المراجعة','مراجعه','أراجع','انسى','أنسى','تكرار'],go:'review',
  d:'أذكّرك بكل كلمة قبل أن تنساها. ستجد في «المراجعة» ما حان وقته اليوم، وكلما أجبت صحيحًا تباعدت مرات التذكير.',
  s:['اضغط «المراجعة» في الشريط السفلي.','ابدأ مراجعة اليوم.','أجب عن الأسئلة؛ الخطأ يعيد الكلمة إليك قريبًا.']},
 {id:'words',ic:'💪',t:'قوّة كلماتي',kw:['قوة كلماتي','قوه','كلماتي','الخانات','الأربع خانات','كلمات تعلمتها'],go:'newc-w',
  d:'لكل كلمة أربع خانات تمتلئ كلما أجبت عنها صحيحًا، وتنقص إذا ابتعدت عنها طويلًا. يمكنك البحث عن أي كلمة في أعلى الصفحة.',
  s:['من الرئيسية اضغط «كلماتي».','ابحث عن الكلمة أو تصفّح القائمة.','اضغط «💪 تدرّب الآن» لتملأ الخانات.']},
 {id:'dict',ic:'📖',t:'القاموس والبحث عن كلمة',kw:['القاموس','قاموس','ابحث','بحث','معنى كلمة','أجد كلمة','اين كلمة'],go:'dict',
  d:'ابحث بالعربية أو بالبرتغالية في كل كلمات الدروس. يظهر لك المعنى والنطق والدرس الذي فيه الكلمة، مع رابط للدرس.',
  s:['افتح «الأدوات» ثم «القاموس».','اكتب الكلمة بالعربية أو بالبرتغالية.','اضغط اسم الدرس لتنتقل إليه (إن كان مفتوحًا لك).']},
 {id:'tutor',ic:'🤖',t:'المعلم الذكي',kw:['المعلم','المدرس','الذكاء','اسأل','صحح','تصحيح','عبارات'],go:'tutor',
  d:'معلمك الذكي يجيبك بالعربية عن أي سؤال، ويصحح جملك البرتغالية، ويحاورك في مواقف حقيقية، ويعطيك عبارات جاهزة لكل موقف.',
  s:['اضغط «المدرس» في الشريط السفلي.','اختر: 📒 عبارات، أو ❓ اسأل، أو ✍️ صحّح، أو 🎭 حوار.','اكتب أو تحدّث بالميكروفون 🎙️.']},
 {id:'gemkey',ic:'🔑',t:'مفتاح Gemini الخاص بك',kw:['مفتاح','جيميني','gemini','جمناي','api','key','حصة','الأسئلة اليومية','انتهت الأسئلة'],go:'gemkey',
  d:'المعلم الذكي مجاني بعدد محدد من الأسئلة كل يوم. إذا أردت أكثر، أنشئ مفتاحك المجاني من Google في دقيقتين، فيعمل المعلم على حصتك أنت.',
  s:['افتح aistudio.google.com وادخل بحساب Gmail.','اضغط Get API key ثم Create API key (واختر Create in new project إن سُئلت).','انسخ المفتاح (يبدأ بـ AQ. أو AIza).','افتح «حسابي» ← «مفتاح Gemini»، والصقه، واضغط «حفظ».']},
 {id:'dlgs',ic:'🎭',t:'حواراتي',kw:['حواراتي','حوار','حوارات','اكتب حوار','أكتب حوارا','موقف'],go:'dlgs',
  d:'اكتب أي موقف تحتاجه بالعربية، فأحوّله إلى حوار برتغالي بنطقه، وتُستخرج كلماته إلى مراجعتك. ويمكنك اقتراحه ليستفيد منه كل المتعلمين.',
  s:['افتح «المدرس» ← 🎭 حوار، أو صفحة «الحوارات».','اختر «✍️ اكتب حوارًا» واكتب الموقف بالعربية.','احفظه في «🎭 حواراتي» لتسمعه وتتدرب عليه.','حذف الحوار يحذف كلماته المحفوظة معه.']},
 {id:'listen',ic:'🎧',t:'الاستماع والبودكاست',kw:['استماع','اسمع','بودكاست','podcast','حوارات الاستماع','التظليل','نطق'],go:'pod',
  d:'«بودكاست PortuBora» حلقة يومية قصيرة من كلماتك. و«الاستماع والفهم» نصوص جديدة بأسئلة، و«التظليل» تسمع وتكرر وتقيّم نطقك.',
  s:['افتح «الأدوات».','اختر «بودكاست PortuBora» أو «الاستماع والفهم» أو «التظليل والنطق».']},
 {id:'pdf',ic:'📘',t:'تنزيل كلمات الدروس PDF',kw:['pdf','بي دي اف','تنزيل الكلمات','طباعة','اطبع','ملف الكلمات'],go:'path',
  d:'يمكنك تنزيل كلمات درس أو وحدة أو مستوى كاملًا في ملف PDF مرتب بالنطق والمعنى، ثم حفظه أو مشاركته.',
  s:['افتح «الدروس».','اضغط «📘 تنزيل كلمات الوحدة PDF» تحت الوحدة، أو زر التنزيل داخل الدرس.','اختر «حفظ» أو «مشاركة».']},
 {id:'challenge',ic:'⚔️',t:'التحديات والدوري',kw:['تحدي','تحدى','صديق','الدوري','منافسة','تحدي اليوم','أسئلة الأسبوع'],go:'duel',
  d:'تحدَّ صديقًا على درس أو مستوى وأرسل له التحدي، ونافس المتعلمين في الدوري الأسبوعي، وأجب عن تحدي اليوم وأسئلة الأسبوع.',
  s:['افتح «الأدوات».','اختر «تحدّى صديقًا» أو «الدوري الأسبوعي» أو «تحدي اليوم».']},
 {id:'fam',ic:'👨‍👩‍👧',t:'العائلة وأكثر من شخص',kw:['العائلة','عائلة','أولادي','شخص جديد','ملف','حساب ثاني','أكثر من شخص'],go:'fam',
  d:'يمكن لأكثر من شخص أن يتعلم على الجهاز نفسه، لكل منهم تقدّمه، ويمكنكم أيضًا التعلم معًا من موبايلات مختلفة.',
  s:['من «حسابي» اضغط «👥» ثم «➕ شخص جديد».','أو افتح «الأدوات» ← «العائلة» لتتعلموا معًا.']},
 {id:'kids',ic:'🧒',t:'عالم الطفل',kw:['أطفال','اطفال','طفل','ولدي','ابني','بنتي','عالم الطفل','اخرج من','أخرج من','خروج'],go:'kids',
  d:'عالم خاص بالأطفال: صور وأصوات وألعاب بسيطة لتعلّم الكلمات الأولى.',
  s:['افتح «الأدوات» ← «عالم الطفل» وأضف طفلك.','للخروج إلى حساب الكبار: اضغط «👨‍👩‍👧 خروج الوالدين» أسفل شاشة الطفل، واكتب اسمك أو إيميل الحساب.']},
 {id:'exams',ic:'📝',t:'الاختبارات وCelpe-Bras',kw:['اختبار','امتحان','celpe','سيلبي','شهادة','الشهادات'],go:'exams',
  d:'لكل وحدة ومستوى اختبار يقيس ما تعلّمته، وعند إنهاء المستوى تحصل على شهادة. وفي «امتحان Celpe-Bras» امتحانات حقيقية سابقة.',
  s:['افتح «الأدوات» ← «الاختبارات» أو «امتحان Celpe-Bras».','شهاداتك تجدها في «حسابي».']},
 {id:'placement',ic:'🎯',t:'تحديد المستوى',kw:['تحديد المستوى','مستواي','اختبار المستوى','أعرف قليلا','أعرف البرتغالية'],go:'placement',
  d:'إن كنت تعرف شيئًا من البرتغالية، أبدأ معك من أول المنهج وأتقدّم خطوة خطوة حتى أعرف بالضبط من أين تبدأ. لا تخمّن: اختر «🤷 لا أعلم» إن لم تعرف.',
  s:['افتح «الأدوات» ← «تحديد المستوى».','أجب حتى تظهر النتيجة.','اضغط «ابدأ من الوحدة…».']},
 {id:'backup',ic:'🛡️',t:'حفظ التقدّم والنسخ الاحتياطي',kw:['نسخة','نسخ احتياطي','باك اب','backup','حفظ التقدم','استرجاع','موبايل جديد','غيرت موبايلي'],go:'backup',
  d:'تقدّمك محفوظ في حسابك، فإذا غيّرت الموبايل فادخل بإيميلك وكلمة السر ويرجع كل شيء. والنسخ الاحتياطي في ملف متاح للمشتركين فقط.',
  s:['على الموبايل الجديد: ادخل بإيميلك وكلمة السر.','للنسخ الاحتياطي (للمشتركين): «حسابي» ← «حفظ التقدّم».']},
 {id:'account',ic:'🔐',t:'الحساب وكلمة السر والتفعيل',kw:['كلمة السر','نسيت','الحساب','تفعيل','اشتراك','تجديد','الفترة التجريبية','الإيميل','تسجيل الخروج'],go:'me',
  d:'من «حسابي» تغيّر كلمة السر، وتنقل حسابك إلى إيميل آخر، وتسجّل الخروج. وإن نسيت كلمة السر فاضغط «نسيت كلمة السر» في شاشة الدخول. ولطلب التفعيل أو التجديد راسلني من «🎧 الدعم والمساعدة».',
  s:['افتح «حسابي».','اختر «تغيير كلمة السر» أو «نقل حسابي إلى إيميل آخر».','للتفعيل: «🎧 الدعم والمساعدة» ← «🔑 الحساب والتفعيل».']},
 {id:'support',ic:'🎧',t:'مراسلتي ورسائلي',kw:['راسل','مراسلة','الدعم','مساعدة','مشكلة','اقتراح','رسائلي','رد','تواصل'],go:'mymsgs',
  d:'راسلني بأي مشكلة أو اقتراح أو رأي أو طلب تعديل في درس، وسأعود إليك بالرد في «📬 رسائلي»، ويصلك إشعار عندما أرد.',
  s:['افتح «حسابي» ← «الدعم والمساعدة».','اختر نوع الرسالة واكتبها ثم اضغط «📤 إرسال».','تابع الردود من «📬 رسائلي» أو من الجرس 🔔 في الرئيسية.']},
 {id:'notif',ic:'🔔',t:'الإشعارات والتذكير والتحديث',kw:['إشعار','اشعار','الإشعارات','تذكير','منبه','تحديث','إصدار جديد','لا تصلني'],go:'me',
  d:'أرسل لك تذكيرًا يوميًا ورسائل وإشعارًا عندما أرد عليك أو يصدر تحديث جديد. إن لم تصلك الإشعارات فاسمح بها للتطبيق، واجعل البطارية «غير مقيّدة».',
  s:['من «حسابي» ← «⚙️ الإعدادات» فعّل التذكير.','إن لم تصلك الإشعارات: إعدادات الموبايل ← التطبيقات ← PortuBora ← الإشعارات (سماح) والبطارية (غير مقيّدة).','عند وصول إشعار التحديث اضغطه ثم اختر «تثبيت».']},
 {id:'more',ic:'🧰',t:'أدوات أخرى',kw:['القواعد','قواعد','تصريف','الأفعال','القراءة','الكتابة','العامية','فخاخ','البرازيل في دقيقة','ركن العرب','ملاحظاتي'],go:'tools',
  d:'في «الأدوات» تجد: مرجع القواعد، وتصريف أهم الأفعال، ونصوص القراءة، ومواضيع الكتابة، والعامية البرازيلية، وفخاخ النطق، والبرازيل في دقيقة، وركن العرب، وملاحظاتي.',
  s:['في الرئيسية، انزل إلى «اختصاراتي» واضغط «🧰 كل الأدوات».','اختر الأداة التي تريدها، ويمكنك إضافتها إلى اختصاراتك بزر «تعديل».']}
];
function pbGuideNorm(s){ return String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,''); }
function pbGuideFind(q){ const t=pbGuideNorm(q); let best=null, bs=0; PB_GUIDE.forEach(g=>{ let sc=0; g.kw.forEach(k=>{ const n=pbGuideNorm(k); if(t.includes(n)) sc+=/^[a-z ]+$/.test(n)?4:n.length>3?2:1; }); if(t.includes(pbGuideNorm(g.t))) sc+=3; if(sc>bs){ bs=sc; best=g; } }); return bs>=2?best:null; }
function pbGuideHtml(g,open){ return `<div class="card" style="margin:6px 0"><b>${g.ic} ${esc(g.t)}</b><p style="margin:6px 0;line-height:1.8">${esc(g.d)}</p><ol style="margin:0;padding-inline-start:20px;line-height:1.9">${g.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${open!==false&&g.go?`<button class="btn sec wide" data-ggo="${g.go}" style="margin-top:8px">افتح «${esc(g.t)}»</button>`:''}</div>`; }
function pbGuideBind(root,close){ root.querySelectorAll('[data-ggo]').forEach(b=>b.onclick=()=>{ if(close) close(); go(b.dataset.ggo); }); }
/* صفحة الدليل: نافذة بسيطة (تعمل أيضًا فوق الشاشات المقفلة) */
function pbGuideOpen(){ const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100006;
  m.innerHTML=`<div class="mbox" style="max-height:90vh;overflow:auto;text-align:start"><div style="display:flex;justify-content:space-between;align-items:center"><b>📘 كيف أستخدم التطبيق؟</b><button class="x" id="gX">✕</button></div>
    <input class="wi" id="gQ" placeholder="🔍 ابحث: مفتاح، حوار، PDF، كلمة السر…" style="width:100%;margin:8px 0"><div id="gL"></div></div>`;
  document.body.appendChild(m); const L=m.querySelector('#gL'), close=()=>m.remove(); m.querySelector('#gX').onclick=close;
  const list=()=>{ L.innerHTML=PB_GUIDE.map(g=>`<button class="card" data-gid="${g.id}" style="display:block;width:100%;text-align:start;margin:6px 0;padding:12px"><b>${g.ic} ${esc(g.t)}</b></button>`).join(''); L.querySelectorAll('[data-gid]').forEach(b=>b.onclick=()=>show(PB_GUIDE.find(g=>g.id===b.dataset.gid))); };
  const show=g=>{ L.innerHTML=`<button class="link" id="gB">→ كل الموضوعات</button>`+pbGuideHtml(g, !document.querySelector('#trLock,#acForm,#pbLock')); L.querySelector('#gB').onclick=list; pbGuideBind(L,close); };
  m.querySelector('#gQ').oninput=e=>{ const q=e.target.value.trim(); if(!q) return list(); const t=pbGuideNorm(q); const R=PB_GUIDE.filter(g=>pbGuideNorm(g.t+' '+g.d+' '+g.kw.join(' ')).includes(t)); const f=pbGuideFind(q); if(f&&!R.includes(f)) R.unshift(f);
    L.innerHTML=R.length?R.map(g=>`<button class="card" data-gid="${g.id}" style="display:block;width:100%;text-align:start;margin:6px 0;padding:12px"><b>${g.ic} ${esc(g.t)}</b></button>`).join(''):'<div class="small center">لم أجد موضوعًا بهذا الاسم. راسلني من «🎧 الدعم والمساعدة».</div>'; L.querySelectorAll('[data-gid]').forEach(b=>b.onclick=()=>show(PB_GUIDE.find(g=>g.id===b.dataset.gid))); };
  list(); }
/* المعلم الذكي: أسئلة استخدام التطبيق تُجاب من الدليل مباشرة (دقيقة، ولا تُحسب من الأسئلة اليومية) */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#aGo'); if(!b||b.__pbAi) return; if(window.__pbAiSkip){ window.__pbAiSkip=0; return; } const inp=document.getElementById('aIn'), out=document.getElementById('aOut'); if(!inp||!out) return;
  const q=inp.value.trim(); if(!q) return; const how=/كيف|ازاي|إزاي|اين|أين|فين|وين|طريقه|طريقة|استخدم|اعمل|أعمل|افتح|أفتح|اضيف|أضيف|انزل|أنزل|احذف|أحذف|اغير|أغير|اجد|أجد|ماذا افعل|ماذا أفعل|ليه|لماذا لا|لا يعمل|مش شغال|مقفول/.test(q);
  const g=how?pbGuideFind(q):null; if(!g) return; e.preventDefault(); e.stopImmediatePropagation();
  out.innerHTML=`<div class="small" style="color:#0B6B3A;font-weight:800;margin-bottom:4px">🦜 من دليل PortuBora</div>${pbGuideHtml(g)}<button class="link" id="gAi" style="display:block;margin:6px auto">لم تجد إجابتك؟ اسأل المعلم ←</button>`;
  pbGuideBind(out); out.querySelector('#gAi').onclick=()=>{ b.__pbAi=1; b.click(); setTimeout(()=>{ b.__pbAi=0; },500); }; },true);

/* ❓ صفحة المساعدة: زر في آخر «حسابي» ← كارت «اسأل المعلم» ثم الفهرس */
function helpPage(){ const box=pbPage('📖 Help','me'), ch=(typeof pbCh==='function')?pbCh('karim'):'karim', C=CHARS[ch]||CHARS.karim, f=(typeof NC_SEX==='function'&&NC_SEX()==='f');
  box.innerHTML=`<div class="card" style="border:2px solid #0B6B3A;background:#F1FAF4"><div style="display:flex;gap:10px;align-items:center">${typeof charSvg==='function'?charSvg(ch,'teach',58):''}<div><b>${f?'اسألي':'اسأل'} المعلم عمّا ${f?'تحتاجينه':'تحتاجه'}</b><div class="small">${esc(C.n)} يجيبك عن أي شيء في التطبيق.</div></div></div>
      <div class="inmic" style="margin-top:8px"><textarea class="wi" id="hpIn" rows="2" placeholder="مثال: كيف أنزّل كلمات الوحدة PDF؟" style="display:block;width:100%;box-sizing:border-box"></textarea><button class="ib" id="hpMic" type="button">🎙️</button></div><button class="btn wide" id="hpGo" style="margin-top:6px">${f?'اسألي':'اسأل'} ✨</button><div id="hpOut"></div></div>
    <div class="h2h" style="margin:14px 4px 6px"><span>📘 الفهرس</span></div><div id="hpL"></div>
    <div class="card center small" style="margin-top:10px">لم تجد ما تبحث عنه؟<button class="btn sec wide" id="hpSup" style="margin-top:6px">🎧 راسل PortuBora</button></div>`;
  try{ if(typeof micInto==='function') micInto($('#hpMic'),$('#hpIn'),'ar-SA'); }catch(e){}
  const L=box.querySelector('#hpL');
  L.innerHTML=PB_GUIDE.map(g=>`<details class="setg pbcoll card" style="padding:4px 12px;margin:6px 0"><summary><b>${g.ic} ${esc(g.t)}</b></summary><p style="margin:6px 0;line-height:1.8">${esc(g.d)}</p><ol style="margin:0;padding-inline-start:20px;line-height:1.9">${g.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${g.go?`<button class="btn sec wide" data-ggo="${g.go}" style="margin:8px 0">افتح «${esc(g.t)}»</button>`:''}</details>`).join('');
  pbGuideBind(L);
  box.querySelector('#hpSup').onclick=()=>contactBox();
  box.querySelector('#hpGo').onclick=()=>{ const q=box.querySelector('#hpIn').value.trim(), out=box.querySelector('#hpOut'); if(!q){ box.querySelector('#hpIn').focus(); return; }
    const g=pbGuideFind(q); if(g){ out.innerHTML=`<div class="small" style="color:#0B6B3A;font-weight:800;margin:10px 0 2px">🦜 من دليل PortuBora</div>${pbGuideHtml(g)}<button class="link" id="hpAi" style="display:block;margin:6px auto">لم تجد إجابتك؟ اسأل المعلم ←</button>`; pbGuideBind(out); out.querySelector('#hpAi').onclick=()=>toAi(q); return; }
    toAi(q); };
  const toAi=q=>{ try{ TUT.tab='ask'; TUT.lesson=null; TUT.ctx=''; TUT.prefill=q; TUT.auto=1; window.__pbAiSkip=1; }catch(e){} go('tutor'); };
}
(function(){ if(typeof mePage!=='function') return; const o=mePage; mePage=function(){ const r=o.apply(this,arguments); try{ const v=document.getElementById('view'); if(v&&!document.getElementById('meHelp')){ const b=document.createElement('button'); b.id='meHelp'; b.className='btn sec wide'; b.style.margin='14px 0 4px'; b.textContent='📖 Help'; b.onclick=()=>go('help'); const ft=[...v.children].reverse().find(x=>/الإصدار/.test(x.textContent||'')&&x.children.length<8); if(ft) v.insertBefore(b,ft); else v.appendChild(b); } }catch(e){} return r; }; })();
/* 🔊 اختبار الصوت (في «⚙️ الإعدادات») — يبيّن محرك النطق ونسخة المتصفح ويجرّب المصدرين */
function pbSoundTest(){ const ua=navigator.userAgent, cv=(ua.match(/Chrome\/(\d+)/)||[])[1]||'—', eng=(typeof pbTtsEngine==='function'&&pbTtsEngine())||'—', pt=(typeof nativeTts==='function'&&nativeTts());
  const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100006;
  m.innerHTML=`<div class="mbox" style="text-align:start"><b>🔊 اختبار الصوت</b><div class="small" style="line-height:2;margin:8px 0">محرك النطق: <bdi dir="ltr">${esc(eng)}</bdi><br>البرتغالية في المحرك: ${pt?'✅ متاحة':'❌ غير متاحة'}<br>نسخة المتصفح الداخلي: <bdi dir="ltr">${esc(cv)}</bdi><br>الإصدار: <bdi dir="ltr">${esc(typeof APP_VER!=='undefined'?APP_VER:'')}</bdi></div>
    <button class="btn wide" id="stA">▶️ تشغيل تسجيل جاهز</button><button class="btn sec wide" id="stB" style="margin-top:6px">🗣️ النطق بمحرك الجهاز</button><div class="small" style="margin-top:8px;color:#5E6B62">إن لم تسمع صوتًا، ارفع صوت الوسائط، وصوّر هذه الشاشة وأرسلها من «🎧 الدعم والمساعدة».</div><button class="link" id="stX" style="display:block;margin:8px auto 0">إغلاق</button></div>`;
  document.body.appendChild(m); m.querySelector('#stX').onclick=()=>m.remove();
  m.querySelector('#stA').onclick=()=>{ const k=['olá','Olá','obrigado','Obrigado'].find(x=>window.AUD&&AUD[x])||Object.keys(window.AUD||{})[0]; if(!k){ toastMini('لا توجد تسجيلات'); return; } try{ const a=new Audio(AUD[k]); const pr=a.play(); if(pr&&pr.catch) pr.catch(e=>toastMini('تعذّر التشغيل: '+e.name)); }catch(e){ toastMini('تعذّر التشغيل'); } };
  m.querySelector('#stB').onclick=()=>{ try{ if(IS_APP&&AndroidApp.speak) AndroidApp.speak('Olá, tudo bem?',0.9); else toastMini('غير متاح هنا'); }catch(e){ toastMini('تعذّر النطق'); } }; }
(function(){ if(typeof mePage!=='function') return; const o=mePage; mePage=function(){ const r=o.apply(this,arguments); try{ const d=[...document.querySelectorAll('details.pbcoll')].find(x=>/الإعدادات/.test((x.querySelector('summary')||{}).textContent||'')); if(d&&!d.querySelector('#stOpen')){ const b=document.createElement('button'); b.id='stOpen'; b.className='btn sec wide'; b.style.margin='10px 0 4px'; b.textContent='🔊 اختبار الصوت'; b.onclick=pbSoundTest; d.appendChild(b); } }catch(e){} return r; }; })();
