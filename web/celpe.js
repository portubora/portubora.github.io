/* celpe.js — 🏛️ امتحان Celpe-Bras
   • اعرف الامتحان: الأجزاء والمستويات وطريقة التصحيح والمواعيد.
   • الكتابة: مهام حقيقية سابقة (الفيديو/الصوت/النص يُفتح من الأرشيف العام) + مهام تدريب بلا حد من المعلم الذكي.
   • الشفهي: محاكاة المقابلة بأسئلة الممتحن الرسمية، بالصوت والمايك، ثم تقييم.
   • سجلّي: الدرجات والمستوى المتوقع.
   التصحيح بمعايير الامتحان: الهدف، القارئ، نوع النص، المعلومات، الترابط، اللغة — من 0 إلى 5. */
const CB_EDS=['2026/1','2025/2','2025/1','2024/2','2024/2G','2024/1','2023/2','2023/1','2022','2021','2020','2019/2','2019/1','2018','2017/2','2017/1','2016/2'];
const CB_LV=[[4.26,'Avançado Superior','متقدم أعلى'],[3.51,'Avançado','متقدم'],[2.76,'Intermediário Superior','فوق المتوسط'],[2,'Intermediário','متوسط']];
function cbLv(n){ for(const [m,pt,ar] of CB_LV) if(n>=m) return {pt,ar}; return {pt:'—',ar:'لا تكفي للشهادة بعد'}; }
function cbP(){ const p=curP(); p.cb=p.cb||{w:{},o:[],gen:[],dr:{}}; ['w','dr'].forEach(k=>p.cb[k]=p.cb[k]||{}); ['o','gen'].forEach(k=>p.cb[k]=p.cb[k]||[]); return p.cb; }
function cbId(T){ return T.id||(T.e+'#'+T.n); }
function cbKind(k){ return k==='v'?['🎬','فيديو','شاهد الفيديو مرتين، ثم اكتب ملاحظاتك في الخانة تحت']:k==='a'?['🎧','تسجيل صوتي','اسمع التسجيل مرتين، ثم اكتب ملاحظاتك في الخانة تحت']:['📄','نص مكتوب','اقرأ النص جيدًا']; }
function cbEdName(e){ return (CB_ED[e]&&CB_ED[e].nm)||e; }
function cbUrl(path){ return CB_BASE+path; }
function cbTimeFor(T){ return T.n===1?30:50; } /* الامتحان: المهمة 1 = 30 دقيقة مع الفيديو، والمهام 2–4 = ساعتان ونصف (50 دقيقة لكل مهمة) */

function celpePage(tab){
  window.CB_TAB=tab||window.CB_TAB||'info';
  const box=subPage('🏛️ امتحان Celpe-Bras','tools');
  box.innerHTML=`<div class="seg cbseg"><button data-cb="info">📖 الامتحان</button><button data-cb="w">✍️ الكتابة</button><button data-cb="o">🎤 الشفهي</button><button data-cb="me">📊 سجلّي</button></div><div id="cbB"></div><div class="cbdis">تدريب مستقل غير تابع لـ Inep. المهام الأصلية من أرشيف Celpe-Bras العام في جامعة UFRGS.</div>`;
  box.querySelectorAll('[data-cb]').forEach(b=>{ b.classList.toggle('on',b.dataset.cb===CB_TAB); b.onclick=()=>celpePage(b.dataset.cb); });
  const B=$('#cbB'); ({info:cbInfo,w:cbWriteList,o:cbOralList,me:cbMe})[CB_TAB](B);
}

