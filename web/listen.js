/* listen.js — 🎧 الاستماع والفهم (على طريقة الآيلتس)
   • في الوحدة: خطوة اختيارية قبل امتحان الوحدة — نص قصير و3 أسئلة، و«🔁 نص جديد» بلا حد.
   • في الركن: نصوص أطول وأسرع وأسئلة أكثر، ومحفوظة عند المتعلم.
   مصادر النص: (1) مكتوب يدويًا لأول مرة في الوحدة (LIS_HAND) (2) المعلم الذكي (3) مولّد داخلي من جمل المنهج.
   القاعدة: لا كلمة لم يتعلمها المتعلم — كل نص من المعلم الذكي يُفحص كلمةً كلمة قبل أن يظهر. */
const LIS_NAMES=new Set(['ahmed','lisa','pedro','maria','ana','joão','sara','karim','thiago','yara','lia','são','paulo','rio','brasil','egito']);
const LIS_TF=['صح','خطأ','غير مذكور'];
// A literal sentence may express the same fact as another wording in the recording.
// Do not mark a paraphrase as 'not mentioned'.
function lisFactKey(s){
 const n=String(s||'').normalize('NFC').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[؟?!.,،؛«»]/g,' ').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ').trim();
 const x=n.replace(/^انا (?:اسمي |اسمي هو |هو )?احمد$/,'هوية احمد').replace(/^اسمي (?:هو )?احمد$/,'هوية احمد');
 return x;
}
function lisFactAppears(s,lines){const key=lisFactKey(s);return lines.some(l=>lisFactKey(l.ar||l[1])===key);}

