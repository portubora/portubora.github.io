/* x-study.js — القراءة والاختبارات والقواعد والأفعال وركن العرب وCelpe (جزء من extras.js سابقًا) */
/* ================= نصوص القراءة ================= */
const READS=[
 {lv:0,t:"A minha família",ar:"عائلتي",p:["Eu me chamo Ahmed e moro em São Paulo.","Eu sou casado e tenho três filhos.","A minha esposa se chama Fátima. Ela é professora.","Os meus filhos estudam numa escola perto de casa.","No fim de semana, a gente vai ao parque.","Eu gosto muito de morar no Brasil, mas sinto saudade do Egito."],tr:["اسمي أحمد وأسكن في ساو باولو.","أنا متزوج ولدي ثلاثة أبناء.","زوجتي اسمها فاطمة. هي معلمة.","أولادي يدرسون في مدرسة قريبة من البيت.","في عطلة نهاية الأسبوع، نذهب إلى الحديقة.","أنا أحب العيش في البرازيل كثيرًا، لكني أشتاق إلى مصر."],
  q:[{q:"كم ولدًا عند أحمد؟",a:["2","3","4"],c:1},{q:"ما عمل فاطمة؟",a:["طبيبة","معلمة","ربة بيت"],c:1},{q:"أين يذهبون في عطلة نهاية الأسبوع؟",a:["البحر","الحديقة","المول"],c:1}]},
 {lv:0,t:"No mercado",ar:"في المتجر الكبير",p:["Hoje é sábado. Eu vou ao mercado com a minha filha.","Nós compramos arroz, feijão, frango e frutas.","A minha filha quer chocolate, mas eu digo não.","No caixa, eu pago com cartão.","O total é cento e vinte reais.","Depois, nós voltamos para casa de ônibus."],tr:["اليوم السبت. أنا ذاهب إلى المتجر الكبير مع ابنتي.","اشترينا أرزًا، وفاصوليا، ودجاجًا، وفاكهة.","ابنتي تريد شوكولاتة، لكني أقول لا.","أدفع بالبطاقة عند أمين الصندوق.","الحساب 120 ريالًا.","ثم نعود إلى البيت بالحافلة."],
  q:[{q:"ماذا اليوم؟",a:["الجمعة","السبت","الأحد"],c:1},{q:"كم الحساب؟",a:["20","100","120"],c:2},{q:"كيف رجعوا؟",a:["بالسيارة","بالحافلة","مشي"],c:1}]},
 {lv:0,t:"Um dia de chuva",ar:"يوم مطر",p:["Ontem choveu muito em São Paulo.","Eu acordei cedo e vi a rua cheia de água.","O ônibus atrasou quarenta minutos.","Eu cheguei atrasado no trabalho, e o meu chefe não gostou.","À noite, a chuva parou e o céu ficou bonito."],tr:["أمس أمطرت بشدة في ساو باولو.","استيقظت مبكرًا ورأيت الشارع مليئًا بالماء.","تأخرت الحافلة 40 دقيقة.","وصلت إلى العمل متأخرًا، ولم يكن مديري سعيدًا.","في الليل، توقف المطر وأصبحت السماء جميلة."],
  q:[{q:"كم تأخرت الحافلة؟",a:["14 دقيقة","40 دقيقة","4 ساعات"],c:1},{q:"المدير كان:",a:["سعيدًا","غير سعيد"],c:1}]},
 {lv:1,t:"A mudança",ar:"الانتقال إلى بيت جديد",p:["No mês passado, a nossa família mudou de casa.","A casa antiga era pequena e ficava longe da escola das crianças.","A casa nova tem três quartos, uma cozinha grande e um quintal.","Enquanto eu carregava as caixas, as crianças brincavam no quintal.","Os vizinhos foram muito simpáticos e trouxeram um bolo.","Agora a gente demora só dez minutos para chegar à escola."],tr:["الشهر الماضي، انتقلت عائلتنا إلى بيت جديد.","البيت القديم كان صغيرًا وبعيدًا عن مدرسة الأطفال.","البيت الجديد فيه 3 غرف، ومطبخ كبير، وفناء.","وأنا أحمل الصناديق، كان الأطفال يلعبون في الفناء.","الجيران كانوا لطفاء جدًا وأحضروا كعكة.","الآن نستغرق 10 دقائق فقط لنصل إلى المدرسة."],
  q:[{q:"لماذا انتقلوا؟",a:["البيت القديم كان صغيرًا وبعيدًا عن المدرسة","الإيجار غالٍ","الجيران سيئون"],c:0},{q:"ماذا أحضر الجيران؟",a:["خبزًا","كعكة","وردًا"],c:1},{q:"كم أصبحت المدرسة تبعد؟",a:["5 دقائق","10 دقائق","ساعة"],c:1}]},
 {lv:1,t:"O primeiro emprego",ar:"أول وظيفة",p:["Quando cheguei ao Brasil, eu não falava português.","Por isso, foi difícil encontrar um emprego.","Eu estudava todas as noites e conversava com os vizinhos.","Depois de seis meses, consegui uma vaga numa loja.","No começo, eu ficava nervoso com os clientes.","Hoje eu acho que foi a melhor escola da minha vida."],tr:["عندما وصلت إلى البرازيل، لم أكن أتكلم البرتغالية.","لذلك، كان صعبًا أن أجد عملًا.","كنت أدرس كل ليلة وأدردش مع الجيران.","بعد 6 أشهر، وجدت وظيفة في محل.","في البداية، كنت أتوتر مع الزبائن.","اليوم أرى أنها كانت أفضل مدرسة في حياتي."],
  q:[{q:"بعد كم وجد عملًا؟",a:["شهر","6 أشهر","سنة"],c:1},{q:"كيف كان يتعلم؟",a:["يدرس في الليل ويدردش مع الجيران","في الجامعة","من الأفلام فقط"],c:0}]},
 {lv:2,t:"Aviso do condomínio",ar:"إعلان العمارة",p:["Prezados moradores,","Informamos que, na próxima terça-feira, a água será desligada das 8h às 14h para manutenção da caixa-d'água.","Pedimos que todos armazenem água com antecedência.","Lembramos também que é proibido deixar lixo nos corredores.","Em caso de dúvidas, procurem a administração.","Atenciosamente, a Síndica."],tr:["السكان الأعزاء،","نبلغكم أن يوم الثلاثاء القادم سينقطع الماء من 8 حتى 2 ظهرًا لصيانة خزان الماء.","نطلب من الجميع تخزين الماء مبكرًا.","ونذكّركم أيضًا أنه ممنوع ترك القمامة في الممرات.","إذا كان لديكم أي سؤال، راجعوا الإدارة.","مع التحية، مديرة العمارة."],
  q:[{q:"متى سينقطع الماء؟",a:["الاثنين","الثلاثاء","الأربعاء"],c:1},{q:"لماذا؟",a:["صيانة الخزان","لم يدفعوا","عطل في الشارع"],c:0},{q:"ما الممنوع؟",a:["الحيوانات","ترك القمامة في الممرات","الضوضاء"],c:1}]},
 {lv:2,t:"Seus direitos como consumidor",ar:"حقوقك كمستهلك",p:["Se você comprar um produto pela internet, tem sete dias para desistir da compra.","Esse é o chamado direito de arrependimento.","Se o produto apresentar defeito, a loja deve consertar em até trinta dias.","Caso contrário, você pode pedir a troca, o dinheiro de volta ou um desconto.","Guarde sempre a nota fiscal, porque ela é a sua garantia."],tr:["إذا اشتريت منتجًا من الإنترنت، فلديك 7 أيام للتراجع عن الشراء.","هذا اسمه حق التراجع.","إذا كان في المنتج عيب، يجب على المحل أن يصلحه خلال 30 يومًا.","إذا لم يصلحه، تستطيع أن تطلب استبداله، أو استرجاع مالك، أو خصمًا.","احتفظ دائمًا بالفاتورة، لأنها ضمانك."],
  q:[{q:"كم يومًا مدة حق التراجع؟",a:["3","7","30"],c:1},{q:"المحل يصلح العيب خلال:",a:["7 أيام","30 يوم","سنة"],c:1}]},
 {lv:3,t:"O jeitinho brasileiro",ar:"«الحيلة» البرازيلية",p:["Muitos estrangeiros ouvem falar do famoso 'jeitinho brasileiro'.","A expressão descreve a capacidade de encontrar soluções criativas para problemas do dia a dia.","Por um lado, ela mostra a flexibilidade e a simpatia do povo.","Por outro, às vezes é usada para contornar regras, o que gera críticas.","Embora seja um tema polêmico, entender o jeitinho ajuda a compreender a cultura do país."],tr:["أجانب كثيرون يسمعون عن «الجيتينيو البرازيلي» المشهور.","التعبير يصف القدرة على إيجاد حلول مبتكرة لمشاكل كل يوم.","من ناحية، يُظهر مرونة الناس ولطفهم.","ومن ناحية أخرى، يُستخدم أحيانًا للالتفاف على القوانين، وهذا يسبب انتقادات.","رغم أنه موضوع مثير للجدل، فإن فهم الجيتينيو يساعدك على فهم ثقافة البلد."],
  q:[{q:"ماذا يصف الـ jeitinho؟",a:["حلول مبتكرة للمشاكل","أكلة","رقصة"],c:0},{q:"«Embora» في النص معناها:",a:["رغم أن","لأن","عندما"],c:0}]},
 {lv:3,t:"Trabalho remoto no Brasil",ar:"العمل عن بعد في البرازيل",p:["Depois da pandemia, o trabalho remoto se tornou comum em várias empresas brasileiras.","Segundo pesquisas, a maioria dos profissionais prefere o modelo híbrido.","Entre as vantagens, estão a economia de tempo no trânsito e mais qualidade de vida.","No entanto, alguns gestores temem a perda de produtividade e de integração da equipe.","A tendência é que as empresas busquem um equilíbrio entre as duas formas."],tr:["بعد الوباء، أصبح العمل عن بعد منتشرًا في شركات برازيلية كثيرة.","حسب الأبحاث، أغلب الموظفين يفضّلون النظام المختلط.","من المميزات: توفير وقت الزحام وجودة حياة أفضل.","ومع ذلك، يخاف بعض المديرين من قلة الإنتاجية وضعف ترابط الفريق.","والاتجاه أن تبحث الشركات عن توازن بين الشكلين."],
  q:[{q:"ماذا يفضّل أغلب الموظفين؟",a:["العمل من البيت فقط","النظام المختلط","المكتب فقط"],c:1},{q:"«No entanto» معناها:",a:["ومع ذلك","لذلك","مثلًا"],c:0}]}
];
function readPage(i){
  const box=subPage('📖 نصوص القراءة');
  if(i==null){
    box.innerHTML=`<div class="why">📖 <b>لماذا القراءة؟</b> القراءة توسّع مفرداتك وتعلّمك كيف تُرتَّب الجمل في الواقع. اقرأ النص وحدك أولًا، واضغط على أي كلمة زرقاء لتسمعها، ثم افتح الترجمة إذا احتجت، وفي النهاية أجب عن الأسئلة.</div>`+
    LVR.map(([a,b,n,c],li)=>{ const rs=READS.map((r,k)=>[r,k]).filter(([r])=>r.lv===li); return rs.length?`<div class="small" style="margin:10px 0 4px"><b>${n} ${c}</b></div>`+rs.map(([r,k])=>`<button class="card rowcard" data-rd="${k}"><span class="rc-i">📄</span><span class="rc-t"><b class="pt">${esc(r.t)}</b><small>${esc(r.ar)}</small></span><span class="arr">‹</span></button>`).join(''):''; }).join('');
    box.querySelectorAll('[data-rd]').forEach(b=>b.onclick=()=>readPage(+b.dataset.rd)); return;
  }
  const r=READS[i]; let tr=false;
  const draw=()=>{ box.innerHTML=`<div class="stitle pt">${esc(r.t)}</div><div class="small">${esc(r.ar)} · ${LVR[r.lv][2]}</div>
    <div class="row2" style="margin:8px 0"><button class="btn" id="rAll">▶️ اسمع النص</button><button class="btn sec" id="rTr">${tr?'🙈 أخفِ الترجمة':'👁️ الترجمة'}</button></div>
    <div class="readtxt">${r.p.map((s,k)=>`<p id="rp${k}"><span class="pt">${esc(s)}</span>${tr?`<br><small>${esc(r.tr[k])}</small>`:''}</p>`).join('')}</div>
    <div class="qbar"><div class="row2"><button class="btn sec" id="rBk" style="flex:0 0 32%">→ النصوص</button><button class="btn" id="rQ">الأسئلة ←</button></div></div>`;
    linkify(box.querySelector('.readtxt'));
    $('#rTr').onclick=()=>{ tr=!tr; draw(); }; $('#rBk').onclick=()=>readPage();
    $('#rAll').onclick=()=>playLines(r.p, k=>{ box.querySelectorAll('.readtxt p').forEach(x=>x.classList.remove('now')); const e=$('#rp'+k); if(e){ e.classList.add('now'); e.scrollIntoView({block:'nearest',behavior:'smooth'}); } }, ()=>box.querySelectorAll('.readtxt p').forEach(x=>x.classList.remove('now')));
    $('#rQ').onclick=()=>{ clearTimeout(PLAYT); box.innerHTML=`<div class="stitle">❓ أسئلة على النص</div><button class="link" id="rBack">→ ارجع للنص</button><div id="pl"></div>`; $('#rBack').onclick=draw;
      player($('#pl'), r.q.map(q=>({...q,noSrs:1})), {xp:10, onDone:res=>{ sfxWin(); const p=curP(); p.reads=p.reads||{}; p.reads[i]=Math.max(p.reads[i]||0,res.right); persist(); $('#pl').innerHTML=`<div class="done-box">✅ ${res.right} من ${res.total}</div><div class="qbar"><button class="btn wide" id="rDone">النصوص ←</button></div>`; $('#rDone').onclick=()=>readPage(); }}); };
  };
  draw();
}

