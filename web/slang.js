/* slang.js — 😎 مسار العامية البرازيلية (عامية نظيفة فقط)
   g: 🟢 تُقال مع أي شخص · 🟡 مع الأصدقاء فقط
   f: المقابل الرسمي · l: المعنى الحرفي (للتعبيرات) · ex: [مثال, ترجمته] */
const SLANG=[
 {id:'s1', u:39, e:'✂️', t:'الكلام المختصر', d:'البرازيليون يختصرون الكلمات في الكلام. إذا لم تعرف هذه الاختصارات فلن تفهمهم وهم يتكلمون بسرعة.', ls:[
  {t:'أهم 5 اختصارات', it:[
   {p:'tô',r:'تو',m:'أكون / أنا (الآن)',f:'estou',g:'g',ex:['Tô em casa.','أنا في البيت.']},
   {p:'tá',r:'تا',m:'يكون / تكون (الآن)',f:'está',g:'g',ex:['Tá bom!','حسنًا! / تمام!']},
   {p:'pra',r:'پرا',m:'لـ / من أجل',f:'para',g:'g',ex:['Isso é pra você.','هذا لك.']},
   {p:'cê',r:'سي',m:'أنت',f:'você',g:'y',ex:['Cê tá bem?','أنت بخير؟']},
   {p:'né',r:'نيه',m:'أليس كذلك؟ / صح؟',f:'não é',g:'g',ex:['É bom, né?','جيد، صح؟']}]},
  {t:'اختصارات أخرى',it:[
   {p:'pro',r:'پرو',m:'إلى الـ (للمذكر)',f:'para o',g:'g',ex:['Vou pro trabalho.','أذهب إلى العمل.']},
   {p:'tava',r:'تاڤا',m:'كنتُ / كان',f:'estava',g:'g',ex:['Eu tava em casa.','كنت في البيت.']},
   {p:'cadê',r:'كاديه',m:'أين؟',f:'onde está',g:'g',ex:['Cadê você?','أين أنت؟']},
   {p:'pera',r:'پيرا',m:'انتظر',f:'espera',g:'y',ex:['Pera aí!','انتظر لحظة!']},
   {p:'tamo junto',r:'تامو ژوⁿتو',m:'أنا معك / نحن معًا',f:'estamos juntos',g:'y',ex:['Valeu, tamo junto!','شكرًا، أنا معك دائمًا!']}]}]},
 {id:'s2', u:45, e:'😎', t:'عامية كل يوم', d:'كلمات تسمعها في كل مكان: في الشارع، والعمل، ومع الجيران.', ls:[
  {t:'تمام وشكرًا وهيا',it:[
   {p:'beleza',r:'بيليزا',m:'تمام / اتفقنا',g:'g',ex:['Amanhã às dez? Beleza!','غدًا الساعة العاشرة؟ اتفقنا!']},
   {p:'valeu',r:'ڤاليو',m:'شكرًا (عادية)',f:'obrigado',g:'g',ex:['Valeu pela ajuda!','شكرًا على المساعدة!']},
   {p:'de boa',r:'دژي بوا',m:'مرتاح / لا مشكلة',g:'y',ex:['Tô de boa.','أنا مرتاح، لا مشكلة.']},
   {p:'bora',r:'بورا',m:'هيا بنا',f:'vamos',g:'y',ex:['Bora comer?','هيا نأكل؟']},
   {p:'falou',r:'فالو',m:'إلى اللقاء / اتفقنا',g:'y',ex:['Falou, até amanhã!','إلى اللقاء، حتى الغد!']}]},
  {t:'الناس',it:[
   {p:'cara',r:'كارا',m:'يا رجل / الشخص',g:'y',ex:['Esse cara é legal.','هذا الشخص لطيف.']},
   {p:'mano',r:'مانو',m:'يا صاحبي',g:'y',ex:['E aí, mano?','كيف الحال يا صاحبي؟']},
   {p:'galera',r:'جاليرا',m:'الجماعة / الأصحاب',g:'y',ex:['Oi, galera!','أهلًا يا جماعة!']},
   {p:'a gente',r:'آ ژيⁿتشي',m:'نحن',f:'nós',g:'g',ex:['A gente vai amanhã.','نحن نذهب غدًا.']},
   {p:'gente!',r:'ژيⁿتشي',m:'يا جماعة!',g:'g',ex:['Gente, vamos!','يا جماعة، هيا!']}]},
  {t:'ردود سريعة',it:[
   {p:'tipo',r:'تشيپو',m:'يعني / مثل',g:'y',ex:['Ele é, tipo, muito bom.','هو، يعني، جيد جدًا.']},
   {p:'tá ligado?',r:'تا ليجادو',m:'هل تفهمني؟',g:'y',ex:['É assim, tá ligado?','هكذا، هل تفهمني؟']},
   {p:'sacou?',r:'ساكو',m:'فهمت؟',g:'y',ex:['É fácil, sacou?','سهلة، فهمت؟']},
   {p:'show',r:'شو',m:'رائع!',g:'y',ex:['Show de bola!','رائع جدًا!']},
   {p:'demais',r:'دژيمايس',m:'جدًا / رائع جدًا',g:'g',ex:['É bom demais!','جيد جدًا!']}]}]},
 {id:'s3', u:50, e:'💬', t:'لغة الواتساب', d:'في الرسائل يكتب البرازيليون الكلمات بحروف قليلة. تعلّمها لتفهم رسائلهم.', ls:[
  {t:'أشهر الاختصارات',it:[
   {p:'vc',r:'ڤوسيه',m:'أنت',f:'você',g:'g',ex:['Vc tá bem?','أنت بخير؟']},
   {p:'tb',r:'تامبيⁿ',m:'أيضًا',f:'também',g:'g',ex:['Eu tb!','وأنا أيضًا!']},
   {p:'blz',r:'بيليزا',m:'تمام',f:'beleza',g:'g',ex:['Amanhã? Blz!','غدًا؟ تمام!']},
   {p:'pq',r:'پوركيه',m:'لماذا / لأن',f:'por que / porque',g:'g',ex:['Pq vc não veio?','لماذا لم تأتِ؟']},
   {p:'kkkk',r:'كاكاكا',m:'ضحك (هههه)',g:'g',ex:['Muito bom kkkk','جميل جدًا هههه']}]},
  {t:'اختصارات أخرى',it:[
   {p:'obg',r:'أوبريجادو',m:'شكرًا',f:'obrigado / obrigada',g:'g',ex:['Obg pela ajuda!','شكرًا على المساعدة!']},
   {p:'td',r:'تودو',m:'كل شيء',f:'tudo',g:'g',ex:['Td bem?','كيف حالك؟']},
   {p:'hj',r:'أوژي',m:'اليوم',f:'hoje',g:'g',ex:['Hj não posso.','اليوم لا أستطيع.']},
   {p:'aq',r:'أكي',m:'هنا',f:'aqui',g:'g',ex:['Tô aq na frente.','أنا هنا في الأمام.']},
   {p:'q',r:'كيه',m:'ماذا / أنّ',f:'que',g:'g',ex:['O q vc quer?','ماذا تريد؟']}]}]},
 {id:'s4', u:60, e:'🗺️', t:'اللهجات', d:'البرازيل كبيرة جدًا، وكل منطقة لها كلمات ونطق. لا تحتاج أن تتكلم بها، لكن افهمها.', ls:[
  {t:'كلمات المناطق',it:[
   {p:'meu',r:'ميو',m:'يا صاحبي (ساو باولو)',g:'y',ex:['E aí, meu?','كيف الحال يا صاحبي؟']},
   {p:'oxente',r:'أوشيⁿتشي',m:'تعجّب: ما هذا! (الشمال الشرقي)',g:'y',ex:['Oxente, que isso?','ما هذا؟!']},
   {p:'bah',r:'با',m:'تعجّب: واو! (الجنوب)',g:'y',ex:['Bah, que legal!','واو، رائع!']},
   {p:'tu',r:'تو',m:'أنت (الجنوب والشمال الشرقي)',f:'você',g:'g',ex:['Tu vai amanhã?','هل تذهب غدًا؟']},
   {p:'massa',r:'ماسا',m:'رائع (الشمال الشرقي)',g:'y',ex:['Que massa!','رائع!']}]},
  {t:'أسماء مختلفة لنفس الشيء',it:[
   {p:'mandioca',r:'ماⁿدژيوكا',m:'الكسافا (ساو باولو)',g:'g',ex:['Eu gosto de mandioca frita.','أحب الكسافا المقلية.']},
   {p:'aipim',r:'آيپيⁿ',m:'الكسافا (ريو والجنوب)',g:'g',ex:['Aipim é bom.','الكسافا جيدة.']},
   {p:'macaxeira',r:'ماكاشيرا',m:'الكسافا (الشمال الشرقي)',g:'g',ex:['Macaxeira com café.','كسافا مع القهوة.']},
   {p:'biscoito',r:'بيسكويتو',m:'بسكويت (ريو)',g:'g',ex:['Quer um biscoito?','تريد بسكويتة؟']},
   {p:'bolacha',r:'بولاشا',m:'بسكويت (ساو باولو)',g:'g',ex:['Quer uma bolacha?','تريد بسكويتة؟']}]}]},
 {id:'s5', u:70, e:'🎭', t:'تعبيرات شعبية', d:'جمل معناها الحقيقي غير معناها الحرفي. تسمعها كثيرًا، وإذا فهمتها حرفيًا ستضحك أو تتلخبط!', ls:[
  {t:'تعبيرات 1',it:[
   {p:'pisar na bola',r:'پيزار نا بولا',m:'يُخطئ / يخذل أحدًا',l:'يدوس على الكرة',g:'g',ex:['Desculpa, pisei na bola.','آسف، أخطأت.']},
   {p:'dar um jeito',r:'دار أوⁿ ژيتو',m:'يتصرّف ويجد حلًّا',l:'يعطي طريقة',g:'g',ex:['Eu vou dar um jeito.','سأتصرّف.']},
   {p:'pagar mico',r:'پاجار ميكو',m:'يُحرج نفسه أمام الناس',l:'يدفع قردًا',g:'y',ex:['Paguei mico na festa.','أحرجت نفسي في الحفلة.']},
   {p:'cair a ficha',r:'كاير آ فيشا',m:'يفهم أخيرًا',l:'تسقط العملة',g:'g',ex:['Agora caiu a ficha!','الآن فهمت!']},
   {p:'custar os olhos da cara',r:'كوستار أوس أوليوس دا كارا',m:'غالٍ جدًا',l:'يكلّف عيون الوجه',g:'g',ex:['Esse carro custa os olhos da cara.','هذه السيارة غالية جدًا.']}]},
  {t:'تعبيرات 2',it:[
   {p:'quebrar o galho',r:'كيبرار أو جالْيو',m:'يساعد بحل مؤقت',l:'يكسر الغصن',g:'g',ex:['Isso quebra o galho.','هذا يحل المشكلة مؤقتًا.']},
   {p:'fazer uma vaquinha',r:'فازير أوما ڤاكينْيا',m:'يجمعون مالًا معًا',l:'يصنعون بقرة صغيرة',g:'g',ex:['Vamos fazer uma vaquinha?','هل نجمع المال معًا؟']},
   {p:'mão na massa',r:'ماوⁿ نا ماسا',m:'يبدأ العمل بنفسه',l:'اليد في العجين',g:'g',ex:['Bora pôr a mão na massa!','هيا نبدأ العمل!']},
   {p:'ficar de olho',r:'فيكار دژي أوليو',m:'ينتبه / يراقب',l:'يبقى بعين',g:'g',ex:['Fica de olho na mala.','انتبه للحقيبة.']},
   {p:'chutar o balde',r:'شوتار أو باودژي',m:'يترك كل شيء غاضبًا',l:'يركل الدلو',g:'y',ex:['Ele chutou o balde.','ترك كل شيء غاضبًا.']}]}]},
];
const SLG_G={g:'🟢 مع أي شخص',y:'🟡 مع الأصدقاء فقط'};
function slangKey(ui,li){ return SLANG[ui].id+'-'+li; }
function slangDone(ui,li){ const r=(curP().slang||{})[slangKey(ui,li)]; return !!(r&&r.pass); }
function slangOpen(ui,li){ try{ if(ownerBypass()) return true; }catch(e){} let md=-1; try{ md=maxDone(); }catch(e){} if(md<SLANG[ui].u) return false; return li===0||slangDone(ui,li-1); }
function slangQs(U,L){
  const it=L.it, all=SLANG.flatMap(u=>u.ls.flatMap(l=>l.it)), qs=[], R=a=>shuffle(a.slice()), ms=x=>R(all.filter(y=>y.m!==x.m)).slice(0,6);
  const opts=(right,pool,n)=>{ const o=[right]; for(const v of pool){ if(o.length>=n) break; if(!o.includes(v)) o.push(v); } return R(o); };
  it.forEach((x,k)=>{
    const a1=opts(x.m, (x.l?[x.l]:[]).concat(it.filter(y=>y!==x).map(y=>y.m), ms(x).map(y=>y.m)), 3);
    qs.push({key:'SL'+U.id+k+'m', noSrs:1, q:`ما معنى <b class="pt">${esc(x.p)}</b>؟`, say:x.p, a:a1, c:a1.indexOf(x.m)});
    const a2=opts(x.p, it.filter(y=>y!==x).map(y=>y.p), 3); qs.push({key:'SL'+U.id+k+'l', noSrs:1, q:'🎧 اسمع واختر', say:x.p, a:a2, c:a2.indexOf(x.p)});
    if(x.f){ const a3=opts(x.f, it.filter(y=>y.f&&y!==x).map(y=>y.f).concat(['muito','aqui','agora']), 3); qs.push({key:'SL'+U.id+k+'f', noSrs:1, q:`ما الكلمة الرسمية لـ <b class="pt">${esc(x.p)}</b>؟`, a:a3, c:a3.indexOf(x.f)}); }
    if(x.ex&&x.ex[0].toLowerCase().includes(x.p.toLowerCase().replace(/[?!]/g,''))){ const re=new RegExp(x.p.replace(/[?!]/g,'').replace(/[.*+^$()|[\]\\]/g,'\\$&'),'i'), s=x.ex[0].replace(re,'____'); if(s!==x.ex[0]){ const a4=opts(x.p.replace(/[?!]/g,''), it.filter(y=>y!==x).map(y=>y.p.replace(/[?!]/g,'')), 3); qs.push({key:'SL'+U.id+k+'c', noSrs:1, q:`أكمل الجملة: <b class="pt">${esc(s)}</b><div class="small">${esc(x.ex[1])}</div>`, a:a4, c:a4.indexOf(x.p.replace(/[?!]/g,''))}); } }
    const g=[SLG_G.g,SLG_G.y]; qs.push({key:'SL'+U.id+k+'g', noSrs:1, q:`مع من تقول <b class="pt">${esc(x.p)}</b>؟`, a:g, c:x.g==='g'?0:1, tf:0});
  });
  const pick=[], byK={}; R(qs).forEach(q=>{ const t=q.key.slice(-1); (byK[t]=byK[t]||[]).push(q); });
  ['m','l','f','c','g','m','c','l','f','m'].forEach(t=>{ const a=byK[t]; if(a&&a.length) pick.push(a.shift()); });
  const sp=R(it)[0]; pick.push({key:'SL'+U.id+'sp', noSrs:1, speak:1, q:'🎙️ اسمع ثم انطق بالبرتغالية', say:sp.ex[0], ans:sp.ex[0], hint:sp.ex[1]});
  return pick;
}
function slangPage(arg){
  needAudio(0);
  if(!arg){ const box=subPage('😎 العامية البرازيلية','tools'); let md=-1; try{ md=maxDone(); }catch(e){}
    box.innerHTML=`<div class="why">😎 كيف يتكلم البرازيليون فعلًا في الشارع والواتساب. عامية نظيفة فقط، وكل كلمة عليها علامة: ${SLG_G.g} أو ${SLG_G.y}.</div>`+
      SLANG.map((U,ui)=>`<div class="card" style="margin-top:8px"><b>${U.e} ${U.t}</b>${md<U.u&&!ownerBypass()?`<div class="small">🔒 يُفتح بعد الوحدة ${U.u+1}</div>`:`<div class="small">${U.d}</div>`+U.ls.map((L,li)=>{ const op=slangOpen(ui,li), dn=slangDone(ui,li); return `<button class="btn ${dn?'sec':''} wide" style="margin-top:6px" ${op?`data-sl="${ui}-${li}"`:'disabled'}>${dn?'✅ ':op?'':'🔒 '}${L.t}</button>`; }).join('')}</div>`).join('');
    box.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>location.hash='slang-'+b.dataset.sl); return; }
  const [ui,li]=arg.split('-').map(Number), U=SLANG[ui], L=U&&U.ls[li]; if(!L||!slangOpen(ui,li)) return go('slang');
  const box=subPage(U.e+' '+L.t,'slang'); let k=0;
  const card=()=>{ const x=L.it[k], iso=s=>typeof ncIso==='function'?ncIso(s):s;
    box.innerHTML=`<div class="small center">${k+1} من ${L.it.length}</div><div class="card center" style="margin-top:6px">
      <button class="say huge" data-say="${esc(x.p)}">🔊</button><div class="pt" style="font-size:1.6rem;font-weight:800;margin-top:4px" dir="ltr">${esc(x.p)}</div><div class="small">«${esc(x.r)}»</div>
      <div style="font-size:1.15rem;font-weight:700;margin:6px 0">${esc(x.m)}</div>${x.l?`<div class="small">حرفيًا: ${esc(x.l)}</div>`:''}${x.f?`<div class="small">${iso('الرسمي: <b class="pt">'+esc(x.f)+'</b>')}</div>`:''}
      <div class="small" style="margin-top:4px">${SLG_G[x.g]}</div></div>
      <div class="card" style="margin-top:8px"><button class="link" data-say="${esc(x.ex[0])}">🔊 <b class="pt">${esc(x.ex[0])}</b></button><div class="small">${esc(x.ex[1])}</div></div>
      <div class="row2" style="margin-top:10px">${k?'<button class="btn sec" id="slB">→ السابق</button>':''}<button class="btn" id="slN">${k<L.it.length-1?'التالي ←':'🎯 ابدأ التدريب'}</button></div>`;
    try{ speak(x.p); }catch(e){}
    const bb=$('#slB'); if(bb) bb.onclick=()=>{ k--; card(); }; $('#slN').onclick=()=>{ if(k<L.it.length-1){ k++; card(); } else practice(); }; };
  const practice=()=>{ const pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, slangQs(U,L), {xp:5, onDone:r=>{ const p=curP(); p.slang=p.slang||{}; const key=slangKey(ui,li), o=p.slang[key]||{}, pass=r.right/r.total>=.75; p.slang[key]={best:Math.max(o.best||0,r.right),pass:!!(o.pass||pass),t:Date.now()}; persist(); try{ sfxWin(); }catch(e){}
      const nx=li+1<U.ls.length?(ui+'-'+(li+1)):(SLANG[ui+1]&&slangOpen(ui+1,0)?(ui+1)+'-0':'');
      box.innerHTML=`<div class="center result"><div class="bigemo">${pass?'😎':'💪'}</div><h1>${r.right}/${r.total}</h1><p>${pass?'أحسنت! صرت تفهم البرازيليين أكثر.':'راجع البطاقات مرة أخرى ثم أعد التدريب.'}</p>
        ${pass&&nx?'<button class="btn wide" id="slX">الدرس التالي ←</button>':'<button class="btn wide" id="slA">🔁 أعد الدرس</button>'}<button class="btn sec wide" id="slL" style="margin-top:8px">😎 كل دروس العامية</button></div>`;
      const x=$('#slX'); if(x) x.onclick=()=>location.hash='slang-'+nx; const a=$('#slA'); if(a) a.onclick=()=>slangPage(arg); $('#slL').onclick=()=>go('slang'); }}); };
  card();
}
function slangHomeCard(){ try{ const p=curP(); if((p.slSnooze||0)>Date.now()) return ''; for(let ui=0;ui<SLANG.length;ui++) for(let li=0;li<SLANG[ui].ls.length;li++) if(slangOpen(ui,li)&&!slangDone(ui,li)){ const U=SLANG[ui];
  return `<div class="card ncnew" id="slHome"><b>😎 عامية برازيلية: ${U.e} ${U.t}</b><div class="small">${esc(U.ls[li].t)} — كلمات تسمعها في الشارع كل يوم.</div><div class="row2" style="margin-top:6px"><button class="btn" onclick="location.hash='slang-${ui}-${li}'">ابدأ</button><button class="btn sec" id="slSn">لاحقًا</button></div></div>`; } return ''; }catch(e){ return ''; } }