/* ---------- اعرف الامتحان ---------- */
function cbInfo(B){
  B.innerHTML=`<div class="why">🏛️ <b>Celpe-Bras</b> هو شهادة إجادة البرتغالية الرسمية الوحيدة من الحكومة البرازيلية (Inep). تطلبه الجامعات وبعض المهن، ويُقبل في <b>التجنيس</b> ضمن طرق إثبات اللغة.</div>
  <details class="card cbd"><summary><b>📋 أجزاء الامتحان</b></summary><p>✍️ <b>الكتابة (3 ساعات):</b> 4 مهام. الأولى فيديو (30 دقيقة)، والثانية تسجيل صوتي، والثالثة والرابعة نصّان للقراءة. في كل مهمة تكتب نصًا له هدف وقارئ ونوع محدد.<br>🎤 <b>المقابلة (20 دقيقة):</b> 5 دقائق عنك وعن حياتك، ثم 3 صور أو نصوص قصيرة، 5 دقائق لكل واحد.</p></details>
  <details class="card cbd"><summary><b>🏅 المستويات (الدرجة من 5)</b></summary><table class="cbtab">${CB_LV.map(([m,pt,ar],i)=>`<tr><td>${ar}</td><td class="pt">${pt}</td><td>${m.toFixed(2)} – ${i?(CB_LV[i-1][0]-0.01).toFixed(2):'5.00'}</td></tr>`).join('')}</table><p class="small">مستواك النهائي يُحسب من الجزأين معًا، فالضعف في جزء واحد يخفض النتيجة.</p></details>
  <details class="card cbd"><summary><b>🎯 كيف يصحّحون؟</b></summary><p>لا يكفي أن تكون اللغة صحيحة. المصحح يسأل: هل حققت <b>الهدف</b>؟ هل كتبت <b>للقارئ</b> المطلوب وبالأسلوب المناسب له؟ هل التزمت <b>بنوع النص</b> (بريد، رسالة، مقال…)؟ هل استعملت <b>معلومات</b> الفيديو أو النص بكلماتك؟ هل النص <b>مترابط</b>؟ ثم تأتي <b>اللغة</b>.<br>⚠️ نسخ جمل كاملة من النص الأصلي يخفض الدرجة.</p></details>
  <details class="card cbd"><summary><b>📅 المواعيد والرسوم</b></summary><p>الامتحان دورتان في السنة. في 2026: الدورة الأولى ظهرت نتيجتها في 30/06، والدورة الثانية أُجريت في البرازيل من 20 إلى 23 أكتوبر، وخارجها من 24 إلى 27 نوفمبر، والنتيجة في 15/12/2026 (البرازيل) و15/01/2027 (الخارج).<br>الرسوم المقترحة: R$ 259 في البرازيل و US$ 190 خارجها، وكل مركز يحدد سعره.</p><a class="btn sec wide" href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/celpe-bras" target="_blank" rel="noopener">↗ الموقع الرسمي (المواعيد الجديدة)</a><label class="cbrem"><input type="checkbox" id="cbRem" ${cbRemOn()?"checked":""}> 🔔 نبّهني عندما يقترب موعد التسجيل</label></details>
  <details class="card cbd"><summary><b>🇧🇷 للتجنيس</b></summary><p>الشرطة الفيدرالية لا تجري امتحان لغة خاصًا بها. المطلوب إثبات القدرة على التواصل بالبرتغالية بأحد المستندات التي تحددها وزارة العدل (Portaria 623/2020)، وCelpe-Bras أشهرها. تأكد من القائمة الحالية في موقع gov.br قبل التقديم.</p></details>`;
  const rm=$('#cbRem'); if(rm) rm.onchange=()=>{ cbP().rem=rm.checked?1:0; persist(); try{ nqSync(); }catch(e){} toastMini(rm.checked?'🔔 سننبّهك قبل موعد التسجيل':'تم إيقاف التنبيه'); };

}

/* ---------- قائمة الكتابة ---------- */
function cbWriteList(B){
  const S=cbP(), eds=CB_EDS.filter(e=>CB_TASKS.some(T=>T.e===e)); window.CB_E=window.CB_E&&eds.includes(CB_E)?CB_E:eds[0];
  const lowLv=!ownerBypass() && (typeof maxDone==='function') && maxDone()<80;
  B.innerHTML=`${lowLv?'<div class="tip">💡 مهام Celpe-Bras مستواها متوسط فما فوق. يمكنك التجربة الآن، وستصبح أسهل بعد الوحدة 80.</div>':''}
  <div class="cbrow"><button class="btn" id="cbG1">🎲 مهمة جديدة</button><button class="btn sec" id="cbG2">🎧 مهمة صوتية</button></div>
  <div class="small" style="margin:8px 0 4px"><b>📚 امتحانات حقيقية سابقة</b></div>
  <div class="cbeds">${eds.map(e=>`<button class="chip ${e===CB_E?'on':''}" data-e="${e}">${cbEdName(e)}</button>`).join('')}</div>
  <div id="cbTL" class="cbl">${CB_TASKS.map((T,i)=>[T,i]).filter(([T])=>T.e===CB_E).map(([T,i])=>{ const r=S.w[cbId(T)], [ic,kn]=cbKind(T.k); return `<button class="card rowcard" data-t="${i}"><span class="rc-i">${ic}</span><span class="rc-t"><b><bdi dir="ltr">Tarefa ${T.n} · ${esc(T.t)}</bdi></b><small>${kn} · ${esc(T.g)}${r?` · أفضل درجة ${r.best.toFixed(1)}/5`:''}</small></span><span class="arr">‹</span></button>`; }).join('')}</div>
  ${S.gen.length?`<div class="small" style="margin:8px 0 4px"><b>🎲 مهامك السابقة من المعلم الذكي</b></div>`+S.gen.slice(0,6).map((T,k)=>{ const r=S.w[cbId(T)]; return `<button class="card rowcard" data-g="${k}"><span class="rc-i">${T.k==='a'?'🎧':'📄'}</span><span class="rc-t"><b class="pt">${esc(T.t)}</b><small>${esc(T.g)}${r?` · ${r.best.toFixed(1)}/5`:''}</small></span><span class="arr">‹</span></button>`; }).join(''):''}`;
  B.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{ window.CB_E=b.dataset.e; cbWriteList(B); });
  B.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>cbTask(CB_TASKS[+b.dataset.t]));
  B.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>cbTask(S.gen[+b.dataset.g]));
  $('#cbG1').onclick=()=>cbGen('t'); $('#cbG2').onclick=()=>cbGen('a');
}