/* ================= الاختبارات ================= */
function examQs(a,b,n){
  const cur=[], old=[]; for(let i=a;i<=b;i++) cur.push(...poolOf(i)); for(let i=0;i<a;i++) old.push(...poolOf(i));
  const nc=old.length?Math.round(n*0.75):n;
  return shuffle([...mixQs(cur,nc), ...(old.length?mixQs(old,n-nc):[])]).slice(0,n).map(q=>({...q,noSrs:1}));
}
function examKey(kind,i){ return kind+i; }
function examPassed(kind,i,p){ p=p||curP(); return !!(p.exams&&p.exams[examKey(kind,i)]&&p.exams[examKey(kind,i)].pass); }
function examsPage(){
  const box=subPage('📝 الاختبارات'), p=curP(); p.exams=p.exams||{};
  const row=(kind,i,label,a,b,n,pass)=>{ const r=p.exams[examKey(kind,i)], dn=Object.keys(p.done).map(Number).filter(x=>x>=a&&x<=b).length, all=b-a+1, ready=dn===all;
    return `<div class="card rowcard ex"><span class="rc-i">${r&&r.pass?'✅':ready?'📝':'🔒'}</span><span class="rc-t"><b>${label}</b><small>${n} سؤال · النجاح ${pass}% ${r?'· أفضل نتيجة '+r.best+'%':''} ${ready?'':`· أنهِ الدروس أولًا (${dn}/${all})`}</small></span><button class="pchip ${ready?'on':''}" data-ex="${kind},${i}">${ready?'ابدأ':'جرّب'}</button></div>`; };
  box.innerHTML=`<div class="why">📝 <b>لماذا الاختبارات؟</b> بعد كل وحدة يوجد اختبار يتأكد أنك فهمتها (تحتاج 70%). وفي آخر كل مستوى «اختبار المستوى» (تحتاج 75%)، وعندما تنجح فيه تستطيع أن تستخرج شهادة المستوى من «حسابي». في الاختبار أسئلة اختيار، وسماع، وكتابة. يمكنك إعادته أي عدد من المرات.</div>`+
  LVR.map(([a,b,n,c],li)=>`<div class="small" style="margin:12px 0 4px"><b>${n} ${c}</b></div>`+UNITS.map((u,ui)=>[u,ui]).filter(([u])=>u[0]>=a&&u[1]<=b&&u[1]>u[0]).map(([u,ui])=>row('u',ui,esc(u[2]),u[0],u[1],20,70)).join('')+row('l',li,`🎓 اختبار ${n} الشامل`,a,b,40,75)).join('');
  box.querySelectorAll('[data-ex]').forEach(bt=>bt.onclick=()=>{ const [k,i]=bt.dataset.ex.split(','); runExam(k,+i); });
}
function runExam(kind,i){
  const isL=kind==='l', [a,b,lbl]=isL?[LVR[i][0],LVR[i][1],'اختبار '+LVR[i][2]]:[UNITS[i][0],UNITS[i][1],UNITS[i][2]], n=isL?80:50, pass=isL?75:70;
  needAudio(a);
  const box=subPage('📝 '+esc(lbl),'exams');
  box.innerHTML=`<div class="center"><div class="bigemo">📝</div><h2>${esc(lbl)}</h2><p>${n} سؤال من الدروس ${a}–${b}. تحتاج <b>${pass}%</b> لكي تنجح. لا توجد قلوب، أجب براحتك.</p><button class="btn wide" id="exGo">ابدأ الاختبار</button></div>`;
  $('#exGo').onclick=()=>{ const pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, examQs(a,b,n), {xp:5, onDone:r=>{ const sc=Math.round(r.right/r.total*100), ok=sc>=pass, p=curP(); p.exams=p.exams||{}; const k=examKey(kind,i), o=p.exams[k]||{best:0}; p.exams[k]={best:Math.max(o.best,sc), pass:o.pass||ok}; if(ok) addXp(p,isL?200:50); persist(); ok?sfxWin():sfxBad();
      box.innerHTML=`<div class="center result">${ok?'<div class="confetti">'+'<i></i>'.repeat(24)+'</div>':''}<div class="bigemo">${ok?'🏆':'📚'}</div><h1>${sc}%</h1><h2>${ok?'نجحت! 🎉':'تحتاج أن تراجع قليلًا'}</h2><p>${ok?(isL?'تستطيع الآن أن تستخرج شهادة المستوى من «حسابي».':'أحسنت، هذه الوحدة ثابتة عندك.'):`النجاح من ${pass}%. راجع أخطاءك من تبويب المراجعة وحاول مرة أخرى.`}</p>${ok&&isL?'<button class="btn wide" id="exCert">🎓 اذهب إلى الشهادة</button>':''}<button class="btn ${ok&&isL?'sec ':''}wide" id="exAgain" style="margin-top:8px">${ok?'الاختبارات':'حاول مرة أخرى'}</button>${duelBtn(a,b,isL?'على هذا المستوى':'على هذه الوحدة')}</div>`;
      const c=$('#exCert'); if(c) c.onclick=()=>go('me'); $('#exAgain').onclick=()=>ok?go('exams'):runExam(kind,i); }}); };
}

