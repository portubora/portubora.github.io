/* ui-review.js — الاستماع والمراجعة (جزء من app.js سابقًا) */
/* ================= LISTENING STORY & SHADOWING ================= */
const lineMs=t=>900+String(t).length*80;
let PLAYT=null; window.addEventListener('hashchange',()=>{ clearTimeout(PLAYT); });
function playLines(lines, onLine, onEnd){
  clearTimeout(PLAYT); let k=0;
  const stepf=()=>{ if(k>=lines.length){ onEnd&&onEnd(); return; } onLine(k); speak(lines[k]); PLAYT=setTimeout(()=>{ k++; stepf(); }, lineMs(lines[k])); };
  stepf();
  return ()=>{ clearTimeout(PLAYT); };
}
function storyStep(box, n, next, whyHtml, nextBtn, bindPrev){
  const s=storyOf(n); let showTr=false, stop=null;
  const draw=()=>{
    box.innerHTML=`<div class="stitle">🎧 حوار: ${esc(s.t)}</div>${whyHtml}
    <div class="row2" style="margin:6px 0"><button class="btn" id="pAll">▶️ اسمع الحوار كله</button><button class="btn sec" id="tTr">${showTr?'🙈 أخفِ الترجمة':'👁️ أظهر الترجمة'}</button></div>
    <div class="dlg">${s.l.map(([who,pt,ar],i)=>`<div class="bub ${i%2?'b2':'b1'}" id="bl${i}"><div class="who">${esc(who)}</div><div class="bpt"><button class="say" data-say="${esc(pt)}">🔊</button><span class="pt">${esc(pt)}</span></div>${showTr?`<div class="bar">${esc(ar)}</div>`:''}</div>`).join('')}</div>
    ${nextBtn('فهمت الحوار، هيا إلى الأسئلة ←')}`;
    bindPrev();
    $('#tTr').onclick=()=>{ if(stop) stop(); showTr=!showTr; draw(); };
    $('#pAll').onclick=()=>{ if(stop) stop(); stop=playLines(s.l.map(x=>x[1]), k=>{ box.querySelectorAll('.bub').forEach(b=>b.classList.remove('now')); const b=$('#bl'+k); if(b){ b.classList.add('now'); b.scrollIntoView({block:'nearest',behavior:'smooth'}); } }, ()=>box.querySelectorAll('.bub').forEach(b=>b.classList.remove('now'))); };
    $('#nx').onclick=()=>{ if(stop) stop(); quiz(); };
  };
  const quiz=()=>{
    const comp=s.q.map(q=>({...q, q:'🎧 '+q.q, noSrs:1}));
    const sq=storyQs(n), dict=[...shuffle(sq.filter(q=>q.order)).slice(0,2), ...shuffle(sq.filter(q=>q.write)).slice(0,2)];
    box.innerHTML=`<div class="stitle">❓ أسئلة على الحوار</div><div class="why">💡 أجب مما سمعته. إذا لم تتذكر، ارجع بزر «→ السابق» في الأسفل واسمع مرة أخرى. وفي النهاية ستكتب جملة من الحوار بعد أن تسمعها (إملاء) — اضغط 🐢 إذا أردت أن تسمعها أبطأ.</div><button class="link" id="pv2" style="margin:0 0 6px">→ ارجع واسمع الحوار مرة أخرى</button><div id="pl"></div>`;
    $('#pv2').onclick=draw;
    player($('#pl'), [...comp, ...dict], {xp:10, onDone:r=>{ $('#pv2').remove(); $('#pl').innerHTML=`<div class="done-box">✅ فهمت ${r.right} من ${r.total}</div>`; box.insertAdjacentHTML('beforeend', nextBtn()); bindPrev(); $('#nx').onclick=next; }});
  };
  draw();
}
function shadowSet(n){
  const s=storyOf(n);
  if(s) return s.l.map(x=>({p:x[1],m:x[2]})).filter(x=>x.p.split(' ').length>=2).slice(0,6);
  return shuffle(wordsOf(n).filter(w=>w.p.split(' ').length>=3 && w.p.split(' ').length<=9 && !/[\/…]/.test(w.p))).slice(0,5);
}
function shadowStep(box, set, next, whyHtml, nextBtn, bindPrev){
  let k=0;
  const draw=()=>{
    if(k>=set.length){ box.innerHTML=`<div class="center"><div class="bigemo">🗣️</div><h2>أحسنت! أنهيت التظليل</h2><p>كرر هذا التمرين كل يوم 5 دقائق، وسيتغير نطقك خلال أسابيع.</p></div>${nextBtn()}`; bindPrev(); $('#nx').onclick=next; return; }
    const w=set[k]; let reps=0;
    box.innerHTML=`<div class="stitle">🗣️ قلّد النطق · جملة ${k+1} من ${set.length}</div>${whyHtml}
    <div class="qcard center"><div class="pt fcw" style="font-size:22px">${esc(w.p)}</div><div class="small" style="margin:6px 0">${esc(w.m)}</div>
    <div class="sayrow"><button class="say huge" data-say="${esc(WA(w.p))}">🔊</button><button class="say slow" data-slow="${esc(WA(w.p))}">🐢</button></div>
    <div class="reps" id="reps">${'<i></i>'.repeat(3)}</div>
    <div class="small">1) اسمع 🔊 &nbsp; 2) كرر بصوت عالٍ &nbsp; 3) اضغط «كررتها»</div>${typeof micWidget==='function'?micWidget(w.p):''}</div>
    <div class="qbar"><div class="row2"><button class="btn sec" id="rp" style="flex:0 0 40%">كررتها ✓</button><button class="btn" id="sn">الجملة التالية ←</button></div></div>`;
    setTimeout(()=>speak(w.p),250);
    $('#rp').onclick=()=>{ reps++; const r=$('#reps').children; if(r[reps-1]) r[reps-1].classList.add('on'); sfxOk(); setTimeout(()=>speak(w.p),300); };
    $('#sn').onclick=()=>{ k++; draw(); };
  };
  draw();
}
function shadowPage(){
  const pool=[]; Object.keys(done).forEach(n=>pool.push(...shadowSet(+n)));
  needAudio(Math.max(0,maxDone()));
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🗣️ تدريب التظليل</div></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go('review');
  const box=$('#stp');
  if(!pool.length){ box.innerHTML=`<div class="center"><div class="bigemo">📚</div><h2>أنهِ أول درس أولًا</h2><button class="btn wide" onclick="location.hash='lesson-0'">ابدأ الدرس 0</button></div>`; return; }
  shadowStep(box, shuffle(pool).slice(0,8), ()=>go('review'), `<div class="why">🗣️ جمل من الدروس التي أنهيتها. اسمع وكرر فورًا بصوت عالٍ بنفس النغمة. 5 دقائق كل يوم تُحدث فرقًا كبيرًا في النطق.</div>`, l=>`<div class="qbar"><button class="btn wide" id="nx">${l||'انتهيت ←'}</button></div>`, ()=>{});
}
/* ================= درس المراجعة الشاملة بعد كل وحدة ================= */
function pendingRev(p){ return null; /* المنهج الجديد له امتحانات وحدات وامتحانات شاملة ومراجعة مفاجئة؛ لا نفرض درس مراجعة يقطع الطريق */ p=p||curP(); const nx=nextLesson(p), allDone=nx===LAST&&p.done[LAST]; for(let ui=UNITS.length-1;ui>=1;ui--){ const [ua,ub]=UNITS[ui]; if(ub<nx||allDone){ let ok=true; for(let k=ua;k<=ub;k++) if(!p.done[k]){ ok=false; break; } if(!ok) return null; return (p.rev&&p.rev[ui])?null:ui; } } return null; }
/* ================= REVIEW TAB & PLAY ================= */
function listenPage(){
  const ls=Object.keys(done).map(Number).filter(n=>storyOf(n)).sort((a,b)=>a-b);
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🎧 حوارات الاستماع</div></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go('review');
  const box=$('#stp');
  /* حوارات المنهج الجديد: كل درس أنهيته وفيه حوار */
  let NL=[]; try{ if(typeof ncFlat==='function'){ const F=ncFlat(), D=ncDone(); NL=F.map((l,i)=>({l,i})).filter(({l,i})=>D[i]&&typeof l.dlg==='function'); } }catch(e){}
  const ncOpen=(k)=>{ const {l}=NL[k]; let D=null; try{ D=l.dlg(); }catch(e){} if(!D) return; window.scrollTo(0,0);
    ncDialog(box, D, ()=>{ const pl=document.createElement('div'); pl.className='ncq'; box.innerHTML=''; box.appendChild(pl);
      player(pl, D.qs(), {record:false, xp:0, nc:1, onDone:()=>list()}); }); };
  const list=()=>{ box.innerHTML=`<div class="why">🎧 كل حوار من درس أنهيته. اسمعه مرة أخرى بدون ترجمة: إذا فهمته كله، فأتقنت الدرس. وكلما سمعت أكثر، تعتاد أذنك على سرعة الكلام البرازيلي.</div>${NL.map(({l,i},k)=>`<button class="card rowcard" data-nd="${k}"><span class="rc-i">🎧</span><span class="rc-t"><b>${esc(l.t)}</b><small>${esc(l.unit||'')}</small></span><span class="arr">‹</span></button>`).join('')}${ls.length?ls.map(n=>`<button class="card rowcard" data-st="${n}"><span class="rc-i">🎧</span><span class="rc-t"><b>${esc(storyOf(n).t)}</b><small>من الدرس ${n}</small></span><span class="arr">‹</span></button>`).join(''):(NL.length?'':'<div class="center"><div class="bigemo">📚</div><h2>أنهِ درسًا فيه حوار أولًا</h2></div>')}`;
    box.querySelectorAll('[data-nd]').forEach(b=>b.onclick=()=>ncOpen(+b.dataset.nd));
    box.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{ const n=+b.dataset.st; needAudio(n); storyStep(box, n, list, '', l=>`<div class="qbar"><button class="btn wide" id="nx">${l||'رجوع للقائمة ←'}</button></div>`, ()=>{}); }); };
  list();
}