/* ---------- مهمة جديدة من المعلم الذكي ---------- */
async function cbGen(k){
  const box=subPage('🎲 مهمة تدريب جديدة','celpe');
  const sample=await getSample(); if(!sample){ box.innerHTML='<div class="warn">المعلم الذكي غير متاح الآن. جرّب المهام الحقيقية السابقة.</div>'; return; }
  box.innerHTML='<div class="card center">✍️ يجهّز المعلم مهمة على طريقة Celpe-Bras…</div>';
  const th=CB_THEMES[Math.floor(Math.random()*CB_THEMES.length)], gn=CB_GENRES[Math.floor(Math.random()*CB_GENRES.length)][1];
  try{
    const r=await sample.json(`You write Celpe-Bras style writing tasks (Brazilian Portuguese proficiency exam). Theme: "${th}". Required genre: "${gn}". ${k==='a'?'The source is a short RADIO news/report script (spoken style, 170-230 words) that the student will only HEAR.':'The source is a short magazine/news text (180-250 words) the student will read.'}
Write an ORIGINAL, realistic, informative source in Brazilian Portuguese with concrete facts and numbers (fictional but plausible, no real people's quotes). No alcohol, gambling, romance, music shows, religion, or nudity.
Then write the task statement like the real exam: the student gets a social role, a reader, a purpose and a genre, and must use information from the source.
Return JSON: {"titulo":"short title pt","texto":"the source","enunciado":"task statement in pt (2-3 sentences)","ar":"same task explained in simple Modern Standard Arabic (1-2 sentences)","genero":"${gn}","interlocutor":"reader in pt","pontos":["3 required content points, in simple Modern Standard Arabic"]}`);
    if(!r||!r.texto||!r.enunciado) throw {code:'ai_err'};
    const T={id:'g'+Date.now(),k,t:r.titulo||th,g:r.genero||gn,to:r.interlocutor||'',ar:r.ar||'',en:r.enunciado,p:(r.pontos||[]).slice(0,4),src:r.texto};
    const S=cbP(); S.gen.unshift(T); S.gen=S.gen.slice(0,12); persist(); cbTask(T);
  }catch(e){ box.innerHTML=`<div class="warn">${capFor(e&&e.code)}</div><button class="btn wide" id="cbRe">🔁 حاول مرة أخرى</button>`; $('#cbRe').onclick=()=>cbGen(k); }
}

const CB_PHR={
 'e-mail':['Prezado(a) Senhor(a),','Escrevo para…','Gostaria de sugerir que…','Fico à disposição para mais informações.','Atenciosamente,'],
 'carta':['Prezados(as)…,','Venho por meio desta…','Diante do exposto,…','Conto com o apoio de todos.','Cordialmente,'],
 'carta aberta':['Aos(Às) senhores(as)…','Nós, moradores de…, vimos a público…','É fundamental que…','Por isso, solicitamos…','Atenciosamente,'],
 'carta do leitor':['Prezado(a) editor(a),','Li com atenção o texto “…”, publicado em…','Concordo em parte com…, porém…','Em primeiro lugar,… Além disso,…','Atenciosamente, [nome], [cidade]'],
 'artigo':['Título claro e atraente','Você já pensou em…?','De acordo com…,','Por outro lado,…','Em suma,…'],
 'panfleto':['Título chamativo','Você sabia que…?','Vantagens: • … • …','Venha! / Participe!','Informações: …'],
 'post':['Título curto','Você conhece…?','Confira algumas dicas:','Saiba mais em…','#hashtag'],
 'relatório':['Assunto: …','Introdução / Objetivo','O que foi observado:','Conclusão:','[nome e data]'],
 'proposta':['Assunto: proposta de…','Contexto:…','Proposta: sugerimos…','Ações: 1)… 2)…','Resultados esperados:…']
};
function cbPhr(g){ g=String(g).toLowerCase(); const k=Object.keys(CB_PHR).sort((a,b)=>b.length-a.length).find(x=>g.includes(x))||(g.includes('requerimento')?'proposta':g.includes('guia')||g.includes('informativo')?'panfleto':g.includes('site')||g.includes('rede')||g.includes('postagem')||g.includes('coluna')||g.includes('matéria')||g.includes('texto')?'post':g.includes('crônica')?'artigo':'carta'); return CB_PHR[k]; }