/* ================= مرجع القواعد ================= */
const GRAM=[
 ["أدوات التعريف والتنكير · artigos","o / a / os / as = الـ · um / uma / uns / umas = واحد / بعض","o livro · a casa · os livros · as casas · um carro · uma mesa",4],
 ["المذكر والمؤنث · gênero","أغلب الكلمات التي تنتهي بـ -o مذكرة، و-a مؤنثة. هناك استثناءات: o dia، o problema، o mapa، a mão، a foto.","o menino / a menina · o professor / a professora",9],
 ["الجمع · plural","أضف -s. وما ينتهي بـ -ão غالبًا -ões. وما ينتهي بـ -l يصبح -is. وما ينتهي بـ -r أو -z أضف -es.","casa → casas · pão → pães · avião → aviões · animal → animais · flor → flores",28],
 ["ser و estar · ser e estar","ser = صفة ثابتة أو هوية (أصل، مهنة، شكل). estar = حالة مؤقتة أو مكان مؤقت.","Ele é médico. · Ele está cansado. · Eu sou do Egito. · Eu estou em casa.",14],
 ["المضارع · presente do indicativo","-ar: o, a, amos, am · -er: o, e, emos, em · -ir: o, e, imos, em","eu falo · ele come · nós partimos · eles falam",20],
 ["الماضي التام · pretérito perfeito","لحدث انتهى: -ar: ei, ou, amos, aram · -er: i, eu, emos, eram · -ir: i, iu, imos, iram","Eu falei · Ele comeu · Nós partimos",29],
 ["الماضي المستمر · pretérito imperfeito","لعادة في الماضي أو وصف: -ar: ava, ava, ávamos, avam · -er/-ir: ia, ia, íamos, iam","Eu morava no Cairo. · Ele comia muito.",41],
 ["المستقبل · futuro do presente","في الكلام: ir + المصدر (vou falar). في الرسمي: falarei, falará…","Vou viajar amanhã. · Viajarei amanhã.",31],
 ["المستمر (أفعل الآن) · gerúndio · estar + ‑ndo","estar + ndo: falando، comendo، partindo","Estou estudando. · Ela está dormindo.",122],
 ["حروف الجر والدمج · preposições e contrações","em + o = no · em + a = na · de + o = do · de + a = da · para + o = pro","Moro no Brasil. · Sou da Síria. · Vou pro trabalho.",5],
 ["الضمائر · pronomes pessoais","eu، você، ele/ela، nós (a gente)، vocês، eles/elas. «a gente» = نحن، والفعل معها مثل ele.","A gente vai ao cinema. = Nós vamos ao cinema.",4],
 ["المقارنة · comparativos","mais … (do) que = أكثر من · menos … (do) que = أقل من · tão … quanto = مثل. الشواذ: melhor، pior، maior، menor.","Ele é mais alto que eu. · Isso é melhor.",42],
 ["الأمر · imperativo","للتعامل مع حضرتك/أنت: نفس شكل الـ subjuntivo: fale، coma، venha. وللنهي: não + نفس الشكل.","Fale devagar! · Não faça isso!",64],
 ["الـ subjuntivo · presente do subjuntivo","بعد التمني والشك والطلب والمشاعر: espero que، talvez، quero que، é importante que.","Espero que você venha. · Talvez chova.",68],
 ["أداة الشرط «لو» · orações condicionais","إذا كان ممكنًا: Se + subjuntivo مستقبلي (Se eu puder, vou). وإذا كان مستحيلًا/افتراضيًا: Se + subjuntivo ماضٍ + شرطي (Se eu pudesse, iria).","Se chover, fico em casa. · Se eu fosse rico, viajaria.",55],
 ["أدوات السؤال · pronomes interrogativos","quem من · o que ماذا · onde أين · quando متى · por que لماذا · como كيف · quanto كم · qual أي","Onde fica o banco? · Por que você está triste?",40],
 ["الشرطي · futuro do pretérito","لما «كان سيحدث» أو للطلب المهذب. خذ المصدر وأضف: ‑ia، ‑ia، ‑íamos، ‑iam. الشواذ: faria، diria، traria. ويكثر في أسئلة الامتحان: gostaria، seria، acrescentaria.","Eu gostaria de um café. · Isso seria ótimo. · Você trocaria de profissão?",71],
 ["اسم المفعول · particípio","‑ar ← ‑ado، ‑er/‑ir ← ‑ido. الشواذ: feito، dito، escrito، visto، aberto، posto. ويتغير مع المؤنث والجمع: aberta، abertos.","A loja está aberta. · Tenho feito muito. · O carro foi vendido.",159],
 ["المبني للمجهول · voz passiva","ser + particípio (+ por الفاعل). وفي الإعلانات: verbo + se (Vende‑se).","A casa foi vendida. · O jogo foi cancelado. · Aluga‑se.",159],
 ["المصدر الشخصي · infinitivo pessoal","مصدر له فاعل: ‑ (eu)، ‑es (tu)، ‑ (ele)، ‑mos (nós)، ‑em (eles). يأتي بعد para، antes de، depois de، sem.","Antes de eles chegarem… · É para nós fazermos.",157],
 ["ضمائر المفعول · pronomes oblíquos","me، te، o/a، nos، os/as، lhe/lhes. في الكلام البرازيلي تأتي غالبًا قبل الفعل.","Eu te amo. · Eu o conheço. · Ela me ajudou.",44]
];
function grammarPage(open){
  const box=subPage('📐 مرجع القواعد');
  box.innerHTML=`<div class="why">📐 أهم القواعد بشرح كامل: الفكرة، والجدول، وأمثلة بالنطق والمعنى، والأخطاء الشائعة. اضغط على أي قاعدة لتفتحها، واضغط على أي مثال برتغالي لتسمعه.</div>`+
  GRAM.map(([t,ex,eg,ls],k)=>`<details class="card gr" id="gr${k}"${k===open?' open':''}><summary><b>${esc(t)}</b></summary>${window.GRAM_FULL&&GRAM_FULL[k]?`<div class="gfull">${GRAM_FULL[k]}</div>`:`<p>${esc(ex)}</p><div class="tip pt" dir="ltr" style="text-align:left">${esc(eg).split(' · ').join('<br>')}</div>`}<a class="link" href="#lesson-${ls}">📖 الدرس الذي فيه القاعدة: الوحدة ${ls}</a></details>`).join('');
  box.querySelectorAll('.tip').forEach(e=>linkify(e));
  box.querySelectorAll('.gex b.pt,.gt td.pt').forEach(e=>{ e.classList.add('s'); e.dataset.say=e.textContent.replace(/\(.*?\)/g,'').trim(); });
  if(open!=null){ const d=document.getElementById('gr'+open); if(d) setTimeout(()=>d.scrollIntoView({block:'start'}),50); }
}