/* ================= درس المراجعة الشاملة بعد كل وحدة ================= */
function reviewTab(){
  const due=Math.min(dueCount(),30);
  shell('review','المراجعة',`
  <button class="card rowcard big" data-p="daily"><span class="rc-i">📅</span><span class="rc-t"><b>مراجعة اليوم الذكية</b><small>${due?due+' سؤالًا مستحقًا اليوم':'الكلمات التي تحتاج مراجعة'}</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="dialogue"><span class="rc-i">🎭</span><span class="rc-t"><b>اختبار كلمات وجمل الحوارات</b><small>مسار مستقل: 25 سؤالًا متنوعًا دون أسئلة الدروس</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="dialogue-daily"><span class="rc-i">📗</span><span class="rc-t"><b>مراجعة الحوارات المستحقة</b><small>كلمات وجمل الحوارات فقط</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="cards"><span class="rc-i">🃏</span><span class="rc-t"><b>بطاقات سريعة</b><small>15 كلمة مما تعلمته</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="big"><span class="rc-i">🔁</span><span class="rc-t"><b>مراجعة شاملة</b><small>25 سؤالًا من كل الدروس التي أنهيتها</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="listen"><span class="rc-i">🎧</span><span class="rc-t"><b>حوارات الاستماع</b><small>اسمع حوارات الدروس مرة أخرى بدون ترجمة</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="shadow"><span class="rc-i">🗣️</span><span class="rc-t"><b>التظليل وتقييم النطق 🎙️</b><small>اسمع وكرر وقيّم نطقك بالميكروفون</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" data-p="mistakes"><span class="rc-i">❗</span><span class="rc-t"><b>راجع أخطاءك</b><small>${wrongCount()} سؤال أخطأت فيها</small></span><span class="arr">‹</span></button>
  <button class="card rowcard" onclick="location.hash='tools'"><span class="rc-i">🧰</span><span class="rc-t"><b>كل الأدوات والتمارين</b><small>اختبارات، قراءة، كتابة، قواعد، أفعال، ركن العرب…</small></span><span class="arr">‹</span></button>
  <div class="card small">💡 المراجعة الذكية تحسب متى تحتاج كل كلمة إلى مراجعة: ما تخطئ فيه يتراجع خطوة واحدة ويعود غدًا، وما تعرفه يبتعد تدريجيًا (يومين ← 4 ← أسبوع ← أسبوعين ← شهر ← شهرين).</div>`);
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>go('play-'+b.dataset.p));
}
function playPage(kind){
  if(kind==='shadow') return shadowPage();
  if(kind==='listen') return listenPage();
  needAudio(Math.max(0,maxDone()));
  const titles={quick:'⚡ دقيقتان فقط',daily:'📅 مراجعة اليوم',big:'🔁 مراجعة شاملة',mistakes:'❗ أخطاؤك',cards:'🃏 بطاقات سريعة',dialogue:'🎭 اختبار الحوارات', 'dialogue-daily':'📗 مراجعة الحوارات'};
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">${titles[kind]}</div></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go(kind==='quick'?'home':'review');
  const box=$('#stp'), back=()=>go(kind==='quick'?'home':'review');
  const whyP={dialogue:'🎭 اختبار مستقل لكلمات وجمل حواراتك، دون تغيير نتائج الدروس.', 'dialogue-daily':'📗 مراجعة كلمات وجمل الحوارات المستحقة فقط.',quick:'⚡ خمسة أسئلة فقط من أهم ما تحتاج مراجعته الآن. مناسبة لو وقتك ضيق.',daily:'💡 هذه الأسئلة اختيرت حسب كل كلمة تحتاج مراجعة اليوم. كلما أجبت صحيحًا تبتعد الكلمة، وإذا أخطأت تعود إليك غدًا.',big:'💡 أسئلة عشوائية من كل الدروس التي أنهيتها، لكي تتأكد أنه لم يُنسَ شيء.',mistakes:'💡 هذه الأسئلة التي أخطأت فيها من قبل. كل سؤال تجيب عنه صحيحًا مرتين يخرج من القائمة.',cards:'💡 بطاقات من الكلمات التي تعلمتها. حاول أن تتذكر المعنى قبل أن تقلب البطاقة.'};
  box.insertAdjacentHTML('afterbegin', `<div class="why">${whyP[kind]||''}</div>`);
  if(maxDone()<0 && kind!=='dialogue' && kind!=='dialogue-daily'){ box.innerHTML=`<div class="center"><div class="bigemo">📚</div><h2>أنهِ أول درس أولًا</h2><button class="btn wide" onclick="location.hash='lesson-0'">ابدأ الدرس 0</button></div>`; return; }
  if(kind==='cards'){ const pool=[]; Object.keys(done).forEach(n=>pool.push(...wordsOf(+n))); pool.push(...(curP().myWords||[]).map(w=>({p:w.p,m:w.m,r:w.r||''}))); flashStep(box, shuffle(pool).slice(0,15), back, `<div class="why">${whyP.cards}</div>`); return; }
  let qs = kind==='dialogue'?dialogueExamQuestions(25):kind==='dialogue-daily'?dialogueExamQuestions(30,true):kind==='quick'?(()=>{ const d=buildDaily(); return d.length>=5?d.slice(0,5):[...d,...buildBig(5-d.length)]; })(): kind==='daily'?buildDaily(): kind==='big'?buildBig(25) : shuffle(Object.keys(wrong).filter(k=>/^L\d/.test(k)).map(k=>ALLQ()[k]).filter(Boolean)).slice(0,30);
  if(!qs.length){ box.innerHTML=`<div class="center"><div class="bigemo">🎉</div><h2>${kind==='mistakes'?'لا توجد أخطاء!':'لا يوجد شيء مستحق الآن'}</h2><button class="btn wide" id="bk">رجوع</button></div>`; $('#bk').onclick=back; return; }
  const pb=document.createElement('div'); box.appendChild(pb);
  player(pb, qs, {xp:5, sessionId:`review:${kind}`, onDone:r=>{ sfxWin(); box.innerHTML=`<div class="center result"><div class="confetti">${'<i></i>'.repeat(18)}</div><div class="bigemo">🎯</div><h2>${r.right} من ${r.total}</h2><p>اليوم أجبت عن ${todayCount()} سؤال من هدف ${curP().goal||30}.</p><button class="btn wide" id="ag">مراجعة أخرى</button><button class="btn sec wide" id="bk" style="margin-top:8px">رجوع</button></div>`; $('#ag').onclick=()=>playPage(kind); $('#bk').onclick=back; }});
}

