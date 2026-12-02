/* ui-lesson.js — صفحة الدرس والأجزاء (جزء من app.js سابقًا) */
/* ================= LESSON (stepper) ================= */
function sectionsOf(d){
  const secs=[]; let cur={title:null, items:[]};
  d.body.forEach(it=>{ if(it[0]==='h'){ if(cur.items.length||cur.title) secs.push(cur); cur={title:it[1], items:[]}; } else cur.items.push(it); });
  if(cur.items.length||cur.title) secs.push(cur);
  return secs;
}
function renderItem([type,c]){
  if(type==='html') return `<div class="html">${c}</div>`;
  if(type==='words') return `<div class="words">${c.map(row=>{ const [p,r,m]=(typeof wfxFix==='function')?wfxFix(row[0],row[1],row[2]):row; return `<div class="w"><button class="say" data-say="${esc(WA(p))}">🔊</button>${wimg(p)}<div class="txt"><div class="p pt">${esc(WA(p))}</div><div class="r">${esc(r)}</div><div class="m">${esc(m)}</div></div>${typeof wfxBtn==='function'&&IS_APP?wfxBtn(p):''}</div>`; }).join('')}</div>`;
  if(type==='tip') return `<div class="tip">${c}</div>`;
  if(type==='warn') return `<div class="warn">${c}</div>`;
  if(type==='table') return `<div class="tbl"><table>${c.map((r,i)=>`<tr>${r.map(x=>i===0?`<th>${x}</th>`:`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  if(type==='alpha') return `<div class="alpha">${c.map(([L,nm,ar,ex,exAr,m])=>`<div class="al"><button class="L" data-say="${esc(nm)}">${L}${L.toLowerCase()}</button><div><div class="nm">«${ar}»</div><div class="ex"><span class="s" data-say="${esc(ex)}">${esc(ex)}</span> ${exAr} · ${m}</div></div></div>`).join('')}</div>`;
  if(type==='syl') return c.map(([lb,arr])=>`<div class="sylrow"><span class="lb">${lb}</span>${arr.map(([sy,ar])=>`<button class="sy" data-say="${esc(sy)}"><b>${sy}</b><small>${ar}</small></button>`).join('')}</div>`).join('');
  if(type==='game-letter') return `<div class="game"><b>🔤 لعبة الحروف:</b> اسمع اسم الحرف واختاره<div id="gl"></div></div>`;
  if(type==='game-spell') return `<div class="game"><b>✍️ لعبة الإملاء:</b> اسمع الكلمة متهجية واكتبها<div id="gs"></div></div>`;
  return '';
}
function matchSet(n){ const ws=shuffle(wordsOf(n).filter(w=>w.p.length<=24 && w.m.length<=28)); const out=[]; const sm=new Set(),sp=new Set(); for(const w of ws){ if(sm.has(w.m)||sp.has(w.p)) continue; sm.add(w.m); sp.add(w.p); out.push(w); if(out.length>=5) break; } return out; }
function orderSet(n){ const c=shuffle(wordsOf(n).filter(w=>{ const k=w.p.replace(/[?!.,]/g,'').split(/\s+/); return k.length>=3&&k.length<=7&&!/[\/…]/.test(w.p); })); return c[0]||null; }

let LS=null;
/* بنقسم الشرح لصفحات (كل صفحة ≤ 12 كلمة) وبنجمع الصفحات في «أجزاء» قصيرة، وبعد كل جزء تمرين 10+ أسئلة */
function studyChunks(d){
  const out=[];
  sectionsOf(d).forEach(s=>{
    const words=s.items.filter(x=>x[0]==='words').flatMap(x=>x[1]);
    if(words.length<=12){ out.push({title:s.title, items:s.items, wc:words.length}); return; }
    const fw=s.items.findIndex(x=>x[0]==='words'), lw=s.items.length-1-[...s.items].reverse().findIndex(x=>x[0]==='words');
    const pre=s.items.slice(0,fw).filter(x=>x[0]!=='words'), mid=s.items.slice(fw,lw+1).filter(x=>x[0]!=='words'), post=s.items.slice(lw+1);
    const k=Math.ceil(words.length/10), per=Math.ceil(words.length/k);
    for(let j=0;j<k;j++){ const ws=words.slice(j*per,(j+1)*per); const items=[...(j===0?pre:[]),['words',ws],...(j===k-1?[...mid,...post]:[])];
      out.push({title:s.title?(s.title+(j?` (تكملة ${j})`:'')):(j?`تكملة ${j}`:null), items, wc:ws.length}); }
  });
  return out;
}
function lessonParts(d){
  const ch=studyChunks(d), parts=[]; let cur=[], wc=0;
  ch.forEach((c,i)=>{ cur.push(c); wc+=c.wc; const heavy=c.items.some(x=>/^(alpha|syl|game-letter|game-spell|table)$/.test(x[0]));
    if(wc>=8 || cur.length>=2 && (wc>=4||heavy) || cur.length>=3){ parts.push(cur); cur=[]; wc=0; } });
  if(cur.length){ if(parts.length && wc<4 && cur.length===1 && parts[parts.length-1].length<3) parts[parts.length-1].push(...cur); else parts.push(cur); }
  return parts;
}
/* dev13: teach before testing. Only the current and earlier presented vocabulary
   can enter a practice; new material from later sections must not leak in. */
function learnedPartWords(n, through){
  const words=new Set();
  partsOf(n).slice(0,Math.max(0,through)).forEach(pt=>pt.forEach(c=>
    c.items.filter(x=>x[0]==='words').forEach(x=>x[1].forEach(w=>words.add(w[0])))));
  return words;
}
function taughtQuestion(q, words){
  if(q.match) return q.match.every(pair=>words.has(pair[0]));
  if(q.wp) return words.has(q.wp);
  // Story and authored end-of-lesson questions are reserved for the final exam.
  return false;
}
function earlierLessonQuestions(n){
  const result=[];
  for(let k=n-1;k>=0 && result.length<240;k--){
    // Only material in completed previous lessons can fill a sparse part.
    if(!curP().done[k]) continue;
    result.push(...poolOf(k).filter(q=>q.wp||/^L\d+q\d+$/.test(q.key)));
  }
  return result;
}
/* Lesson 8 introduces ser/estar/ter in a conjugation table before its example
   phrases. Test the table itself rather than testing verbs from a later section. */
function taughtConjugationQs(n, through){
  if(n!==8)return [];
  const tables=partsOf(n).slice(0,through).flatMap(part=>part.flatMap(chunk=>
    chunk.items.filter(x=>x[0]==='table').map(x=>x[1])));
  const out=[];
  tables.forEach((rows,ti)=>{
    if(!Array.isArray(rows)||rows.length<3||!Array.isArray(rows[0]))return;
    const subjects=rows.slice(1).filter(x=>Array.isArray(x)&&x.length>1),headers=rows[0];
    for(let j=1;j<headers.length;j++){
      const forms=subjects.map(r=>String(r[j]||'').trim()).filter(Boolean);
      for(let i=0;i<subjects.length;i++){
        const subj=String(subjects[i][0]||'').trim(),form=String(subjects[i][j]||'').trim();
        if(!subj||!form)continue;
        const distract=shuffle([...new Set([...forms, ...subjects.flatMap(r=>r.slice(1).map(v=>String(v).trim()))])].filter(v=>v!==form)).slice(0,3);
        if(distract.length<2)continue;
        const opts=shuffle([form,...distract]);
        out.push({key:`L${n}G${ti}_${j}_${i}`,src:n,noSrs:1,q:`🧩 مع ${esc(subj)}، ما صيغة الفعل ${esc(headers[j])}؟`,a:opts,c:opts.indexOf(form)});
      }
    }
  });
  return out;
}
function practiceQs(n, W, prevW){
  const pool=poolOf(n), used=new Set(), out=[];
  const seen=new Set([...W,...prevW]);
  const relevant=pool.filter(q=>taughtQuestion(q,seen));
  const by=new Map();
  relevant.filter(q=>q.wp&&W.has(q.wp)).forEach(q=>{if(!by.has(q.wp))by.set(q.wp,[]);by.get(q.wp).push(q);});
  const lists=[...by.values()].map(shuffle);
  let r=0; while(out.length<20 && lists.some(l=>l.length)){
    const l=lists[r%lists.length];if(l.length){const q=l.shift();if(!used.has(q.key)){used.add(q.key);out.push(q);}}r++;
  }
  // Use already-taught words and previously completed lessons, never future words.
  for(const source of [relevant,earlierLessonQuestions(n)]){
    for(const q of shuffle(source)){if(out.length>=20)break;if(!used.has(q.key)){used.add(q.key);out.push(q);}}
  }
  if(out.length<18 && n>0){
    for(const q of shuffle(foundationQs(1))){if(out.length>=18)break;if(!used.has(q.key)){used.add(q.key);out.push(q);}}
  }
  if(out.length<18 && n===0){
    shuffle(ALPHA).slice(0,Math.max(0,18-out.length)).forEach(L=>{
      const o=shuffle([L,...shuffle(ALPHA.filter(x=>x!==L)).slice(0,3)]);
      out.push({key:'L0a'+L[0],noSrs:1,q:'🎧 اسمع اسم الحرف واختاره',say:L[1],a:o.map(x=>x[0]),c:o.indexOf(L)});
    });
  }
  const grammar=taughtConjugationQs(n,Math.max(1,partsOf(n).findIndex(pt=>pt.some(c=>c.items.some(x=>x[0]==='table')))+1));
  if(W.size===0 && grammar.length){
    const fresh=shuffle(grammar).slice(0,Math.min(12,grammar.length));
    out.splice(0,out.length,...fresh,...out.filter(q=>!fresh.some(x=>x.key===q.key)).slice(0,Math.max(0,20-fresh.length)));
  }
  return out;
}
const PART_L='أبجدهوزحطي';
const PARTS_C={};
function partsOf(n){ if(PARTS_C[n]) return PARTS_C[n]; const d=getDay(n); return PARTS_C[n]=d?lessonParts(d):[]; }
function partTitle(n,k){ const pt=partsOf(n)[k-1]; const t=pt&&pt.map(c=>c.title).find(Boolean); return t?String(t).replace(/<[^>]+>/g,''):`الجزء ${k}`; }
function partDone(n,k,p){ p=p||curP(); return !!(p.done[n] || (p.parts&&p.parts[n]&&p.parts[n][k])); }
let SEQ=null;
function seqOf(n,k){ if(!SEQ){ SEQ={}; let s=0; for(let i=0;i<=LAST;i++){ if(!getDay(i)) continue; const P=partsOf(i).length; if(P>1) for(let j=1;j<=P;j++) SEQ[i+'-'+j]=++s; else SEQ[i+'-0']=++s; } } return SEQ[n+'-'+(k||0)]||n; }
function partTitlesClean(n){
  const P=partsOf(n).length, out=[]; let base=getDay(n).t;
  for(let j=1;j<=P;j++){
    let t=partTitle(n,j).replace(/\s*\(تكملة\s*\d+\)\s*/g,' ').replace(/^\s*\d+\)\s*/,'').replace(/\s+/g,' ').trim();
    const gen=/^(تكملة\s*\d*|الجزء\s*\d+|أمثلة|جمل|مراجعة|تمرين)$/.test(t);
    if(gen){ t=/^(أمثلة|جمل)$/.test(t)? `${base} — ${t}` : base; }
    else { if(!/[؀-ۿ]/.test(t)) t=getDay(n).t+': '+t; base=t; }
    out.push(t);
  }
  return out;
}
function lname(n,k){ if(!k) return getDay(n).t; const T=partTitlesClean(n), t=T[k-1], same=T.filter(x=>x===t).length; if(same<2) return t; const idx=T.slice(0,k).filter(x=>x===t).length; return `${t} (${idx} من ${same})`; }
/* رقم موحّد في كل البرنامج: رقم الوحدة كما في طريق الدروس (يبدأ من 1). للعرض فقط — لا يُخزَّن به شيء */
function lnum(n,k){ return n+1; }
function firstOpenPart(n){ const P=partsOf(n).length; for(let k=1;k<=P;k++) if(!partDone(n,k)) return k; return 1; }
function lessonPage(n, k){
  const d=getDay(n); if(!d) return go('path');
  needAudio(n);
  const parts=partsOf(n), P=parts.length, split=P>1;
  if(split && !k) k=firstOpenPart(n);
  if(!split) k=0;
  const steps=[], seen=new Set();
  const addPart=(pt,kk)=>{ const W=new Set(); pt.forEach((c,j)=>{ steps.push({type:'sec', s:c, part:kk, parts:P, page:j+1, pages:pt.length}); c.items.filter(x=>x[0]==='words').forEach(x=>x[1].forEach(w=>W.add(w[0]))); });
    steps.push({type:'practice', part:kk, parts:P, W:[...W], prev:[...seen]}); W.forEach(w=>seen.add(w)); return W; };
  const tail=()=>{ if(storyOf(n)) steps.push({type:'story'}); const ws=wordsOf(n);
    if(ws.length>=4) steps.push({type:'flash'}); if(matchSet(n).length>=4) steps.push({type:'match'}); if(orderSet(n)) steps.push({type:'order'}); if(shadowSet(n).length>=3) steps.push({type:'shadow'});
    steps.push({type:'quiz'}); steps.push({type:'result'}); };
  if(!split){
    if(n>0) steps.push({type:'review'});
    steps.push({type:'intro', parts:P});
    parts.forEach((pt,kk)=>addPart(pt,kk+1));
    tail();
  } else {
    for(let j=1;j<k;j++) partsOf(n)[j-1].forEach(c=>c.items.filter(x=>x[0]==='words').forEach(x=>x[1].forEach(w=>seen.add(w[0]))));
    if(n>0 || k>1) steps.push({type:'review', k, prevW:[...seen]});
    steps.push({type:'pintro', k, parts:P});
    const W=addPart(parts[k-1], k);
    steps.push({type:'pquiz', k, parts:P, W:[...W]});
    if(k===P) tail(); else steps.push({type:'presult', k, parts:P});
  }
  LS={n, k, d, steps, i:0, xp0:curP().xp||0, quizRes:null, pq:null, sec:0};
  const p=curP(), rs=p.resume;
  if(rs && rs.n===n && (rs.k||0)===k && rs.i>1 && rs.i<steps.length-1){
    const st=steps[rs.i], where=split?`الوحدة ${lnum(n,k)}: ${lname(n,k)}`:(st.part?`الجزء ${st.part} من ${st.parts}`:'');
    confirmBox(`📌 كنت متوقفًا في ${where?'<b>'+where+'</b>':'هذا الدرس'} (الخطوة ${rs.i+1} من ${steps.length}).<br>هل تكمل من مكانك؟<br><small>إذا اخترت «لا» ستبدأ من الأول.</small>`).then(y=>{ if(y) LS.i=Math.min(rs.i, steps.length-2); else { if(p.quizSession && p.quizSession.id.startsWith(`lesson:${n}:${k||0}:`)) delete p.quizSession; delete p.resume; persist(); } renderStep(); });
    return;
  }
  renderStep();
}
function partReviewQs(n, k, prevW){
  const out=[], used=new Set(), W=new Set(prevW||[]);
  const take=(src,c)=>{ for(const q of shuffle(src)){ if(c<=0) break; if(!used.has(q.key)){ used.add(q.key); out.push(q); c--; } } };
  if(k>1) take(poolOf(n).filter(q=>q.wp && W.has(q.wp) && !q.match), 8);
  if(n>0) buildReview(n, k>1?7:15).forEach(q=>{ if(!used.has(q.key)){ used.add(q.key); out.push(q); } });
  const course=shuffle(out).slice(0, Math.max(12, out.length>15?15:out.length));
  return course;
}
/* Foundational Lesson 0 has no vocab rows. Build real varied letter / accent / syllable questions,
   instead of reusing the same eight unrelated course questions for every part. */
function foundationQs(k){
  const out=[];
  const p=partsOf(0)[Math.max(0,(k||1)-1)]||[];
  const all=p.flatMap(c=>c.items||[]);
  const alpha=all.filter(x=>x[0]==='alpha').flatMap(x=>x[1]||[]);
  const syl=all.filter(x=>x[0]==='syl').flatMap(x=>x[1]||[]).flatMap(group=>Array.isArray(group[1])?group[1]:[]);
  const rows=all.filter(x=>x[0]==='table').flatMap(x=>(x[1]||[]).slice(1)).filter(row=>Array.isArray(row)&&row.length>=3);
  const letters=alpha.length?alpha:ALPHA;
  // Alphabet can recur in subsequent parts as spaced revision, but question formats vary.
  for(let i=0;i<letters.length;i++){
    const L=letters[i], seenNames=new Set([L[2]]), other=shuffle(letters.filter((_,j)=>j!==i)).filter(x=>{if(seenNames.has(x[2]))return false;seenNames.add(x[2]);return true;}), options=shuffle([L,...other.slice(0,3)]);
    out.push({key:`L0l${100+k*100+i}`,src:0,say:L[1],q:'🎧 اسمع اسم الحرف ثم اختره',a:options.map(x=>x[0]),c:options.indexOf(L)});
    out.push({key:`L0r${100+k*100+i}`,src:0,q:`اختر النطق العربي لاسم الحرف <b>${esc(L[0])}</b>`,a:options.map(x=>x[2]),c:options.indexOf(L)});
    out.push({key:`L0d${100+k*100+i}`,src:0,write:1,say:L[1],q:'🎧✍️ اسمع واكتب الحرف اللاتيني',ans:L[0]});
  }
  for(let i=0;i<syl.length;i++){
    const L=syl[i];if(!Array.isArray(L)||!L[0])continue;
    const other=syl.filter(x=>Array.isArray(x)&&x[0]!==L[0]);
    if(other.length<3)continue;
    const options=shuffle([L,...shuffle(other).slice(0,3)]);
    out.push({key:`L0m${500+k*100+i}`,src:0,say:L[0],q:'🎧 اسمع المقطع واختر كتابته',a:options.map(x=>x[0]),c:options.indexOf(L)});
    out.push({key:`L0w${500+k*100+i}`,src:0,write:1,say:L[0],q:'🎧✍️ اسمع واكتب المقطع',ans:L[0]});
  }
  for(let i=0;i<rows.length;i++){
    const L=rows[i], other=rows.filter((_,j)=>j!==i);
    if(other.length<2)continue;
    const options=shuffle([L,...shuffle(other).slice(0,3)]);
    out.push({key:`L0m${700+k*100+i}`,src:0,q:`ما وظيفة العلامة: ${esc(String(L[0]).replace(/<[^>]*>/g,''))}؟`,a:options.map(x=>String(x[2]).replace(/<[^>]*>/g,'')),c:options.indexOf(L)});
  }
  return shuffle(out);
}
/* dev13: an assessment cannot ask for a word from a future lesson section.
   Practice can still revisit a word through multiple different formats. */
function partQuizQs(n, W, k){
  const studied=learnedPartWords(n,k||1), pool=poolOf(n);
  const current=pool.filter(q=>taughtQuestion(q,studied));
  const previous=earlierLessonQuestions(n);
  let source=n===0?[...foundationQs(k||1),...current]:[...current,...previous];
  // Opening a locked lesson is optional: still show a valid remedial quiz
  // rather than an empty question player when no prerequisites are completed.
  if(source.length<20 && n>0) source=[...source,...foundationQs(1)];
  let selected=mixQs(source,20);
  const grammar=taughtConjugationQs(n,k||1);
  if(grammar.length){
    const fixed=shuffle(grammar).slice(0,Math.min(12,grammar.length));
    selected=shuffle([...fixed,...selected.filter(q=>!fixed.some(x=>x.key===q.key)).slice(0,20-fixed.length)]);
  }
  return selected;
}
function renderStep(){
  const {n,d,steps,i}=LS, st=steps[i], col=lvColor(n), pct=Math.round(i/(steps.length-1)*100);
  { const p=curP(); if(st.type==='result') delete p.resume; else if(i>0) p.resume={n, k:LS.k||0, i, ts:Date.now(), part:st.part||null, parts:st.parts||null}; persist(); }
  shell('', '', `<div class="lsbar" style="--c:${col}"><div class="pbar"><i style="width:${pct}%"></i></div><span class="small">${i+1}/${steps.length}</span><button class="x" id="lsX" title="خروج من الدرس">✕</button></div><div id="stp" class="stp"></div>`, {full:true});
  $('#lsX').onclick=async()=>{ if(i===0||st.type==='result'||await confirmBox('هل تريد أن تخرج من الدرس؟ ستعود إلى قائمة الدروس، والدرس سيُحسب عندما تكمله حتى النهاية.')) go('path'); };
  const prev=()=>{ if(LS.i>0){ LS.i--; renderStep(); } };
  const lb=$('#lsBack'); if(lb) lb.onclick=prev;
  const box=$('#stp'), next=()=>{ LS.i++; renderStep(); };
  box.classList.toggle('quiz-step', ['review','practice','pquiz','quiz'].includes(st.type));
  const nextBtn=(label)=>`<div class="qbar"><div class="row2">${i>0?`<button class="btn sec" id="pv" style="flex:0 0 32%">→ السابق</button>`:''}<button class="btn" id="nx">${label||'التالي ←'}</button></div></div>`;
  const why=(t)=>box.classList.contains('quiz-step')?`<details class="why quiz-why"><summary>💡 تعليمات التدريب</summary><div class="why-body">${t}</div></details>`:`<div class="why">${t}</div>`;
  const bindPrev=()=>{ const p=$('#pv'); if(p) p.onclick=prev; };
  if(st.type==='review'){
    box.innerHTML=`<div class="stitle">🔁 مراجعة سريعة قبل الدرس</div>${why('💡 <b>لماذا هذه الخطوة؟</b> نراجع ما تعلمته في الدروس السابقة وكذلك مفردات «كلماتي» الخاصة بك؛ الكلمات التي تخطئ فيها تعود للمراجعة.')}<div id="pl"></div><button class="link" id="skip">تخطّي المراجعة ←</button>`;
    $('#skip').onclick=next;
    player($('#pl'), st.k?partReviewQs(n, st.k, st.prevW):buildReview(n, n<4?15:20), {xp:5, onDone:(r)=>{ $('#pl').innerHTML=`<div class="done-box">✅ أنهيت المراجعة: ${r.right}/${r.total}</div>`; $('#skip').remove(); box.insertAdjacentHTML('beforeend', nextBtn('هيا إلى الدرس الجديد ←')); $('#nx').onclick=next; bindPrev(); }});
  } else if(st.type==='intro'){
    const names={review:'🔁 مراجعة ما سبق',sec:'📖 شرح',practice:'✍️ تمرين',story:'🎧 حوار استماع',shadow:'🗣️ قلّد النطق',flash:'🃏 بطاقات',match:'🔗 توصيل',order:'🧩 ترتيب جملة',quiz:'📝 اختبار الدرس'};
    const nsec=steps.filter(s=>s.type==='sec').length;
    const road=[]; steps.forEach(s=>{ if(s.type==='intro'||s.type==='result'||s.type==='sec') return; if(s.type==='practice'){ road.push('part'+s.part); return; } road.push(s.type); });
    names.part=''; for(let k=1;k<=st.parts;k++) names['part'+k]=`📖 الجزء ${k}: شرح + ✍️ تمرين (حتى 20 سؤالًا)`;
    box.innerHTML=`<div class="intro" style="--c:${col}"><div class="badge-l">الوحدة ${lnum(n,0)} · ${LVR[levelOf(n)][2]} ${LVR[levelOf(n)][3]}</div><h1>${esc(d.t)}</h1><div class="goal">🎯 <b>ماذا ستتعلم:</b> ${d.goal}</div>
    <div class="road"><b>🗺️ خطوات الدرس:</b>${road.map((t,k)=>`<div class="rs"><span class="rn">${k+1}</span>${names[t]}</div>`).join('')}</div>
    <div class="small">⏱️ كل جزء حوالي 10 دقائق. <b>مكانك يُحفظ تلقائيًا</b>: إذا أغلقت التطبيق أو خرجت بعد أي جزء، ستكمل من مكانك. تستطيع أن ترجع لأي خطوة بزر «→ السابق».</div>
    <button class="link" onclick="noteSheet(${n},0)">💬 لديك سؤال؟ ركن المتعلمين لهذا الدرس</button></div>${nextBtn('هيا نبدأ ←')}`;
    $('#nx').onclick=next; bindPrev();
  } else if(st.type==='pintro'){
    const K=st.k, L=PART_L[K-1], pt=partsOf(n)[K-1], wc=pt.reduce((s,c)=>s+c.wc,0), tits=pt.map(c=>c.title).filter(Boolean);
    const road=['🔁 مراجعة على الدروس السابقة','📖 الشرح'+(wc?` (${wc} كلمة جديدة)`:''),'✍️ تمرين (حتى 20 سؤالًا متنوعة)','📝 اختبار الجزء (حتى 20 سؤالًا: استماع، اختيار، كتابة، ترتيب، نطق) — النجاح 75%'].concat(K===st.parts?['🎧 الحوار والبطاقات والتمارين','🏁 الاختبار الشامل على الدرس كله']:[]);
    box.innerHTML=`<div class="intro" style="--c:${col}"><div class="badge-l">الوحدة ${lnum(n,K)} · ${LVR[levelOf(n)][2]} ${LVR[levelOf(n)][3]}</div><h1>${esc(lname(n,K))}</h1>
    <div class="goal">🎯 <b>في هذا الدرس ستتعلم:</b> ${tits.length?tits.map(t=>esc(String(t).replace(/<[^>]+>/g,''))).join('، '):esc(d.t)}</div>
    <div class="road"><b>🗺️ خطوات الدرس:</b>${road.map((t,j)=>`<div class="rs"><span class="rn">${j+1}</span>${t}</div>`).join('')}</div>
    <div class="small">⏱️ حوالي 10 دقائق. مكانك يُحفظ تلقائيًا.</div><button class="link" onclick="noteSheet(${n},${K})">💬 لديك سؤال؟ ركن المتعلمين لهذا الدرس</button></div>${nextBtn('هيا نبدأ ←')}`;
    $('#nx').onclick=next; bindPrev();
  } else if(st.type==='pquiz'){
    const qs=partQuizQs(n, st.W, st.k);
    box.innerHTML=`<div class="stitle">📝 اختبار الوحدة ${lnum(n,st.k)}</div>${why('📝 <b>اختبار على ما درسته حتى الآن، مع مراجعة ما سبق:</b> اختر، اكتب، أكمل الجملة، اسمع، انطق بالميكروفون، وصِل. لا توجد قلوب، والخطأ يعود إليك في المراجعة.')}<div id="pl"></div>`;
    player($('#pl'), qs, {xp:8, sessionId:`lesson:${n}:${st.k}:pquiz`, onDone:r=>{ LS.pq=r; next(); }});
  } else if(st.type==='presult'){
    const r=LS.pq||{right:0,total:1}, acc=Math.round(r.right/Math.max(1,r.total)*100), stars=acc>=90?3:(acc>=70?2:1), p=curP(), K=st.k;
    if(acc<75){ box.innerHTML=`<div class="center result"><div class="bigemo">🔁</div><h2>الدقة ${acc}%</h2><p>لكي يُحسب هذا الجزء مكتملًا تحتاج 75% على الأقل. راجع أخطاءك ثم أعد الاختبار.</p><button class="btn wide" id="rTry">🔁 أعد الجزء</button><button class="btn sec wide" id="rSk" style="margin-top:8px">لاحقًا</button></div>`; $('#rTry').onclick=()=>lessonPage(n,K); $('#rSk').onclick=()=>go('path'); return; }
    p.parts=p.parts||{}; p.parts[n]=p.parts[n]||{}; const first=!p.parts[n][K]; p.parts[n][K]=1; addXp(p,10); delete p.resume; persist(); sfxWin(); setTimeout(checkBadges,1200);
    const W=(steps.find(s=>s.type==='pquiz')||{}).W||[]; const sec=LS.sec||0; const nk=K+1;
    box.innerHTML=`<div class="center result"><div class="confetti">${'<i></i>'.repeat(18)}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><h1>أنهيت الوحدة ${lnum(n,K)}${partsOf(n).length>1?' · الجزء '+K:''}! 🎉</h1><h3>${esc(lname(n,K))}</h3>
      <div class="rstats"><div><b>${acc}%</b><span>الدقة</span></div><div><b>+${W.length}</b><span>كلمة</span></div><div><b>${sec>=60?minTxt(sec):'—'}</b><span>الوقت</span></div></div>
      ${(()=>{ try{ const c=nqCheer(); return `<div class="sh-ch" style="justify-content:center;margin:8px 0">${charSvg(c.ch,c.mood,76)}<span><b>${CHARS[c.ch].n}:</b> ${esc(c.t)}</span></div>`; }catch(e){ return `<div class="rx-c">${CHEERS[Math.floor(Math.random()*CHEERS.length)]}</div>`; } })()}
      <button class="btn wide" id="nl">الدرس التالي: ${esc(lname(n,nk))} ←</button><button class="btn sec wide" id="bp" style="margin-top:8px">ارجع للدروس</button>${duelBtn(n,n,'على هذا الدرس')}</div>`;
    $('#nl').onclick=()=>go('lesson-'+n+'-'+nk); $('#bp').onclick=()=>go('path');
  } else if(st.type==='sec'){
    const types=st.s.items.map(x=>x[0]);
    let howto='📖 <b>اقرأ الشرح بهدوء.</b> أي كلمة لونها أزرق اضغط عليها لتسمع نطقها.';
    if(types.includes('words')) howto='🎧 <b>كيف تدرس هذا الجزء:</b> اضغط 🔊 بجانب كل جملة واسمعها، وكررها بصوت عالٍ 3 مرات. ثم غطِّ السطرين اللذين تحتها وحاول أن تتذكر النطق والمعنى وحدك.';
    else if(types.includes('table')) howto='📋 <b>هذا جدول القاعدة.</b> اقرأه سطرًا سطرًا وقارن الأشكال ببعضها. الكلمات الزرقاء اضغط عليها لتسمعها.';
    else if(types.includes('alpha')||types.includes('syl')) howto='🔤 <b>اضغط على كل حرف أو مقطع</b> واسمعه، وكرره بصوتك. ركّز على ما عليه ⚠️ لأن نطقه يتغير.';
    else if(types.includes('game-letter')||types.includes('game-spell')) howto='🎮 <b>العب وأنت تتعلم:</b> اسمع وأجب. اللعبة تدرّب أذنك على الحروف.';
    box.innerHTML=`<div class="small">📖 ${LS.k?`الوحدة ${lnum(n,LS.k)}: ${esc(lname(n,LS.k))}`:`الجزء ${st.part} من ${st.parts}`}${st.pages>1?` · صفحة ${st.page} من ${st.pages}`:''}</div>${st.s.title?`<div class="stitle">${st.s.title}</div>`:''}${why(howto)}<div class="secc">${st.s.items.map(renderItem).join('')}</div>${nextBtn(st.page===st.pages?'هيا نتمرّن على هذا الجزء ←':'الصفحة التالية ←')}`;
    bindPrev();
    linkify(box.querySelector('.secc')); { const tt=box.querySelector('.stitle'); if(tt) linkify(tt); }
    if($('#gl')) letterGame(); if($('#gs')) spellGame();
    $('#nx').onclick=next;
  } else if(st.type==='practice'){
    const qs=practiceQs(n, new Set(st.W), new Set(st.prev));
    box.innerHTML=`<div class="stitle">✍️ ${LS.k?'تمرين':`تمرين الجزء ${st.part} من ${st.parts}`}</div>${why(`✍️ <b>لماذا هذه الخطوة؟</b> ${qs.length} سؤالًا على ما شُرح للتو: معنى، وسماع، وكتابة، وترتيب. التكرار بأشكال مختلفة هو ما يثبّت الكلمة. لا توجد قلوب هنا، أجب براحتك.`)}<div id="pl"></div>`;
    player($('#pl'), qs, {xp:5, sessionId:`lesson:${n}:${LS.k||0}:practice:${st.part}`, onDone:r=>{ sfxWin(); if(LS.k){ next(); return; } const last=st.part===st.parts;
      box.innerHTML=`<div class="center"><div class="bigemo">${r.right/r.total>=0.8?'🌟':'💪'}</div><h2>أنهيت الجزء ${st.part} من ${st.parts}</h2><p>أجبت عن ${r.right} من ${r.total} صح.</p><div class="tip">💾 حُفظ مكانك. ${last?'بقي الحوار والتمارين واختبار الدرس.':'تستطيع أن تكمل الآن، أو تأخذ استراحة وتعود لتجد نفسك هنا.'}</div></div>${nextBtn(last?'هيا إلى الحوار والاختبار ←':'الجزء التالي ←')}<button class="link" id="brk" style="display:block;margin:10px auto">☕ استراحة — ارجع إلى الدروس وأكمل لاحقًا</button>`;
      bindPrev(); $('#nx').onclick=next; $('#brk').onclick=()=>{ LS.i++; const p=curP(); p.resume={n, i:LS.i, ts:Date.now()}; persist(); go('path'); }; }});
  } else if(st.type==='story'){ storyStep(box, n, next, why('🎧 <b>لماذا هذه الخطوة؟</b> هنا تسمع الكلام في موقف حقيقي كما يتكلم البرازيليون. اسمع الحوار كله أولًا <b>بدون أن تنظر إلى الترجمة</b>، وحاول أن تفهم الفكرة. ثم اسمع سطرًا سطرًا واقرأ الترجمة. وفي النهاية ستجيب عن أسئلة فهم، وتكتب جملة مما سمعته (إملاء).'), nextBtn, bindPrev);
  } else if(st.type==='shadow'){ shadowStep(box, shadowSet(n), next, why('🗣️ <b>لماذا هذه الخطوة؟</b> هذه طريقة «التظليل» (Shadowing) التي ينصح بها معلمو اللغات: تسمع الجملة وتكررها بصوت عالٍ فورًا، بنفس السرعة والنغمة، كأنك صدى للصوت. تحسّن نطقك وطلاقتك أسرع من أي شيء. كرر كل جملة 3 مرات على الأقل، وإذا كانت صعبة اضغط 🐢 تسمعها أبطأ.'), nextBtn, bindPrev);
  } else if(st.type==='flash'){ flashStep(box, shuffle(wordsOf(n)).slice(0,8), next, why('🃏 <b>لماذا هذه الخطوة؟</b> البطاقات تختبر ذاكرتك: انظر إلى الكلمة وحاول أن تتذكر معناها قبل أن تقلب. إذا كنت تعرفها اضغط «أعرفها»، وإذا لم تعرفها ستعود إليك في آخر البطاقات.'));
  } else if(st.type==='match'){ matchStep(box, matchSet(n), next, why('🔗 <b>لماذا هذه الخطوة؟</b> لكي تربط الكلمة بمعناها بسرعة. اضغط على كلمة برتغالية، ثم اضغط على معناها بالعربية.'));
  } else if(st.type==='order'){ orderStep(box, orderSet(n), next, why('🧩 <b>لماذا هذه الخطوة؟</b> ترتيب الكلام في البرتغالية يختلف أحيانًا عن العربية. اضغط على الكلمات بالترتيب الصحيح لتكوّن الجملة، وإذا أخطأت اضغط على الكلمة في الأعلى لتزيلها.'));
  } else if(st.type==='quiz'){
    const run=()=>{ box.innerHTML=`<div class="stitle">📝 اختبار الدرس</div>${why('📝 <b>لماذا هذه الخطوة؟</b> لكي تتأكد أنك فهمت الدرس. معك 5 قلوب ❤️، والنجاح يحتاج 80% على الأقل. كل خطأ يكلّفك قلبًا. إذا نفدت القلوب، راجع وحاول مرة أخرى. وأي سؤال تخطئ فيه سيعود إليك في المراجعة الذكية.')}<div id="pl"></div>`; player($('#pl'), shuffle(lessonQuiz(n)), {hearts:5, sessionId:`lesson:${n}:${LS.k||0}:quiz`, onDone:r=>{ LS.quizRes=r; next(); }, onFail:()=>{ box.innerHTML=`<div class="center"><div class="bigemo">💔</div><h2>نفدت القلوب</h2><p>لا بأس! راجع الدرس وحاول الاختبار مرة أخرى.</p><button class="btn wide" id="rq">حاول الاختبار مرة أخرى</button><button class="btn sec wide" id="rl" style="margin-top:8px">ارجع لأول الدرس</button></div>`; $('#rq').onclick=run; $('#rl').onclick=()=>{ LS.i=n>0?1:0; renderStep(); }; }}); };
    run();
  } else if(st.type==='result'){
    const r=LS.quizRes||{right:0,total:1,lost:1}, acc=Math.round(r.right/Math.max(1,r.total)*100), stars=acc>=90?3:(acc>=80?2:1), p=curP();
    if(acc<80){ box.innerHTML=`<div class="center result"><div class="bigemo">🔁</div><h2>نتيجتك ${acc}%</h2><p>النجاح يحتاج 80% على الأقل. لم يُسجل الدرس مكتملًا؛ راجع أخطاءك ثم أعد الاختبار.</p><button class="btn wide" id="retryQuiz">🔁 أعد الاختبار</button><button class="btn sec wide" id="laterQuiz" style="margin-top:8px">لاحقًا</button></div>`; $('#retryQuiz').onclick=()=>{ LS.i=steps.findIndex(s=>s.type==='quiz'); LS.quizRes=null; renderStep(); }; $('#laterQuiz').onclick=()=>go('path'); return; }
    const first=!p.done[n]; p.done[n]=1; if(LS.k){ p.parts=p.parts||{}; p.parts[n]=p.parts[n]||{}; for(let j=1;j<=partsOf(n).length;j++) p.parts[n][j]=1; } if(first){ seedLesson(n); try{ achLevel(n); }catch(e){} } if(r.lost===0) p.perfect=(p.perfect||0)+1; addXp(p,20); delete p.resume; persist(); sfxWin(); const RX=resultExtra(n,first); setTimeout(checkBadges,1200);
    box.innerHTML=`<div class="center result"><div class="confetti">${'<i></i>'.repeat(24)}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><h1>${r.lost===0?'درس مثالي! 🏆':'أنهيت الدرس! 🎉'}</h1>
      ${(()=>{ try{ const c=nqCheer(); return `<div class="sh-ch" style="justify-content:center;margin:8px 0">${charSvg(c.ch,c.mood,76)}<span><b>${CHARS[c.ch].n}:</b> ${esc(c.t)}</span></div>`; }catch(e){ return ''; } })()}<div class="rstats"><div><b>${acc}%</b><span>الدقة</span></div><div><b>+${(p.xp||0)-LS.xp0}</b><span>نقطة ⭐</span></div><div><b>🔥 ${streakOf()}</b><span>يوم</span></div></div>${RX}
      ${levelComplete(levelOf(n))&&n===LVR[levelOf(n)][1]?`<div class="tip">🎓 أنهيت ${LVR[levelOf(n)][2]}! انجح في «اختبار المستوى» من الأدوات وستكون شهادتك جاهزة في «حسابي».</div>`:''}
      ${n<LAST?`<button class="btn wide" id="nl">الدرس التالي ←</button>`:''}<button class="btn sec wide" id="bp" style="margin-top:8px">ارجع للدروس</button>${duelBtn(n,n,'على هذا الدرس')}<button class="link" id="rpdf" style="display:block;margin:12px auto">📄 نزّل كلمات هذا الدرس PDF</button><div class="small" id="rpdfm"></div></div>`;
    $('#rpdf').onclick=()=>lessonPdf(n, $('#rpdfm'));
    const nl=$('#nl'); if(nl) nl.onclick=()=>go('lesson-'+(n+1)); $('#bp').onclick=()=>go('path');
  }
}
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
function matchStep(box, set, next, whyHtml){ whyHtml=whyHtml||'';
  const L=shuffle(set), R=shuffle(set); let selL=null, left=set.length;
  box.innerHTML=`<div class="stitle">🔗 صِل كل كلمة بمعناها</div>${whyHtml}<div class="mt"><div class="mc">${L.map((w,i)=>`<button class="mb pt" data-l="${i}">${esc(w.p)}</button>`).join('')}</div><div class="mc">${R.map((w,i)=>`<button class="mb" data-r="${i}">${esc(w.m)}</button>`).join('')}</div></div><div id="mq"></div>`;
  box.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ if(b.disabled) return; box.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); selL=+b.dataset.l; speak(L[selL].p); });
  box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ if(b.disabled||selL===null) return; const lb=box.querySelector(`[data-l="${selL}"]`);
    if(R[+b.dataset.r]===L[selL]){ lb.classList.remove('sel'); lb.classList.add('ok'); b.classList.add('ok'); lb.disabled=b.disabled=true; sfxOk(); selL=null; if(--left===0){ $('#mq').innerHTML=`<div class="done-box">✅ أحسنت!</div><div class="qbar"><button class="btn wide" id="nx">التالي ←</button></div>`; $('#nx').onclick=next; } }
    else { b.classList.add('no'); sfxBad(); setTimeout(()=>b.classList.remove('no'),500); } });
}
function orderStep(box, w, next, whyHtml){ whyHtml=whyHtml||'';
  const words=w.p.replace(/[?!.,]/g,'').split(/\s+/); const tiles=shuffle(words.map((t,i)=>({t,i}))); let ans=[];
  const draw=()=>{
    box.innerHTML=`<div class="stitle">🧩 رتّب الجملة</div>${whyHtml}<div class="qcard"><div class="qq">${esc(w.m)}</div><div class="ansline">${ans.map((a,k)=>`<button class="tile2 pt" data-a="${k}">${esc(a.t)}</button>`).join('')||'<span class="small">اضغط على الكلمات بالترتيب</span>'}</div><div class="bank">${tiles.map((a,k)=>ans.includes(a)?`<span class="tile2 ghost">${esc(a.t)}</span>`:`<button class="tile2 pt" data-b="${k}">${esc(a.t)}</button>`).join('')}</div></div><div class="qbar"><button class="btn wide" id="oc" ${ans.length===words.length?'':'disabled'}>تأكد</button></div>`;
    box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ ans.push(tiles[+b.dataset.b]); draw(); });
    box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ ans.splice(+b.dataset.a,1); draw(); });
    $('#oc').onclick=()=>{ const ok=normPt(ans.map(a=>a.t).join(' '))===normPt(words.join(' ')); if(ok) sfxOk(); else sfxBad(); speak(w.p);
      box.querySelector('.qbar').remove(); const sh=document.createElement('div'); sh.className='sheet '+(ok?'good':'bad'); sh.innerHTML=`<div class="sh-t">${ok?'🎉 صحيحة!':'❌ الترتيب الصحيح:'}</div>${ok?'':`<div class="sh-a pt">${esc(w.p)}</div>`}<button class="btn wide">استمرار</button>`; box.appendChild(sh); sh.querySelector('button').onclick=next; };
  };
  draw();
}