/* ================= تصريف الأفعال ================= */
const VERBS=[["ser","يكون (صفة ثابتة)"],["estar","يكون (حالة/مكان)"],["ter","عنده / يملك"],["ir","يذهب"],["fazer","يفعل / يعمل"],["poder","يستطيع"],["querer","يريد / أريد"],["saber","يعرف (معلومة)"],["dizer","يقول"],["ver","يرى"],["vir","يأتي"],["dar","يعطي"],["trazer","يُحضر"],["pôr","يحط"],["sair","يخرج"],["ler","يقرأ"],["pedir","يطلب"],["ouvir","يسمع"],["dormir","ينام"],["sentir","يحس"],["preferir","يفضّل"],["seguir","يتبع / يواصل"],["conseguir","يستطيع / ينجح في"],["vestir","يلبس"],["servir","يخدم / يقدّم"],["perder","يخسر / يُضيّع"],["cair","يقع"],["subir","يصعد"],["fugir","يهرب"],["construir","يبني"],["conhecer","يعرف (شخص/مكان)"],["parecer","يبدو / يشبه"],["esquecer","ينسى"],["oferecer","يعرض / يقدّم"],["acontecer","يحدث"],["chegar","يصل"],["pagar","يدفع"],["ficar","يبقى / يمكث"],["começar","يبدأ"],["almoçar","يتغدّى"],["buscar","يُحضر / يبحث"],["tocar","يلمس / يعزف"],["falar","يتكلم"],["comer","يأكل"],["beber","يشرب"],["morar","يسكن"],["trabalhar","يعمل"],["estudar","يدرس"],["comprar","يشتري"],["vender","يبيع"],["abrir","يفتح"],["fechar","يُغلق"],["escrever","يكتب"],["entender","يفهم"],["aprender","يتعلم"],["ensinar","يعلّم"],["andar","يمشي"],["correr","يجري"],["chamar","ينادي"],["perguntar","يسأل"],["responder","يرد"],["esperar","ينتظر / يتمنى"],["precisar","يحتاج"],["gostar","يحب"],["achar","يجد / يعتقد"],["pensar","يفكر"],["usar","يستخدم"],["levar","يأخذ معه"],["deixar","يترك"],["passar","يمرّ"],["voltar","يرجع"],["tomar","يأخذ / يشرب"],["olhar","ينظر"],["ajudar","يساعد"],["mudar","يغيّر / ينتقل"],["viver","يعيش"],["decidir","يقرر"],["partir","يمشي / يسافر"],["assistir","يشاهد"],["dividir","يقسم"],["receber","يستلم"],["encontrar","يجد / يقابل"],["ganhar","يكسب"],["gastar","يصرف"],["lavar","يغسل"],["cozinhar","يطبخ"],["limpar","ينظّف"],["dirigir","يقود"],["ligar","يتصل / يشغّل"],["jogar","يلعب"],["nadar","يسبح"],["viajar","يسافر"],["mandar","يرسل"],["acordar","يستيقظ"],["chorar","يبكي"],["sorrir","يبتسم"],["rir","يضحك"],["descansar","يرتاح"],["explicar","يشرح"],["mostrar","يُري"],["entrar","يدخل"],["casar","يتزوج"],["nascer","يولد"],["morrer","يموت"]];
const VIRR={
 ser:{pres:"sou,é,somos,são",perf:"fui,foi,fomos,foram",imp:"era,era,éramos,eram",subj:"seja,seja,sejamos,sejam",ger:"sendo"},
 estar:{pres:"estou,está,estamos,estão",perf:"estive,esteve,estivemos,estiveram",subj:"esteja,esteja,estejamos,estejam"},
 ter:{pres:"tenho,tem,temos,têm",perf:"tive,teve,tivemos,tiveram",imp:"tinha,tinha,tínhamos,tinham",subj:"tenha,tenha,tenhamos,tenham"},
 ir:{pres:"vou,vai,vamos,vão",perf:"fui,foi,fomos,foram",subj:"vá,vá,vamos,vão"},
 fazer:{pres:"faço,faz,fazemos,fazem",perf:"fiz,fez,fizemos,fizeram",fut:"farei,fará,faremos,farão",cond:"faria,faria,faríamos,fariam",part:"feito"},
 poder:{pres:"posso,pode,podemos,podem",perf:"pude,pôde,pudemos,puderam"},
 querer:{pres:"quero,quer,queremos,querem",perf:"quis,quis,quisemos,quiseram",subj:"queira,queira,queiramos,queiram"},
 saber:{pres:"sei,sabe,sabemos,sabem",perf:"soube,soube,soubemos,souberam",subj:"saiba,saiba,saibamos,saibam"},
 dizer:{pres:"digo,diz,dizemos,dizem",perf:"disse,disse,dissemos,disseram",fut:"direi,dirá,diremos,dirão",cond:"diria,diria,diríamos,diriam",part:"dito"},
 ver:{pres:"vejo,vê,vemos,veem",perf:"vi,viu,vimos,viram",part:"visto"},
 vir:{pres:"venho,vem,vimos,vêm",perf:"vim,veio,viemos,vieram",imp:"vinha,vinha,vínhamos,vinham",part:"vindo",ger:"vindo"},
 dar:{pres:"dou,dá,damos,dão",perf:"dei,deu,demos,deram",subj:"dê,dê,demos,deem"},
 trazer:{pres:"trago,traz,trazemos,trazem",perf:"trouxe,trouxe,trouxemos,trouxeram",fut:"trarei,trará,traremos,trarão",cond:"traria,traria,traríamos,trariam"},
 "pôr":{pres:"ponho,põe,pomos,põem",perf:"pus,pôs,pusemos,puseram",imp:"punha,punha,púnhamos,punham",fut:"porei,porá,poremos,porão",cond:"poria,poria,poríamos,poriam",subj:"ponha,ponha,ponhamos,ponham",part:"posto",ger:"pondo"},
 ler:{pres:"leio,lê,lemos,leem",subj:"leia,leia,leiamos,leiam"},
 pedir:{pres:"peço,pede,pedimos,pedem"}, seguir:{pres:"sigo,segue,seguimos,seguem"}, conseguir:{pres:"consigo,consegue,conseguimos,conseguem"}, ouvir:{pres:"ouço,ouve,ouvimos,ouvem"}, perder:{pres:"perco,perde,perdemos,perdem"},
 dormir:{pres:"durmo,dorme,dormimos,dormem"}, subir:{pres:"subo,sobe,subimos,sobem"}, fugir:{pres:"fujo,foge,fugimos,fogem"},
 construir:{pres:"construo,constrói,construímos,constroem"}, rir:{pres:"rio,ri,rimos,riem",perf:"ri,riu,rimos,riram",imp:"ria,ria,ríamos,riam",subj:"ria,ria,riamos,riam",part:"rido"},
 sorrir:{pres:"sorrio,sorri,sorrimos,sorriem",perf:"sorri,sorriu,sorrimos,sorriram",imp:"sorria,sorria,sorríamos,sorriam",subj:"sorria,sorria,sorriamos,sorriam",part:"sorrido"},
 abrir:{part:"aberto"}, escrever:{part:"escrito"}, ganhar:{part:"ganho"}, gastar:{part:"gasto"}, pagar:{part:"pago"}, morrer:{part:"morto"}
};
const EI_I={sentir:1,preferir:1,seguir:1,conseguir:1,vestir:1,servir:1};
function conj(inf){
  const ov=VIRR[inf]||{}, end=inf.slice(-2), st=inf.slice(0,-2), T={};
  const sp=s=>s.split(',');
  // present
  let pres;
  if(end==='ar') pres=[st+'o',st+'a',st+'amos',st+'am'];
  else if(end==='er') pres=[st+'o',st+'e',st+'emos',st+'em'];
  else if(/air$/.test(inf)) pres=[st+'io',st+'i',st+'ímos',st+'em'];
  else if(/[^gq]uir$/.test(inf)) pres=[st+'o',st+'i',st+'ímos',st+'em'];
  else pres=[st+'o',st+'e',st+'imos',st+'em'];
  if(EI_I[inf]){ const s0=st.replace(/e([^aeiou]*)$/,'i$1'); pres[0]=s0+'o'; }
  if(/guir$/.test(inf)) pres[0]=pres[0].replace(/guo$/,'go');
  if(/cer$/.test(inf)) pres[0]=st.slice(0,-1)+'ço';
  if(/g[ei]r$/.test(inf)) pres[0]=st.slice(0,-1)+'jo';
  T.pres=ov.pres?sp(ov.pres):pres;
  // perfect
  let perf;
  if(end==='ar'){ let e=st+'ei'; if(/car$/.test(inf)) e=st.slice(0,-1)+'quei'; if(/gar$/.test(inf)) e=st+'uei'; if(/çar$/.test(inf)) e=st.slice(0,-1)+'cei'; perf=[e,st+'ou',st+'amos',st+'aram']; }
  else if(end==='er') perf=[st+'i',st+'eu',st+'emos',st+'eram'];
  else if(/(a|[^gq]u)ir$/.test(inf)) perf=[st+'í',st+'iu',st+'ímos',st+'íram'];
  else perf=[st+'i',st+'iu',st+'imos',st+'iram'];
  T.perf=ov.perf?sp(ov.perf):perf;
  // imperfect
  let imp;
  if(end==='ar') imp=[st+'ava',st+'ava',st+'ávamos',st+'avam'];
  else if(/(a|[^gq]u)ir$/.test(inf)) imp=[st+'ía',st+'ía',st+'íamos',st+'íam'];
  else imp=[st+'ia',st+'ia',st+'íamos',st+'iam'];
  T.imp=ov.imp?sp(ov.imp):imp;
  const base=inf.replace('ô','o');
  T.fut=ov.fut?sp(ov.fut):[base+'ei',base+'á',base+'emos',base+'ão'];
  T.cond=ov.cond?sp(ov.cond):[base+'ia',base+'ia',base+'íamos',base+'iam'];
  // subjunctive
  let subj;
  if(end==='ar'){ let s=st; if(/car$/.test(inf)) s=st.slice(0,-1)+'qu'; if(/gar$/.test(inf)) s=st+'u'; if(/çar$/.test(inf)) s=st.slice(0,-1)+'c'; subj=[s+'e',s+'e',s+'emos',s+'em']; }
  else { const s=T.pres[0].replace(/o$/,''); subj=[s+'a',s+'a',s+'amos',s+'am']; }
  T.subj=ov.subj?sp(ov.subj):subj;
  T.part=ov.part||(end==='ar'?st+'ado':(/(a|[^gq]u)ir$/.test(inf)?st+'ído':st+'ido'));
  T.ger=ov.ger||(base.slice(0,-1)+'ndo');
  return T;
}
const TENSES=[["pres","المضارع","أفعل / يفعل"],["perf","الماضي التام","فعلت (وانتهيت)"],["imp","الماضي المستمر","كنت أفعل"],["fut","المستقبل الرسمي","سأفعل (رسمي)"],["cond","الشرطي","كنت سأفعل / قد أفعل"],["subj","الـ subjuntivo","(أن) أفعل — بعد espero que…"]];
const PRON=["eu","você / ele / ela","nós","vocês / eles / elas"];
function verbsPage(sel){
  const box=subPage('🔤 تصريف الأفعال');
  if(!sel){
    box.innerHTML=`<div class="why">🔤 أهم 100 فعل في البرتغالية البرازيلية مصرّفة في كل الأزمنة. اكتب الفعل بالبرتغالية أو معناه بالعربية. الجداول بالضمائر التي يستخدمها البرازيليون فعلًا (você بدل tu، و«a gente» مثل ele).</div><input class="wi" id="vq" placeholder="ابحث: falar أو يتكلم" autocomplete="off"><div id="vl" class="vlist"></div>`;
    const draw=q=>{ q=bare(q||''); $('#vl').innerHTML=VERBS.filter(([v,m])=>!q||bare(v).includes(q)||m.includes(q)).map(([v,m])=>`<button class="vb" data-v="${esc(v)}"><b class="pt">${esc(v)}</b><small>${esc(m)}</small>${VIRR[v]&&(VIRR[v].pres||VIRR[v].perf)?'<i>شاذ</i>':''}</button>`).join('')||'<div class="small">لا توجد نتيجة</div>'; $('#vl').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>verbsPage(b.dataset.v)); };
    $('#vq').oninput=e=>draw(e.target.value); draw(''); return;
  }
  const T=conj(sel), m=(VERBS.find(v=>v[0]===sel)||[])[1]||'';
  box.innerHTML=`<button class="link" id="vbk">→ كل الأفعال</button><div class="vhead"><button class="say big" data-say="${esc(sel)}">🔊</button><div><div class="wp pt">${esc(sel)}</div><div class="small">${esc(m)}</div></div></div>
  <div class="small">اسم المفعول: <span class="s pt" data-say="${esc(T.part)}">${esc(T.part)}</span> · الـ ndo: <span class="s pt" data-say="${esc(T.ger)}">${esc(T.ger)}</span></div>
  ${TENSES.map(([k,n,ar])=>`<div class="card vt"><b>${n}</b> <small>${ar}</small><table>${T[k].map((f,i)=>`<tr><td class="small" dir="ltr">${PRON[i]}</td><td><span class="s pt" data-say="${esc(PRON[i].split(' / ')[0]+' '+f)}">${esc(f)}</span></td></tr>`).join('')}</table></div>`).join('')}
  <div class="tip">💡 الأمر (لـ você): <span class="s pt" data-say="${esc(T.subj[0])}">${esc(T.subj[0])}!</span> — والنهي: <span class="s pt" data-say="${esc('Não '+T.subj[0])}">Não ${esc(T.subj[0])}!</span></div>`;
  $('#vbk').onclick=()=>verbsPage();
}