/* 🃏 بطاقات الكلمات (تُستعمل في المراجعة) */
function flashStep(box, cards, next, whyHtml){ whyHtml=whyHtml||'';
  let q=[...cards], k=0, seen=0;
  const draw=()=>{
    if(!q.length){ box.innerHTML=`<div class="center"><div class="bigemo">🃏</div><h2>أنهيت البطاقات</h2></div><div class="qbar"><button class="btn wide" id="nx">التالي ←</button></div>`; $('#nx').onclick=next; return; }
    const w=q[0];
    box.innerHTML=`<div class="stitle">🃏 بطاقات</div>${whyHtml}<div class="fc" id="fc"><div class="fi"><div class="ff"><div class="pt fcw">${esc(WA(w.p))}</div><button class="say huge" data-say="${esc(WA(w.p))}">🔊</button></div><div class="fb2">${wimg(w.p,"wimg fcimg")}<div class="pt fcw small2">${esc(WA(w.p))}</div><div class="r">${esc(w.r)}</div><div class="fcm">${esc(w.m)}</div><button class="say" data-say="${esc(WA(w.p))}" style="margin-top:10px">🔊</button></div></div></div>
    <div class="small center" style="margin:6px 0">فاضل ${q.length} · <button class="link" id="fFlip" style="margin:0">🔄 اقلب البطاقة</button></div>
    <div class="fcb"><button class="btn bad wide" id="fNo">✗ لا أعرفها</button><button class="btn wide" id="fYes">✓ أعرفها</button></div>`;
    setTimeout(()=>speak(w.p),200);
    const fc=$('#fc'); fc.onclick=e=>{ if(e.target.closest('.say')) return; fc.classList.toggle('flip'); };
    const yes=()=>{ q.shift(); seen++; sfxOk(); draw(); }, no=()=>{ q.push(q.shift()); fc.classList.add('flip'); setTimeout(draw,700); };
    $('#fYes').onclick=yes; $('#fNo').onclick=no; $('#fFlip').onclick=()=>fc.classList.toggle('flip');
    let sx=null; fc.addEventListener('touchstart',e=>{ sx=e.touches[0].clientX; },{passive:true}); fc.addEventListener('touchend',e=>{ if(sx===null) return; const dx=e.changedTouches[0].clientX-sx; if(dx>70) yes(); else if(dx<-70) no(); sx=null; });
  };
  draw();
}