let LIS_KC={};
function lisTok(s){ return String(s).toLowerCase().replace(/[^a-zà-ÿç\s'-]/g,' ').split(/[\s]+/).map(t=>t.replace(/^[-']+|[-']+$/g,'')).filter(Boolean); }
function lisKnown(u){ if(LIS_KC[u]) return LIS_KC[u]; const S=new Set(); try{ ncFlat().forEach(l=>{ if(l.ui<=u) (l.items||[]).forEach(it=>lisTok(it.p).forEach(t=>S.add(t))); }); }catch(e){} return LIS_KC[u]=S; }
function lisUnknown(lines,u){ const K=lisKnown(u), bad=new Set(); lines.forEach(l=>lisTok(l.pt).forEach(t=>{ if(!K.has(t)&&!LIS_NAMES.has(t)) bad.add(t); })); return [...bad]; }
function lisUnitNow(){ let m=0; try{ m=Math.max(0,maxDone()); }catch(e){} return m; }
/* ——— الأسئلة ——— */
function lisQs(T,n){
  const L=T.lines, qs=[], R=a=>shuffle(a.slice()), K=lisKnown(T.u||0), stop=new Set(['o','a','os','as','e','de','do','da','em','no','na','um','uma','é','eu','ele','ela','você','se','me','que','não','sim','com']);
  (T.tf||[]).forEach(([s,c],k)=>{
    // Generated 'not mentioned' question may accidentally paraphrase a sentence actually heard.
    if(T.src==='gen'&&c===2&&lisFactAppears(s,L))c=0;
    qs.push({key:'LS'+k+'t',noSrs:1,q:`🎧 وفقًا للتسجيل، هل العبارة صحيحة أم خطأ أم لم تُذكر؟ «${esc(s)}»`,a:LIS_TF.slice(),c,tf:1});
  });
  (T.mc||[]).forEach((m,k)=>qs.push({key:'LS'+k+'q', noSrs:1, q:esc(m.q), a:m.a.slice(), c:m.c}));
  R(L.map((l,i)=>[l,i])).slice(0,3).forEach(([l,i])=>{ const ws=lisTok(l.pt).filter(t=>t.length>2&&!stop.has(t)&&!LIS_NAMES.has(t)); if(!ws.length) return; const w=R(ws)[0];
    const ok=t=>t!==w&&t.length>2&&!stop.has(t)&&!LIS_NAMES.has(t), pool=[...new Set(R(L.flatMap(x=>lisTok(x.pt)).filter(ok)).concat(R([...K].filter(ok))))].slice(0,2), a=R([w,...pool]);
    const re=new RegExp('(^|[^a-zà-ÿç])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=[^a-zà-ÿç]|$)','i'), s=l.pt.replace(re,'$1____');
    qs.push({key:'LS'+i+'g', noSrs:1, q:`🎧 اسمع الجملة واختر الكلمة الناقصة:<div class="pt" dir="ltr" style="margin-top:4px">${esc(s)}</div>`, say:l.pt, a, c:a.indexOf(w)}); });
  R(L.map((l,i)=>[l,i])).slice(0,2).forEach(([l,i])=>{ const o=R(L.filter(x=>x!==l)).slice(0,2).map(x=>x.ar); if(o.length<2) return; const a=R([l.ar,...o]); qs.push({key:'LS'+i+'m', noSrs:1, q:'🎧 ما معنى الجملة التي تسمعها؟', say:l.pt, a, c:a.indexOf(l.ar)}); });
  const first=qs.filter(q=>/[tq]$/.test(q.key)), rest=R(qs.filter(q=>!/[tq]$/.test(q.key)));
  const nf=n<=3?2:Math.min(5,first.length); return [...R(first).slice(0,nf), ...rest].slice(0,n);
}
/* ——— المولّد الداخلي: جمل كاملة من المنهج نفسه ——— */
function lisGen(u,deep){
  const F=ncFlat(), pool=[]; F.forEach(l=>{ if(l.ui>u||l.rev||l.all) return; (l.items||[]).forEach(it=>{ if(/\s/.test(it.p.trim())&&it.p.split(' ').length>=3&&it.m) pool.push({pt:it.p.replace(/\s*\?$/,'?'),ar:String(it.m).replace(/\s*\(.*?\)\s*/g,' ').trim(),ui:l.ui}); }); });
  if(pool.length<4) return null; /* قبل الوحدة 6 لا توجد جمل كافية */
  const recent=pool.filter(x=>x.ui>=u-3), n=deep?7:4, pick=[]; shuffle(recent.length>=n?recent:pool).forEach(x=>{ if(pick.length<n&&!pick.some(y=>y.pt===x.pt)) pick.push(x); });
  if(pick.length<n) shuffle(pool).forEach(x=>{ if(pick.length<n&&!pick.some(y=>y.pt===x.pt)) pick.push(x); });
  // Exclude facts that are already heard, including simple Arabic paraphrases.
  const used=new Set(pick.map(x=>lisFactKey(x.ar)));
  const others=shuffle(pool.filter(x=>!pick.includes(x)&&!used.has(lisFactKey(x.ar)))).filter((x,j,a)=>a.findIndex(y=>lisFactKey(y.ar)===lisFactKey(x.ar))===j).slice(0,2);
  const tf=[[pick[0].ar,0],[pick[1].ar,0]].concat(others.map(x=>[x.ar,2]));
  return {t:'جمل من دروسك', u, src:'gen', lines:pick.map(x=>({pt:x.pt,ar:x.ar,who:''})), tf:shuffle(tf).slice(0,deep?4:2)};
}
/* ——— المعلم الذكي ——— */
const LIS_TOP=['في السوق','في البيت','في العمل','مع العائلة','في المطعم','في الشارع','رسالة صوتية على واتساب','في المدرسة','في السفر','مع الجيران','في المخبز','في المستشفى','يوم في حياة شخص'];
async function lisAI(u,deep,bad){
  const sample=await getSample(); if(!sample) throw {code:'noai'};
  const words=[...lisKnown(u)].join(', '), topic=LIS_TOP[Math.floor(Math.random()*LIS_TOP.length)], dlg=Math.random()<.5;
  const n=deep?(u<40?6:u<96?8:10):(u<20?4:5);
  const pr=`You write a short Brazilian Portuguese LISTENING text for an Arabic-speaking learner (level unit ${u+1} of 180).
STRICT RULE: use ONLY these Portuguese words, in exactly these forms (no other word, no other verb form): ${words}.
Allowed names: Ahmed, Lisa, Pedro, Maria, Ana.${bad&&bad.length?`\nDo NOT use these words (not allowed): ${bad.join(', ')}.`:''}
Topic: ${topic}. Form: ${dlg?'a dialogue between A and B':'one person talking (monologue or voice message)'}. Exactly ${n} short sentences, natural Brazilian Portuguese, coherent story.
Then write ${deep?4:2} true/false/not-given statements and ${deep?2:1} multiple-choice question about the meaning, all in simple Modern Standard Arabic (no dialect).
Return JSON: {"title":"Arabic title","lines":[{"who":"A|B|","pt":"...","ar":"Arabic translation"}],"tf":[{"s":"Arabic statement","c":0}],"mc":[{"q":"Arabic question","a":["opt","opt","opt"],"c":0}]}  (tf c: 0=true,1=false,2=not given)`;
  const j=await sample.json(pr);
  const lines=(j.lines||[]).filter(l=>l&&l.pt&&l.ar).map(l=>({pt:String(l.pt).trim(),ar:String(l.ar).trim(),who:/^[AB]$/.test(l.who)?l.who:''}));
  if(lines.length<3) throw {code:'ai_err'};
  return {t:String(j.title||'نص جديد').slice(0,40), u, src:'ai', lines, tf:(j.tf||[]).filter(x=>x&&x.s&&[0,1,2].includes(+x.c)).map(x=>[String(x.s),+x.c]).slice(0,4), mc:(j.mc||[]).filter(m=>m&&m.q&&Array.isArray(m.a)&&m.a.length>=2&&m.a[+m.c]!=null).map(m=>({q:String(m.q),a:m.a.map(String).slice(0,4),c:+m.c})).slice(0,2)};
}
async function lisNew(u,deep,status){
  status&&status('⏳ المعلم يكتب لك نصًا جديدًا من كلماتك فقط…');
  let bad=[];
  let last=null;
  for(let a=0;a<3;a++){ const T=await lisAI(u,deep,bad); const un=lisUnknown(T.lines,u); if(!un.length) return T; last=T; bad=bad.concat(un); status&&status('🔍 وجدنا كلمة لم تتعلمها بعد — نكتب نصًا آخر…'); }
  /* بعد 3 محاولات: نحذف الجمل التي فيها كلمات جديدة، ونولّد الأسئلة من الباقي */
  if(last){ const K=lisKnown(u), ok=last.lines.filter(l=>lisTok(l.pt).every(t=>K.has(t)||LIS_NAMES.has(t))); if(ok.length>=3) return Object.assign(last,{lines:ok,tf:[],mc:[]}); }
  throw {code:'unknown_words'};
}
/* ——— تخزين ——— */
function lisSave(T){ const p=curP(); p.lis=p.lis||[]; if(!T.id){ T.id='L'+Date.now(); T.ts=Date.now(); p.lis.unshift(T); p.lis=p.lis.slice(0,40); persist(); } return T; }
/* ——— التشغيل ——— */
function lisSpeakAll(lines, onLine, onEnd, slow){ if(!slow) return playLines(lines.map(l=>l.pt), onLine, onEnd);
  clearTimeout(PLAYT); let k=0; const st=()=>{ if(k>=lines.length){ onEnd&&onEnd(); return; } onLine(k); speak(lines[k].pt,null,true); PLAYT=setTimeout(()=>{ k++; st(); }, lineMs(lines[k].pt)*1.7); }; st(); return ()=>clearTimeout(PLAYT); }
function lisRun(box, T, o){ o=o||{}; const nQ=o.deep?8:3; let plays=0, stop=null;
  const who=l=>l.who?`<b style="color:${l.who==='A'?'#0b7a45':l.who==='B'?'#1d3f8f':'#b45309'}">${l.who==='A'?'🧑':l.who==='B'?'👩':'🧔'}</b> `:'';
  const step1=()=>{ const qs=lisQs(T,nQ); T._qs=qs;
    box.innerHTML=`<div class="card"><div class="stitle">🎧 ${esc(T.t)}</div><div class="small">📝 اقرأ الأسئلة أولًا، ثم اسمع وانتبه لها:</div><ol style="margin:6px 0 0;padding-right:18px;line-height:1.8">${qs.filter(q=>!q.say).map(q=>`<li class="small">${q.q.replace(/<[^>]+>/g,'')}</li>`).join('')||'<li class="small">ستسمع النص ثم تجيب عن أسئلة الفهم.</li>'}</ol></div>
      ${typeof nativeTts==='function'&&IS_APP&&!nativeTts()?`<div class="warn small" style="margin-top:8px">🔈 جهازك ليس فيه صوت برتغالي كامل، فقد تسمع بعض الكلمات فقط. لتسمع النصوص كاملة: ثبّت «Speech Services by Google» ثم اختر البرتغالية (البرازيل). <button class="link" onclick="openExt('https://play.google.com/store/apps/details?id=com.google.android.tts')">فتح المتجر</button></div>`:''}
      <div class="center" style="margin:10px 0"><button class="say huge" id="lP" style="width:72px;height:72px;font-size:1.8rem">▶️</button><div class="small" id="lC">اضغط لتسمع (بدون النص)</div><button class="link" id="lS" style="margin-top:4px">🐢 استمع ببطء</button></div>
      <button class="btn wide" id="lGo" disabled>أجب عن الأسئلة ←</button>`;
    const play=slow=>{ if(stop) stop(); plays++; $('#lC').textContent='🎧 يستمع… (المرة '+plays+')'; stop=lisSpeakAll(T.lines,()=>{},()=>{ $('#lC').textContent='انتهى. يمكنك أن تسمع مرة أخرى.'; $('#lGo').disabled=false; },slow); setTimeout(()=>{ const g=$('#lGo'); if(g) g.disabled=false; },2500); };
    $('#lP').onclick=()=>play(false); $('#lS').onclick=()=>play(true); $('#lGo').onclick=()=>{ if(stop) stop(); step2(); }; };
  const step2=()=>{ const pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, T._qs, {xp:5, onDone:r=>{ T.best=Math.max(T.best||0,Math.round(r.right/r.total*100)); try{ persist(); }catch(e){} o.onScore&&o.onScore(r); step3(r); }}); };
  const step3=r=>{ let tr=false;
    const draw=()=>{ box.innerHTML=`<div class="lisres"><b>${r.right/r.total>=.75?'🎧 أحسنت':'💪 جيد'}: ${r.right} من ${r.total}</b>${o.back?`<button class="link" id="lB">${o.backT||'رجوع'} ←</button>`:''}</div>
      <div class="card lisbox"><div class="lishd"><b>📄 النص</b><button class="pchip" id="lK">▶️ اسمع</button><button class="pchip" id="lT">${tr?'🙈 الترجمة':'👁️ الترجمة'}</button></div>
      <div class="readtxt" id="lX">${T.lines.map((l,k)=>`<p id="lx${k}">${who(l)}<span class="pt" dir="ltr">${esc(l.pt)}</span>${tr?`<br><small>${esc(l.ar)}</small>`:''}</p>`).join('')}</div></div>
      <div class="qbar"><div class="row2"><button class="btn" id="lN">🔁 نص جديد</button><button class="btn sec" id="lE">🎙️ كرّر بعده</button></div></div>`;
      try{ linkify($('#lX')); }catch(e){}
      $('#lT').onclick=()=>{ tr=!tr; draw(); };
      $('#lK').onclick=()=>{ if(stop) stop(); stop=lisSpeakAll(T.lines,k=>{ box.querySelectorAll('#lX p').forEach(x=>x.classList.remove('now')); const e=$('#lx'+k); if(e) e.classList.add('now'); },()=>box.querySelectorAll('#lX p').forEach(x=>x.classList.remove('now'))); };
      $('#lN').onclick=()=>{ if(stop) stop(); o.onNew&&o.onNew(); };
      $('#lE').onclick=()=>{ if(stop) stop(); const pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl); const ls=shuffle(T.lines.slice()).slice(0,o.deep?4:2);
        player(pl, ls.map((l,k)=>({key:'LSE'+k, noSrs:1, speak:1, q:'🎙️ اسمع ثم انطق بالبرتغالية', say:l.pt, ans:l.pt, hint:l.ar})), {xp:3, onDone:()=>draw()}); };
      const b=$('#lB'); if(b) b.onclick=()=>{ if(stop) stop(); o.back(); }; };
    draw(); };
  step1();
}
/* مصدر النص: يدوي ← المعلم الذكي ← المولّد الداخلي، مع رسالة عند انتهاء الرصيد */
async function lisFetch(box,u,deep,firstHand,go2){
  if(firstHand&&LIS_HAND[u]){ const H=LIS_HAND[u]; return go2({t:H.t,u,src:'hand',lines:H.lines.map(([pt,ar,who])=>({pt,ar,who})),tf:H.tf}); }
  const st=t=>{ box.innerHTML=`<div class="center" style="padding:40px 0"><div class="bigemo">🎧</div><p>${t}</p></div>`; };
  try{ const T=await lisNew(u,deep,st); go2(lisSave(T)); }
  catch(e){ const code=e&&e.code, off=!navigator.onLine||code==='network'||code==='noai';
    const G=lisGen(u,deep);
    if(code==='quota'||code==='quota_all'){ box.innerHTML=`<div class="card center"><div class="bigemo">🔑</div><b>انتهى رصيدك اليومي من النصوص الجديدة</b><p class="small">يمكنك إضافة مفتاحك المجاني لتحصل على المزيد الآن، أو المحاولة غدًا، أو المتابعة بنصوص من جمل دروسك.</p>
        <button class="btn wide" onclick="go('gemkey')">🔑 أضف مفتاحك</button>${G?'<button class="btn sec wide" id="lG" style="margin-top:8px">🎧 تابع بنصوص البرنامج</button>':''}<button class="btn sec wide" id="lR" style="margin-top:8px">🔄 حاول لاحقًا</button></div>`;
      const g=$('#lG'); if(g) g.onclick=()=>go2(G); $('#lR').onclick=()=>history.back(); return; }
    if(G){ go2(G); if(off) toastMini('بدون إنترنت: نص من جمل دروسك'); return; }
    box.innerHTML=u<5?`<div class="card center"><div class="bigemo">🌱</div><p>نصوص الاستماع تبدأ بعد الوحدة 6، عندما تعرف كلمات تكفي لتكوين جمل.</p><button class="btn wide" onclick="history.back()">رجوع</button></div>`:`<div class="card center"><p>${off?'تحتاج اتصالًا بالإنترنت لنص جديد.':'تعذّر تجهيز نص الآن. حاول مرة أخرى.'}</p><button class="btn wide" id="lR2">🔄 حاول مرة أخرى</button><button class="btn sec wide" style="margin-top:8px" onclick="history.back()">رجوع</button></div>`;
    const r2=$('#lR2'); if(r2) r2.onclick=()=>lisFetch(box,u,deep,false,go2); }
}
/* 🎧 في الوحدة (قبل الامتحان) */
function lisUnitPage(u){ needAudio(u); const box=subPage('🎧 اسمع وافهم','lesson-'+u); let first=true;
  const run=()=>{ lisFetch(box,u,false,first,T=>{ first=false; lisRun(box,T,{onNew:run, back:()=>{ location.hash='lesson-'+u; }, backT:'🏆 إلى امتحان الوحدة'}); }); };
  run(); }
/* 🎧 الركن: أعمق */
function lisCorner(){ needAudio(0); const box=subPage('🎧 الاستماع والفهم','tools'), p=curP(), own=ownerBypass(), u=own&&p.lisOwnU!=null?p.lisOwnU:lisUnitNow(), L=(p.lis||[]);
  box.innerHTML=`<div class="why">🎧 مثل اختبارات الآيلتس: تقرأ الأسئلة، تسمع النص بدون كتابة، تجيب، ثم ترى النص وتكرر بعده. كل النصوص من كلمات تعلمتها فقط، وتصعب مع تقدّمك.</div>
    ${own?`<div class="small">🔐 المدير: اختر مستوى النص (كلمات حتى الوحدة):</div><select class="wi" id="lcU" style="margin:4px 0 8px">${Array.from({length:180},(_,k)=>`<option value="${k}" ${k===u?'selected':''}>الوحدة ${k+1}</option>`).join('')}</select>`:''}
    <button class="btn wide" id="lcN">🎧 نص جديد (${u<40?'A1':u<76?'A2':u<96?'B1':'B1+'})</button>
    ${L.length?`<div class="small" style="margin:12px 0 4px"><b>📚 نصوصك السابقة</b> — الأسئلة تتغيّر كل مرة</div>`+L.slice(0,15).map((T,k)=>`<button class="card rowcard" data-lc="${k}"><span class="rc-i">🎧</span><span class="rc-t"><b>${esc(T.t)}</b><small>${T.best!=null?'أفضل نتيجة '+T.best+'%':'لم تجب بعد'}</small></span><span class="arr">‹</span></button>`).join(''):''}`;
  const open=T=>lisRun(box,T,{deep:true,onNew:()=>lisCorner2(box), back:()=>lisCorner(), backT:'📚 كل النصوص'});
  const sel=$('#lcU'); if(sel) sel.onchange=()=>{ p.lisOwnU=+sel.value; persist(); lisCorner(); };
  $('#lcN').onclick=()=>lisCorner2(box);
  box.querySelectorAll('[data-lc]').forEach(b=>b.onclick=()=>open(L[+b.dataset.lc]));
  window.lisCorner2=bx=>lisFetch(bx,u,true,false,T=>open(T)); }