/* ================= ركن العرب ================= */
const ARABW=[["o azeite","الزيت","زيت الزيتون"],["o arroz","الرز","الرز"],["o açúcar","السكر","السكر"],["a alface","الخس","الخس"],["a almofada","المخدة","المخدة"],["o armazém","المخزن","المخزن"],["a alfândega","الفندق","الجمارك"],["o algodão","القطن","القطن"],["a laranja","نارنج","البرتقال"],["o limão","ليمون","الليمون"],["o xarope","شراب","الشراب / دواء السعال"],["o café","قهوة","القهوة"],["a tarifa","تعريفة","التعريفة / الرسوم"],["o azulejo","الزليج","البلاط / القيشاني"],["a garrafa","غرافة","الزجاجة"],["o refém","رهين","الرهينة"],["oxalá","إن شاء الله","يا رب / ليت"],["o açougue","السوق","الجزارة"],["o alecrim","الإكليل","حصى البان (روزماري)"],["o algarismo","الخوارزمي","الرقم"],["a álgebra","الجبر","الجبر"],["o xadrez","الشطرنج","الشطرنج"],["o sofá","صُفّة","الأريكة"],["a jarra","جرّة","الدورق"],["o alvará","البراءة","التصريح / الرخصة"],["a aldeia","الضيعة","القرية"]];
const PAIRS=[["pato","bato","P / B","بطة / أضرب"],["pote","bote","P / B","برطمان / قارب"],["pomba","bomba","P / B","حمامة / قنبلة"],["pelo","belo","P / B","شعر / جميل"],["vaca","faca","V / F","بقرة / سكينة"],["vila","fila","V / F","حي / طابور"],["vê","fé","V / F","يرى / إيمان"],["todo","tudo","O / U","كل (صفة) / كل شيء"],["pode","pude","O / U","يستطيع / قدرت"],["avó","avô","ó / ô","جدة / جد"],["pão","pau","ão / au","خبز / عصا"],["mão","mau","ão / au","يد / سيئ"],["vi","vê","I / E","رأيت / يرى"],["caro","carro","r / rr","غالٍ / سيارة"],["pera","perra","r / rr","كمثرى / كلبة"]];
const ARABTIPS=[
 ["🅿️ حرف P","العربية ليس فيها P، لذلك ننطقها B. أغلق شفتيك وأخرج الهواء بدون صوت من الحنجرة: P مثل B لكنها «همس». pão (خبز) وليس bão!"],
 ["🇻 حرف V","V مثل F لكن بصوت: أسنانك العليا على شفتك السفلى وأخرج صوتًا. vaca (بقرة) ≠ faca (سكينة)."],
 ["👃 الأصوات الأنفية","ã وõ وm/n في آخر المقطع يخرج جزء من الصوت من الأنف. جرّب أن تسد أنفك: إذا تغيّر الصوت فقد نطقته صحيحًا. pão، mãe، bom، sim."],
 ["🔤 E و I / O و U","في العربية 3 حركات فقط، وفي البرتغالية 7. e المفتوحة (é) مثل «إيه» المفتوحة، وê المغلقة قريبة من «إي». وo في آخر الكلمة تُنطق تقريبًا U: tudo «تودو»، carro «كاهو»."],
 ["🔁 R و RR","R في أول الكلمة أو RR تُنطق «هـ» من الحلق: rua «هوا»، carro «كاهو». وR بين حرفين متحركين خفيفة مثل «ر» واحدة: caro «كارو»."],
 ["⚠️ أخطاء العرب الشائعة","1) نسيان الفعل: «Eu cansado» ✗ ← «Eu estou cansado» ✓.  2) الصفة قبل الاسم مثل الإنجليزية: «grande casa» ← «casa grande».  3) جنس الكلمة: o problema مذكر رغم أنه ينتهي بـ a.  4) الخلط بين ser وestar.  5) استخدام tu مع فعل você: في البرازيل «você fala»."]
];
function arabPage(){
  const box=subPage('🌙 ركن العرب');
  box.innerHTML=`<div class="why">🌙 <b>ركن مخصص للمتكلمين بالعربية:</b> كلمات برتغالية أصلها عربي (ستحفظها بسهولة!)، وأكثر الأصوات التي نخطئ فيها، وتمرين «اسمع واختر» بين كلمتين متشابهتين.</div>
  <div class="seg"><button data-a="w" class="on">📜 كلمات أصلها عربي</button><button data-a="p">👂 أصوات صعبة</button><button data-a="q">🎯 تمرين السمع</button></div><div id="ab"></div>`;
  const tabs=k=>{ box.querySelectorAll('[data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a===k)); const ab=$('#ab');
    if(k==='w') ab.innerHTML=`<div class="tip">📜 عاش العرب في شبه الجزيرة الإيبيرية حوالي 800 سنة، فدخلت البرتغالية حوالي ألف كلمة من العربية. أغلبها يبدأ بـ «al-» أو «a-» من «الـ» العربية.</div><div class="words">${ARABW.map(([p,o,m])=>`<div class="w"><button class="say" data-say="${esc(p)}">🔊</button><div class="txt"><div class="p pt">${esc(p)}</div><div class="r">من العربية: «${esc(o)}»</div><div class="m">${esc(m)}</div></div></div>`).join('')}</div>`;
    else if(k==='p') ab.innerHTML=ARABTIPS.map(([t,d])=>`<div class="card"><b>${t}</b><p>${esc(d)}</p></div>`).join('')+`<div class="card"><b>🎧 اسمع الفرق</b>${PAIRS.map(([a,b,l,m])=>`<div class="pairrow"><span class="small">${l}</span><button class="pchip" data-say="${esc(a)}">${esc(a)}</button><button class="pchip" data-say="${esc(b)}">${esc(b)}</button><span class="small">${esc(m)}</span></div>`).join('')}</div>`;
    else { const qs=shuffle(PAIRS).slice(0,10).map(([a,b,l])=>{ const t=Math.random()<.5?a:b; const o=shuffle([a,b]); return {q:`🎧 اسمع: أي كلمة؟ <small>(${l})</small>`, say:t, a:o, c:o.indexOf(t), noSrs:1}; }); const pl=document.createElement('div'); ab.innerHTML=''; ab.appendChild(pl); player(pl, qs, {xp:5, onDone:r=>{ sfxWin(); ab.innerHTML=`<div class="done-box">🎯 ${r.right} من ${r.total}</div><button class="btn wide" id="aq">مرة أخرى</button>`; $('#aq').onclick=()=>tabs('q'); }}); }
    linkify(ab); };
  box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>tabs(b.dataset.a)); tabs('w');
}