/* ---------- صفحة المهمة ---------- */
function cbTask(T){
  const id=cbId(T), S=cbP(), ed=CB_ED[T.e]||{}, [ic,kn,how]=cbKind(T.k), gen=!T.e;
  const box=subPage(`${ic} ${gen?'مهمة تدريب':'<bdi dir="ltr">Tarefa '+T.n+' · '+cbEdName(T.e)+'</bdi>'}`,'celpe');
  const media=gen?(T.k==='a'?`<button class="btn wide" id="cbPlay">🎧 اسمع التسجيل (مرتان فقط)</button>`:`<details class="card cbd" open><summary><b>📄 النص</b></summary><div class="pt cbsrc">${esc(T.src)}</div></details>`)
    :(T.k==='v'&&ed.v?`<a class="btn wide" href="${cbUrl(ed.v)}" target="_blank" rel="noopener">▶️ شاهد الفيديو من الأرشيف</a>`:T.k==='a'&&ed.a?`<a class="btn wide" href="${cbUrl(ed.a)}" target="_blank" rel="noopener">🎧 اسمع التسجيل من الأرشيف</a>`:`<a class="btn wide" href="${cbUrl(ed.cad)}${T.pg?'#page='+T.pg:''}" target="_blank" rel="noopener">📄 افتح النص${T.pg?' (صفحة '+T.pg+')':''}</a>`);
  box.innerHTML=`<div class="card cbtask"><div class="cbhd"><span class="chip">${ic} ${kn}</span><span class="chip">✉️ <span class="pt">${esc(T.g)}</span></span><span class="chip">⏱ ${cbTimeFor(T)} د</span></div>
    <b class="pt" style="font-size:1.05rem">${esc(T.t)}</b><p style="margin:4px 0">${esc(T.ar)}</p>
    <div class="small">👤 لمن تكتب: <bdi class="pt" dir="ltr">${esc(T.to)}</bdi></div>
    <div class="cbpts">${T.p.map(x=>`<div>☐ ${esc(x)}</div>`).join('')}</div>
    ${T.en?`<details class="cbd"><summary class="small">🇧🇷 المهمة بالبرتغالية</summary><div class="pt">${esc(T.en)}</div></details>`:''}</div>
  ${media}<div class="small center" style="margin:2px 0 6px">${how}${!gen?` · <a href="${cbUrl(ed.cad)}" target="_blank" rel="noopener">الكراسة الأصلية ↗</a>`:''}</div>
  ${T.k!=='t'?`<details class="card cbd" open><summary><b>📝 ملاحظاتك بعد ${T.k==='v'?'المشاهدة':'الاستماع'}</b></summary><textarea class="wi" id="cbN" style="min-height:70px" placeholder="أرقام، أسماء، أفكار مهمة… (بالبرتغالية أو العربية)"></textarea></details>`:''}
  <details class="card cbd"><summary><b>🧰 عبارات تساعدك</b></summary><div class="pt cbphr">${cbPhr(T.g).map(x=>`<span>${esc(x)}</span>`).join('')}</div></details>
  <textarea class="wi" dir="ltr" id="cbA" style="min-height:130px" placeholder="اكتب نصك هنا بالبرتغالية…"></textarea>
  <div class="cbrow small"><span id="cbWc">0 كلمة</span><button class="btn sec sm" id="cbTm">⏱ ابدأ بوقت الامتحان (${cbTimeFor(T)} د)</button></div>
  <button class="btn wide" id="cbGo">📝 صحّح بمعايير Celpe-Bras</button><div id="cbOut"></div>`;
  const A=$('#cbA'), N=$('#cbN'), dr=S.dr[id]||{};
  A.value=dr.a||''; if(N) N.value=dr.n||'';
  const save=()=>{ S.dr[id]={a:A.value,n:N?N.value:''}; persist(); };
  const wc=()=>{ const n=A.value.trim().split(/\s+/).filter(Boolean).length; $('#cbWc').textContent=n+' كلمة'+(n&&n<120?' (الأفضل 150 كلمة فأكثر)':''); };
  A.oninput=()=>{ wc(); clearTimeout(A._t); A._t=setTimeout(save,600); }; if(N) N.oninput=()=>{ clearTimeout(N._t); N._t=setTimeout(save,600); }; wc();
  let tm=null; $('#cbTm').onclick=e=>{ const b=e.target; if(tm){ clearInterval(tm); tm=null; b.textContent=`⏱ ابدأ بوقت الامتحان (${cbTimeFor(T)} د)`; return; } let s=cbTimeFor(T)*60; tm=setInterval(()=>{ if(!document.body.contains(b)){ clearInterval(tm); return; } s--; b.textContent=`⏹ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; if(s<=0){ clearInterval(tm); tm=null; b.textContent='⏰ انتهى الوقت'; try{ sfxWin(); }catch(_){} } },1000); };
  const pl=$('#cbPlay'); if(pl){ let n=0; pl.onclick=()=>{ if(n>=2) return; n++; speak(T.src); pl.textContent=n>=2?'🎧 سمعته مرتين':'🎧 اسمع مرة ثانية'; if(n>=2) pl.disabled=true; }; }
  $('#cbGo').onclick=()=>cbGrade(T,A.value.trim(),N?N.value.trim():'');
}

async function cbGrade(T,txt,notes){
  const out=$('#cbOut'), go=$('#cbGo'); if(!txt){ out.innerHTML='<div class="warn">اكتب نصك أولًا.</div>'; return; }
  if(txt.split(/\s+/).length<25){ out.innerHTML='<div class="warn">النص قصير جدًا. المهمة تحتاج نصًا كاملًا (150 كلمة تقريبًا).</div>'; return; }
  const sample=await getSample(); if(!sample){ out.innerHTML='<div class="warn">المعلم الذكي غير متاح الآن.</div>'; return; }
  out.innerHTML='<div class="card center">📝 يصحّح المصحح كما في الامتحان…</div>'; go.disabled=true;
  const src=T.src?`SOURCE (the student ${T.k==='a'?'heard':'read'} this):\n"""${T.src}"""`:`You did NOT see the source (${T.k==='v'?'video':T.k==='a'?'audio':'text'}). Judge information use by how specific and plausible it is and whether it matches the student's notes. Never invent facts about the source.${notes?`\nSTUDENT NOTES taken during the source:\n"""${notes.slice(0,1500)}"""`:''}`;
  try{
    const r=await sample.json(`You are an official Celpe-Bras written-part rater. The student is an Arabic speaker learning Brazilian Portuguese.
TASK: role/purpose: ${T.en||T.ar} | Genre: ${T.g} | Reader: ${T.to} | Required content: ${T.p.join('; ')}
${src}
STUDENT TEXT:\n"""${txt.slice(0,5000)}"""
Grade holistically 0-5 like Celpe-Bras (5 = fully adequate: clear enunciator, right reader & register, correct genre, all required information in own words, cohesive, very few errors; 0 = does not fulfil the task). Copying long chunks from the source lowers the grade.
Return JSON: {"nota":number 0-5 with one decimal,"crit":[{"k":"proposito","s":"ok|meio|nao","ar":"..."},{"k":"interlocutor"...},{"k":"genero"...},{"k":"informacoes"...},{"k":"coesao"...},{"k":"lingua"...}],"pontos":["ok|meio|nao" for each required content point in order],"corrigido":"full corrected text in pt-BR","erros_ar":["max 6 main mistakes, each explained briefly in simple Modern Standard Arabic with the correct form"],"dica_ar":"the single most useful tip, simple Modern Standard Arabic","abertura":"a model opening (2-3 sentences, pt-BR) for this task"}. All "ar" fields in simple Modern Standard Arabic, one short line each.`, true);
    const n=Math.max(0,Math.min(5,+r.nota||0)), lv=cbLv(n), S=cbP(), id=cbId(T), o=S.w[id]||{best:0,n:0};
    S.w[id]={best:Math.max(o.best,n),last:n,n:o.n+1,t:Date.now(),title:T.t}; persist();
    const CN={proposito:'🎯 الهدف',interlocutor:'👤 القارئ والأسلوب',genero:'✉️ نوع النص',informacoes:'📌 المعلومات',coesao:'🔗 الترابط',lingua:'🔤 اللغة'}, IC={ok:'✅',meio:'⚠️',nao:'❌'};
    out.innerHTML=`<div class="micres ${n>=3.51?'good':n>=2?'mid':'bad'}"><div class="mscore">${n.toFixed(1)}<small>/5</small></div><div><b>${lv.ar}</b> <span class="pt small">${lv.pt}</span><div class="small">${esc(r.dica_ar||'')}</div></div></div>
    <div class="card cbcrit">${(r.crit||[]).map(c=>`<div>${IC[c.s]||'•'} <b>${CN[c.k]||esc(c.k)}</b> <span class="small">${esc(c.ar||'')}</span></div>`).join('')}
      <div class="small" style="margin-top:4px"><b>النقاط المطلوبة:</b> ${T.p.map((x,i)=>`${IC[(r.pontos||[])[i]]||'•'} ${esc(x)}`).join(' · ')}</div></div>
    <details class="card cbd"><summary><b>✏️ نصك بعد التصحيح</b></summary><div class="pt" style="white-space:pre-wrap">${esc(r.corrigido||'')}</div><button class="say" data-say="${esc(String(r.corrigido||'').slice(0,400))}">🔊</button></details>
    <details class="card cbd"><summary><b>❗ أهم الأخطاء</b></summary><ul>${(r.erros_ar||[]).map(m=>`<li>${esc(m)}</li>`).join('')}</ul></details>
    ${r.abertura?`<details class="card cbd"><summary><b>💡 بداية نموذجية</b></summary><div class="pt">${esc(r.abertura)}</div></details>`:''}
    ${T.src&&T.k==='a'?`<details class="card cbd"><summary><b>📜 نص التسجيل</b></summary><div class="pt cbsrc">${esc(T.src)}</div></details>`:''}`;
    out.scrollIntoView({behavior:'smooth',block:'start'});
  }catch(e){ out.innerHTML=`<div class="warn">${capFor(e&&e.code)}</div>`; }
  finally{ if(go) go.disabled=false; }
}

/* ---------- الشفهي ---------- */
function cbOralList(B){
  const S=cbP(), OE=[...new Set(CB_ORAL.map(o=>o[0]))].sort((x,y)=>{ const k=e=>{ const m=String(e).split('/'); return (+m[0])*10+(+(m[1]||1)); }; return k(y)-k(x); }); window.CB_OE=OE.includes(window.CB_OE)?CB_OE:OE[0];
  B.innerHTML=`<div class="why">🎤 الممتحن يقرأ السؤال بصوته، وأنت تجيب بالمايك أو بالكتابة.</div>
  <div class="cbrow"><button class="btn" id="cbFull">🎤 مقابلة كاملة</button><button class="btn sec" id="cbRnd">🎲 عنصر عشوائي</button></div>
  <div class="small" style="margin:8px 0 4px"><b>🖼️ عناصر حقيقية من امتحانات سابقة</b></div>
  <div class="cbeds">${OE.map(e=>`<button class="chip ${e===CB_OE?'on':''}" data-oe="${e}">${e}</button>`).join('')}</div>
  <div class="cboral cbl">${CB_ORAL.map((o,i)=>[o,i]).filter(([o])=>o[0]===CB_OE).map(([o,i])=>{ const d=S.o.find(x=>x.i===i); return `<button class="card rowcard" data-o="${i}"><span class="rc-i">🖼️</span><span class="rc-t"><b class="pt">${esc(o[2])}</b><small>العنصر ${o[1]}${d?` · ${d.n.toFixed(1)}/5`:''}</small></span><span class="arr">‹</span></button>`; }).join('')}</div>`;
  const pick=k=>{ const a=CB_ORAL.map((_,i)=>i).sort(()=>Math.random()-0.5); return a.slice(0,k); };
  $('#cbFull').onclick=()=>cbOral(pick(3),true); $('#cbRnd').onclick=()=>cbOral(pick(1),false);
  B.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>cbOral([+b.dataset.o],false));
  B.querySelectorAll('[data-oe]').forEach(b=>b.onclick=()=>{ window.CB_OE=b.dataset.oe; cbOralList(B); });
}
function cbOral(eps,full){
  const steps=[]; if(full){ const P=CB_ORAL0.slice(1).sort(()=>Math.random()-0.5); [CB_ORAL0[0],P[0],P[1]].forEach(q=>steps.push({q})); }
  eps.forEach(i=>{ const o=CB_ORAL[i]; steps.push({ep:i}); steps.push({q:'De que trata o material?',i}); o[3].slice(0,full?4:5).forEach(q=>steps.push({q,i})); });
  const box=subPage(full?'🎤 مقابلة كاملة':'🎤 المقابلة','celpe'), log=[]; let k=0, hide=false;
  const draw=()=>{
    const st=steps[k]; if(!st) return cbOralEnd(box,log,eps,full);
    if(st.ep!=null){ const o=CB_ORAL[st.ep], ed=CB_ED[o[0]]||{}; let s=60;
      box.innerHTML=`<div class="card center"><div class="small">العنصر المحفّز · ${o[0]} · رقم ${o[1]}</div><b class="pt" style="font-size:1.25rem">${esc(o[2])}</b>
        ${ed.ep?`<a class="btn wide" href="${cbUrl(ed.ep)}" target="_blank" rel="noopener" style="margin:8px 0">🖼️ افتح العنصر رقم ${o[1]} من الأرشيف</a>`:''}
        <div class="small">انظر إلى الصورة واقرأ النص في صمت. لديك دقيقة واحدة.</div><div class="mscore" id="cbS">1:00</div></div>
        <button class="btn wide" id="cbNx">جاهز ⟵</button><div class="small center">${k+1} / ${steps.length}</div>`;
      const t=setInterval(()=>{ const e=$('#cbS'); if(!e){ clearInterval(t); return; } s--; e.textContent=`0:${String(Math.max(0,s)).padStart(2,'0')}`; if(s<=0) clearInterval(t); },1000);
      $('#cbNx').onclick=()=>{ clearInterval(t); k++; draw(); }; return; }
    let ans='';
    box.innerHTML=`<div class="card center cbq"><div class="small">🧑‍🏫 الممتحن${st.i!=null?' · '+esc(CB_ORAL[st.i][2]):''}</div>
      <div class="pt cbqt ${hide?'cbhid':''}" id="cbQ">${esc(st.q)}</div><div class="cbrow" style="justify-content:center"><button class="say" id="cbSay">🔊</button><button class="btn sec sm" id="cbHide">${hide?'👁️ أظهر السؤال':'🙈 أخفِ السؤال'}</button></div></div>
      ${micSupported()?`<button class="btn mic wide" id="cbMic">🎙️ أجب بصوتك</button>`:''}
      <textarea class="wi" dir="ltr" id="cbAns" style="min-height:80px" placeholder="إجابتك تظهر هنا، ويمكنك الكتابة أيضًا…"></textarea>
      <div class="small center" id="cbAuto" style="min-height:22px;margin-top:4px"></div>
      <div class="cbrow"><button class="btn" id="cbNx">التالي ⟵</button><button class="btn sec sm" id="cbAt">${window.CB_AUTO!==false?'📞 تلقائي: يعمل':'📞 تلقائي: متوقف'}</button><span class="small">${k+1} / ${steps.length}</span></div>`;
    const ta0=$('#cbAns'), auto=window.CB_AUTO!==false&&micSupported(); let cd=null;
    const nextNow=()=>{ clearInterval(cd); const b=$('#cbNx'); if(b) b.click(); };
    const autoNext=()=>{ if(!auto) return; let n=3; const st2=$('#cbAuto'); if(!st2) return; st2.innerHTML=`⏭ التالي بعد <b id="cbCd">${n}</b> · <button class="link" id="cbMore">🎙️ أكمل إجابتي</button>`; cd=setInterval(()=>{ n--; const e=$('#cbCd'); if(!e){ clearInterval(cd); return; } e.textContent=n; if(n<=0) nextNow(); },1000); $('#cbMore').onclick=()=>{ clearInterval(cd); st2.textContent=''; listenNow(); }; };
    const listenNow=()=>{ const m=$('#cbMic'); if(!m||m.disabled) return; m.click(); };
    window.__cbAfter=a=>{ if(a) autoNext(); };
    sayThen(st.q,typeof rateVal==='function'?rateVal():1,()=>{ if(auto&&$('#cbQ')===document.getElementById('cbQ')&&document.body.contains(ta0)) setTimeout(listenNow,200); });
    $('#cbSay').onclick=()=>speak(st.q);
    $('#cbHide').onclick=()=>{ hide=!hide; $('#cbQ').classList.toggle('cbhid',hide); $('#cbHide').textContent=hide?'👁️ أظهر السؤال':'🙈 أخفِ السؤال'; };
    const ta=$('#cbAns'), m=$('#cbMic');
    if(m) m.onclick=()=>{ m.disabled=true; m.textContent='🎙️ تكلّم الآن…'; listenPt((a,err)=>{ m.disabled=false; m.textContent='🎙️ أكمل إجابتك'; if(a&&a[0]){ ta.value=(ta.value?ta.value+' ':'')+a[0]; window.__cbAfter&&window.__cbAfter(1); } else toastMini(micErrText(err)); }); };
    $('#cbAt').onclick=()=>{ window.CB_AUTO=window.CB_AUTO===false; $('#cbAt').textContent=window.CB_AUTO!==false?'📞 تلقائي: يعمل':'📞 تلقائي: متوقف'; clearInterval(cd); };
    $('#cbNx').onclick=()=>{ clearInterval(cd); ans=ta.value.trim(); log.push({q:st.q,a:ans||'(sem resposta)'}); k++; draw(); };
  };
  draw();
}
async function cbOralEnd(box,log,eps,full){
  box.innerHTML='<div class="card center">🧑‍🏫 الممتحن يكتب تقييمه…</div>';
  const sample=await getSample(); const answered=log.filter(x=>x.a!=='(sem resposta)').length;
  if(!sample||!answered){ box.innerHTML=`<div class="card center"><b>انتهت المقابلة 👏</b><p class="small">${answered?'المعلم الذكي غير متاح الآن للتقييم.':'لم تسجّل أي إجابة.'}</p></div><button class="btn wide" id="cbBk">رجوع</button>`; $('#cbBk').onclick=()=>celpePage('o'); return; }
  try{
    const r=await sample.json(`You are a Celpe-Bras oral examiner (Avaliador). Evaluate this interview of an Arabic speaker. Answers are speech-to-text transcripts, so ignore punctuation and do NOT judge pronunciation.
${log.map((x,i)=>`Q${i+1}: ${x.q}\nA${i+1}: ${x.a}`).join('\n').slice(0,6000)}
Criteria: comprehension of questions, interaction (developing answers, giving opinions and examples), fluency/length, vocabulary, grammar.
Return JSON: {"nota":0-5 one decimal,"forte_ar":["2 strengths, simple Modern Standard Arabic"],"melhorar_ar":["3 things to improve, simple Modern Standard Arabic"],"frases":[{"sua":"a sentence the student said","melhor":"a better pt-BR version"}] (max 4),"dica_ar":"one key tip, simple Modern Standard Arabic"}`, true);
    const n=Math.max(0,Math.min(5,+r.nota||0)), lv=cbLv(n), S=cbP();
    eps.forEach(i=>{ const o=S.o.find(x=>x.i===i); if(o){ o.n=Math.max(o.n,n); o.t=Date.now(); } else S.o.push({i,n,t:Date.now()}); }); S.oh=(S.oh||[]).concat([{n,t:Date.now(),f:full?1:0}]).slice(-30); persist();
    box.innerHTML=`<div class="micres ${n>=3.51?'good':n>=2?'mid':'bad'}"><div class="mscore">${n.toFixed(1)}<small>/5</small></div><div><b>${lv.ar}</b> <span class="pt small">${lv.pt}</span><div class="small">${esc(r.dica_ar||'')}</div></div></div>
      <div class="card"><b>👍 نقاط قوتك</b><ul>${(r.forte_ar||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>📈 لتتحسن</b><ul>${(r.melhorar_ar||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
      ${(r.frases||[]).length?`<details class="card cbd" open><summary><b>✏️ قلها أفضل</b></summary>${r.frases.map(f=>`<div class="cbfr"><div class="pt small">❌ ${esc(f.sua)}</div><div class="pt">✅ ${esc(f.melhor)} <button class="say" data-say="${esc(f.melhor)}">🔊</button></div></div>`).join('')}</details>`:''}
      <div class="small">⚠️ التقييم من النص المكتوب لكلامك، فلا يقيس النطق.</div><button class="btn wide" id="cbBk">🎤 مقابلة أخرى</button>`;
    $('#cbBk').onclick=()=>celpePage('o');
  }catch(e){ box.innerHTML=`<div class="warn">${capFor(e&&e.code)}</div><button class="btn wide" id="cbBk">رجوع</button>`; $('#cbBk').onclick=()=>celpePage('o'); }
}

/* ---------- سجلّي ---------- */
function cbMe(B){
  const S=cbP(), W=Object.entries(S.w).sort((a,b)=>(b[1].t||0)-(a[1].t||0)), O=S.oh||[];
  const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
  const wa=avg(W.slice(0,8).map(([,v])=>v.last)), oa=avg(O.slice(-5).map(x=>x.n)), all=wa!=null&&oa!=null?(wa+oa)/2:(wa!=null?wa:oa);
  const lv=all!=null?cbLv(all):null;
  B.innerHTML=`<div class="card center"><div class="small">مستواك المتوقع الآن</div>${lv?`<div class="mscore">${all.toFixed(1)}<small>/5</small></div><b>${lv.ar}</b> <span class="pt small">${lv.pt}</span>`:'<b>لا توجد نتائج بعد</b>'}
    <div class="cbrow" style="justify-content:center;margin-top:6px"><span class="chip">✍️ الكتابة: ${wa!=null?wa.toFixed(1):'—'}</span><span class="chip">🎤 الشفهي: ${oa!=null?oa.toFixed(1):'—'}</span></div>
    ${wa!=null&&oa==null?'<div class="small">جرّب المقابلة أيضًا، فالمستوى النهائي يحتاج الجزأين.</div>':oa!=null&&wa==null?'<div class="small">جرّب مهمة كتابة أيضًا، فالمستوى النهائي يحتاج الجزأين.</div>':''}</div>
  ${W.length?`<div class="small" style="margin:8px 0 4px"><b>✍️ آخر مهام الكتابة</b></div>`+W.slice(0,8).map(([id,v])=>`<div class="card rowcard"><span class="rc-i">📝</span><span class="rc-t"><b class="pt">${esc(v.title||id)}</b><small>آخر درجة ${v.last.toFixed(1)} · أفضل ${v.best.toFixed(1)} · ${v.n} محاولة</small></span></div>`).join(''):''}
  ${O.length?`<div class="small" style="margin:8px 0 4px"><b>🎤 المقابلات: ${O.length}</b> — آخر درجة ${O[O.length-1].n.toFixed(1)}</div>`:''}`;
}

/* ---------- 🔔 تنبيه موسم التسجيل ----------
   التسجيل يفتح عادة مرتين في السنة: أواخر فبراير وأواخر يوليو (2026: 24/02 و27/07). التواريخ الدقيقة يعلنها Inep في كل دورة،
   لذلك الرسالة تقول «عادةً» وتطلب التأكد من الموقع الرسمي. يعمل تلقائيًا لمن جرّب مهمة أو مقابلة، ويمكن إيقافه. */
function cbRemOn(){ const S=cbP(); if(S.rem!=null) return !!S.rem; return Object.keys(S.w).length>0||(S.oh||[]).length>0; }
function cbRemDates(now){ const y=new Date(now).getFullYear(), L=[]; [y,y+1].forEach(Y=>{ L.push(new Date(Y,1,18,10,30).getTime()); L.push(new Date(Y,6,20,10,30).getTime()); }); return L.filter(t=>t>now).slice(0,2); }
(function(){ if(typeof nqBuild!=='function') return; const base=nqBuild;
  nqBuild=function(now){ const out=base(now); try{ now=now||Date.now(); const cfg=nqCfg(); if(cfg.on===false||!cbRemOn()) return out;
    cbRemDates(now).forEach(at=>out.push({at,t:'🏛️ موسم تسجيل Celpe-Bras اقترب',b:'التسجيل يفتح عادةً في هذه الأيام ولمدة أسبوعين تقريبًا. تأكد من الموعد في موقع Inep، وتدرّب على مهمة اليوم.',img:'yara_teach',ic:''}));
    out.sort((a,b)=>a.at-b.at); }catch(e){} return out; }; })();