/* ================= مصادر خارجية ================= */
const RES=[
 ["📺","Speaking Brazilian","فيديوهات قصيرة عن النطق البرازيلي الحقيقي والكلام اليومي.","https://www.youtube.com/results?search_query=Speaking+Brazilian"],
 ["🎙️","Street Smart Brazil","دروس عن البرتغالية المحكية والتعبيرات غير الموجودة في الكتب.","https://www.youtube.com/results?search_query=Street+Smart+Brazil+portuguese"],
 ["👨‍🏫","Brazilian Portuguese with Leo","معلم برازيلي يشرح القواعد والنطق بهدوء ووضوح.","https://www.youtube.com/results?search_query=Brazilian+Portuguese+with+Leo"],
 ["😄","Fala Gringo!","مواقف حقيقية لأجانب يعيشون في البرازيل.","https://www.youtube.com/results?search_query=Fala+Gringo"],
 ["☕","Café Brasil (بودكاست)","بودكاست برازيلي عن الحياة والمجتمع — للمستوى المتوسط والمتقدم.","https://www.youtube.com/results?search_query=podcast+Caf%C3%A9+Brasil"],
 ["📰","g1 (أخبار جلوبو)","أخبار البرازيل بالبرتغالية — اقرأ عنوانًا أو اثنين كل يوم.","https://g1.globo.com"],
 ["🎬","Globoplay","مسلسلات (novelas) برازيلية بترجمة برتغالية — أفضل تمرين للاستماع.","https://globoplay.globo.com"],
 ["🏛️","Celpe-Bras (الموقع الرسمي)","مواعيد ومعلومات الاختبار الرسمي من Inep.","https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/celpe-bras"]
];
function resPage(){
  const box=subPage('🔗 مصادر مفيدة');
  box.innerHTML=`<div class="why">🔗 مصادر خارج الكورس يمكنك أن تكمل بها. نصيحة المعلمين: اختر شيئًا واحدًا تحبه واسمعه 15 دقيقة كل يوم، أفضل من أشياء كثيرة مرة واحدة.</div>`+RES.map(([i,t,d,u])=>`<a class="card rowcard" href="${u}" target="_blank" rel="noopener"><span class="rc-i">${i}</span><span class="rc-t"><b>${esc(t)}</b><small>${esc(d)}</small></span><span class="arr">↗</span></a>`).join('');
}

/* ================= Celpe-Bras ================= */
const CELPE_T=["Fale um pouco sobre você: de onde você é e o que faz no Brasil.","Quais são as diferenças entre a vida no Brasil e no seu país?","O que você acha do transporte público na sua cidade?","Na sua opinião, as pessoas usam o celular demais? Por quê?","Conte sobre uma viagem que marcou a sua vida.","Quais são as vantagens e desvantagens de morar numa cidade grande?","Como a tecnologia mudou o trabalho nos últimos anos?","O que você faria para melhorar a educação no Brasil?"];
const CELPE_W=[["e-mail","اكتب رسالة إلى مدير العمارة تشتكي فيها من الضوضاء في الليل وتطلب حلًا."],["carta do leitor","اكتب رسالة إلى جريدة عن مشكلة الزحام في مدينتك واقترح حلولًا."],["texto de opinião","اكتب رأيك: هل العمل من البيت أفضل من المكتب؟ (حوالي 150 كلمة)"],["mensagem","اكتب رسالة لمدرسة ابنك تشرح فيها أنه سيغيب 3 أيام ولماذا."]];
function celpePage(){
  const box=subPage('🏛️ تحضير Celpe-Bras');
  box.innerHTML=`<div class="why">🏛️ <b>Celpe-Bras</b> هو الاختبار الرسمي الوحيد من الحكومة البرازيلية (Inep) لإثبات إجادة البرتغالية. يُطلب في <b>التجنيس</b>، وفي بعض الجامعات والوظائف والمجالس المهنية.</div>
  <div class="card"><b>📋 مما يتكون الاختبار؟</b><p>• <b>الجزء الجماعي (كتابة):</b> 4 مهام. تشاهد فيديو أو تسمع تسجيلًا أو تقرأ نصًا، ثم تكتب نصًا لهدف معيّن (بريد إلكتروني، رسالة، مقال رأي…).<br>• <b>الجزء الفردي (مقابلة 20 دقيقة):</b> الممتحن يسألك عن نفسك أولًا، ثم يعطيك صورًا أو نصوصًا قصيرة وتتكلم عنها وتقول رأيك.<br>• <b>المستويات:</b> متوسط، فوق المتوسط، متقدم، متقدم أعلى</p></div>
  <div class="card"><b>🎤 تمرين المقابلة</b><p class="small">اختر سؤالًا، اسمعه، وأجب بصوتك دقيقة أو اثنتين. ${micSupported()?'اضغط 🎙️ والتطبيق سيكتب كلامك لكي تراجعه.':''}</p>${CELPE_T.map((t,k)=>`<button class="card rowcard" data-ct="${k}"><span class="rc-i">💬</span><span class="rc-t"><b class="pt">${esc(t)}</b></span><span class="arr">‹</span></button>`).join('')}</div>
  <div class="card"><b>✍️ تمرين الكتابة</b><p class="small">اختر مهمة واكتب، والمعلم الذكي يصحح لك ويقيّم.</p>${CELPE_W.map(([g,t],k)=>`<button class="card rowcard" data-cw="${k}"><span class="rc-i">📝</span><span class="rc-t"><b>${esc(g)}</b><small>${esc(t)}</small></span><span class="arr">‹</span></button>`).join('')}</div>
  <div class="card"><b>🤖 مقابلة كاملة مع المعلم الذكي</b><p class="small">المعلم يمثل دور الممتحن ويسألك أسئلة Celpe-Bras ويصحح لك.</p><button class="btn wide" id="cAI">ابدأ المقابلة</button></div>`;
  box.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>celpeTalk(+b.dataset.ct));
  box.querySelectorAll('[data-cw]').forEach(b=>b.onclick=()=>writeTask(CELPE_W[+b.dataset.cw][1],'celpe'));
  $('#cAI').onclick=()=>{ TUT.tab='role'; TUT.scen=['celpe','🏛️ مقابلة Celpe-Bras','a friendly but professional Celpe-Bras oral examiner. First ask personal questions, then present a short everyday topic and ask for the student\'s opinion; ask follow-up questions']; TUT.turns=[]; go('tutor'); };
}
function celpeTalk(k){
  const t=CELPE_T[k], box=subPage('🎤 تمرين المقابلة','celpe'); let sec=0, tm=null;
  box.innerHTML=`<div class="qcard center"><div class="pt" style="font-size:20px">${esc(t)}</div><button class="say huge" data-say="${esc(t)}">🔊</button><div class="small">أجب بصوت عالٍ من 1 إلى 2 دقيقة. حاول أن تقول رأيك وتعطي مثالًا من حياتك.</div><div class="mscore" id="ctm">0:00</div></div>
  <div class="tip">💡 جمل تساعدك: <span class="pt">Na minha opinião… · Por exemplo… · Por um lado… por outro lado… · No meu país… · Eu acho que…</span></div>
  ${micSupported()?`<button class="btn mic wide" id="cmic">🎙️ سجّل إجابتك (سأكتبها لك)</button><div id="cout"></div>`:''}`;
  linkify(box.querySelector('.tip'));
  setTimeout(()=>speak(t),300);
  tm=setInterval(()=>{ const e=$('#ctm'); if(!e){ clearInterval(tm); return; } sec++; e.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'); },1000);
  const m=$('#cmic'); if(m) m.onclick=()=>{ m.disabled=true; $('#cout').innerHTML='<div class="small center">🎙️ تكلّم…</div>'; listenPt((a,err)=>{ m.disabled=false; $('#cout').innerHTML=a?`<div class="card"><div class="small">هذا ما فهمته من كلامك:</div><div class="pt" style="font-size:17px">${esc(a[0])}</div><div class="small">إذا ظهرت الجملة خطأً، فغالبًا تحتاج أن توضّح نطق هذه الكلمات.</div></div>`:`<div class="warn">${micErrText(err)}</div>`; }); };
}
/* مهمة كتابة يصححها المعلم الذكي */
function writeTask(prompt, back){
  const box=subPage('✍️ مهمة كتابة', back||'tools');
  box.innerHTML=`<div class="card"><b>المهمة:</b><p>${esc(prompt)}</p></div><textarea class="wi" id="wt" style="min-height:180px" placeholder="اكتب هنا بالبرتغالية…"></textarea><div class="small" id="wc">0 كلمة</div><button class="btn wide" id="wGo">صحّح وقيّم ✓</button><div id="wOut"></div>`;
  $('#wt').oninput=e=>{ $('#wc').textContent=(e.target.value.trim().split(/\s+/).filter(Boolean).length)+' كلمة'; };
  $('#wGo').onclick=async()=>{ const t=$('#wt').value.trim(); if(!t) return; const out=$('#wOut');
    const sample=await getSample(); if(!sample){ out.innerHTML='<div class="warn">المعلم الذكي يعمل عندما تفتح الصفحة داخل Claude وأنت مسجّل بحسابك.</div>'; return; }
    out.textContent='يصحح… ✍️'; $('#wGo').disabled=true;
    try{ const r=await sample.json(`You are an experienced Brazilian Portuguese teacher and Celpe-Bras rater, helping an Arabic speaker (level ${lvText()}). Task given to the student (in Arabic): "${prompt}". The student's text:\n"""${t.slice(0,4000)}"""\nEvaluate in BRAZILIAN Portuguese. Reply with only a JSON object like:\n{"score": 0-100, "level": "one of: Básico, Intermediário, Intermediário Superior, Avançado, Avançado Superior", "corrected": "the full corrected text", "mistakes_ar": ["each main mistake explained briefly in simple Arabic (max 6)"], "task_ar": "did the text fulfil the task (purpose, reader, genre)? 1-2 lines simple Arabic", "tip_ar": "one concrete tip to improve, simple Arabic"}`);
      out.innerHTML=`<div class="micres ${r.score>=70?'good':r.score>=50?'mid':'bad'}"><div class="mscore">${r.score}</div><div><b>المستوى التقريبي: ${esc(r.level||'')}</b><div class="small">${esc(r.task_ar||'')}</div></div></div><div class="card"><b>✏️ النص بعد التصحيح</b><div class="pt" style="white-space:pre-wrap">${esc(r.corrected||'')}</div><button class="say" data-say="${esc((r.corrected||'').slice(0,400))}">🔊</button></div><div class="card"><b>الأخطاء</b><ul>${(r.mistakes_ar||[]).map(m=>`<li>${esc(m)}</li>`).join('')}</ul><div class="tip">💡 ${esc(r.tip_ar||'')}</div></div>`; }
    catch(e){ out.textContent=capFor(e.code); } finally{ const b=$('#wGo'); if(b) b.disabled=false; } };
}
const WPROMPTS=[[0,"عرّف بنفسك في 5 جمل: اسمك، من أين أنت، أين تسكن، ما عملك، وعائلتك."],[0,"اكتب رسالة واتساب لصديقك تدعوه فيها إلى الغداء يوم السبت."],[0,"صِف يومك العادي من الصباح حتى الليل."],[1,"احكِ عن آخر عطلة نهاية أسبوع: أين ذهبت وماذا فعلت؟ (استخدم الماضي)"],[1,"صِف بيتك والحي الذي تسكن فيه."],[1,"اكتب رسالة إلى مدرسة ابنك تسأل فيها عن مواعيد الاجتماع."],[2,"اكتب رأيك: لماذا تعلم لغة جديدة مهم؟ (حوالي 120 كلمة)"],[2,"اكتب شكوى إلى شركة عن منتج وصلك فيه عيب، واطلب حلًا."],[3,"اكتب مقال رأي عن تأثير وسائل التواصل الاجتماعي على العائلة."],[3,"اكتب رسالة رسمية إلى عميل تعرض عليه منتجات شركتك."]];
function writingPage(){
  const box=subPage('✍️ مواضيع كتابة');
  box.innerHTML=`<div class="why">✍️ <b>الكتابة تثبّت القواعد.</b> اختر موضوعًا مناسبًا لمستواك، واكتب، والمعلم الذكي يصحح ويخبرك بأخطائك ومستواك التقريبي. ${IS_APP?'':''}</div>`+LVR.map(([a,b,n,c],li)=>{ const ps=WPROMPTS.map((w,k)=>[w,k]).filter(([w])=>w[0]===li); return ps.length?`<div class="small" style="margin:10px 0 4px"><b>${n} ${c}</b></div>`+ps.map(([w,k])=>`<button class="card rowcard" data-wp="${k}"><span class="rc-i">📝</span><span class="rc-t"><b>${esc(w[1])}</b></span><span class="arr">‹</span></button>`).join(''):''; }).join('');
  box.querySelectorAll('[data-wp]').forEach(b=>b.onclick=()=>writeTask(WPROMPTS[+b.dataset.wp][1],'writing'));
}
