/* 📚 الوحدة n من المنهج الجديد مباشرة (حيّة: تشمل تصحيحات الترجمة المعتمدة) */
let _UD=null, _UDF=null;
function getDay(n){ let F=null; try{ F=ncFlat(); }catch(e){ return {t:'',goal:'',body:[],quiz:[]}; } if(_UDF!==F){ _UDF=F; _UD={}; }
  if(_UD[n]) return _UD[n]; const L=F.filter(l=>l.ui===n&&!l.rev&&!l.all); const it=L.flatMap(l=>l.items||[]).filter(x=>x&&x.p&&x.m);
  const d={t:L.length?((L[0].uic?L[0].uic+' ':'')+L[0].unit):'', goal:L.length?'كلمات وجمل: '+L[0].unit:'', body:[['words',it.map(x=>[x.p,x.r||'',x.m])]], quiz:[]}; _UD[n]=d; return d; }
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const clean = m => String(m).replace(/\s*\(.*?\)\s*/g,' ').replace(/\s+—.*$/,'').trim();
/* معنيان يصيران متطابقين بعد حذف الأقواس (شكرًا للرجل/للمرأة) → نُبقي التوضيح */
let _MK=null; function mKeys(){ if(_MK) return _MK; const by={}, syn={}; _MK={dup:new Set(), syn, ck:{}};
  try{ (function(){ const o=[]; for(let i=0;i<=LAST;i++) o.push(getDay(i)); return o; })().forEach(d=>(d.body||[]).forEach(([t,c])=>{ if(t==='words') c.forEach(([p,,m])=>{ if(!p||!m) return; const k=clean(m), bp=bare(p); (by[k]=by[k]||new Set()).add(bp); _MK.ck[bp]=k; (syn[m]=syn[m]||new Set()).add(bp); }); })); }catch(e){}
  Object.entries(by).forEach(([k,v])=>{ if(v.size>1) _MK.dup.add(k); }); return _MK; }
function cleanW(m){ const k=clean(m); return (mKeys().dup.has(k)||/\((للمذكر|للمؤنث|جمع|مفرد|حبة واحدة|رغيف واحد)\)/.test(m))?String(m).replace(/\s+—.*$/,'').trim():k; }
/* نفس المعنى تمامًا (Me chamo / Meu nome é) → كل منهما إجابة صحيحة عند الكتابة */
function synOk(v, ans){ const K=mKeys(), b=bare(ans), bv=bare(v); return Object.values(K.syn).some(S=>S.has(b)&&S.has(bv)); }
function sameMean(a,b){ const K=mKeys(); const ka=K.ck[bare(a)]||clean(a), kb=K.ck[bare(b)]||clean(b); return ka===kb; }
const POOL = {};
// poolOf() contains profile-specific AI dialogue vocabulary. Never reuse it across family profiles.
window.__portuResetProfileCaches=()=>{ Object.keys(POOL).forEach(k=>delete POOL[k]); try{ SPOOL=null; }catch(e){} try{ TUT={tab:'phr',scen:null,turns:[],ctx:'',lesson:null,phr:null}; }catch(e){} try{ dlgReg(); }catch(e){} };
const orderWordsE = s => String(s).replace(/[?!.,;:…]/g,'').split(/\s+/).filter(Boolean);
function wordsOf(n){
  const d=getDay(n), out=[];
  d.body.forEach(([t,c])=>{ if(t==='words') c.forEach(([p,r,m])=>{ const f=(typeof WFX!=='undefined')&&WFX[p]; if(f){ r=f.r||r; m=f.m||m; } if(m && !/^[\d\s.,:()]+$/.test(m)) out.push({p,r,m:cleanW(m)}); }); });
  try{ const G=[]; G.forEach(w=>{ if(!out.some(x=>x.p.toLowerCase()===w.p.toLowerCase())) out.push(w); }); }catch(e){}
  return out;
}
function poolOf(n){
  if(POOL[n]) return POOL[n];
  const ws = wordsOf(n), qs=[];
  const all = ws.length>=4 ? ws : ws.concat(wordsOf(Math.max(0,n-1)));
  ws.forEach((w,i)=>{
    const others = shuffle(all.filter(x=>x.m!==w.m && x.p!==w.p && !sameMean(x.m,w.m) && !sameMean(x.p,w.p)));
    const d3 = []; for(const o of others){ if(d3.length<3 && !d3.some(z=>z.m===o.m||z.p===o.p||sameMean(z.m,o.m))) d3.push(o); }
    if(d3.length<2) return;
    const opts=shuffle([w,...d3]);
    qs.push({key:`L${n}m${i}`, src:n, w, wp:w.p, q:`ما معنى <b class="pt" style="color:var(--blue)">${esc(w.p)}</b>؟`, say:w.p, a:opts.map(o=>o.m), c:opts.indexOf(w)});
    const o2=shuffle([w,...d3]);
    qs.push({key:`L${n}r${i}`, src:n, w, wp:w.p, q:`«${esc(w.m)}» بالبرتغالية؟`, a:o2.map(o=>o.p), c:o2.indexOf(w), sayAns:1});
    const o3=shuffle([w,...d3]);
    qs.push({key:`L${n}l${i}`, src:n, w, wp:w.p, q:`🎧 اسمع واختر`, say:w.p, a:o3.map(o=>o.p), c:o3.indexOf(w)});
  });
  ws.forEach((w,i)=>{
    const p=w.p.split(' / ')[0], W=orderWordsE(p);
    if(W.length>=3 && W.length<=8 && !/[\/…]/.test(w.p)){ const ex=shuffle(ws.flatMap(x=>orderWordsE(x.p.split(' / ')[0])).filter(t=>!W.map(bare).includes(bare(t)))).filter((t,k,arr)=>arr.indexOf(t)===k).slice(0,2);
      qs.push({key:`L${n}o${i}`, src:n, w, wp:w.p, order:1, q:'🎧🧩 اسمع ورتّب الكلمات', say:p, ans:p, extra:ex}); }
  });
  ws.forEach((w,i)=>{
    const p = w.p.split(' / ')[0];
    if(p.split(' ').length>3 || /[,…]/.test(p) || !/[\u0600-\u06FF]/.test(w.m)) return;
    qs.push({key:`L${n}w${i}`, src:n, w, wp:w.p, write:1, q:`✍️ اكتب بالبرتغالية: «${esc(w.m)}»`, ans:p});
    qs.push({key:`L${n}d${i}`, src:n, w, wp:w.p, write:1, q:`🎧✍️ اسمع واكتب الكلمة`, say:p, ans:p});
  });
  /* أنواع إضافية: أكمل الجملة (اختيار/كتابة) · صح أم خطأ · انطق · صِل */
  const hasAr=w=>/[\u0600-\u06FF]/.test(w.m), okW=w=>!/[…<]/.test(w.p);
  const vocab=[...new Set(ws.flatMap(x=>orderWordsE(x.p.split(' / ')[0])).filter(t=>bare(t).length>=3&&/^[a-zà-ÿ]/.test(t)))]; /* بلا أسماء أعلام (São، Arábia) */
  ws.forEach((w,i)=>{
    if(!hasAr(w)||!okW(w)) return;
    const p=w.p.split(' / ')[0], T=p.split(/\s+/), TB=T.map(t=>t.replace(/[?!.,;:…]/g,''));
    if(T.length>=3 && T.length<=10){
      let j=-1; TB.forEach((t,k)=>{ if(bare(t).length>=3 && (j<0 || t.length>TB[j].length)) j=k; });
      if(j>=0){ const miss=TB[j], punc=T[j].slice(miss.length);
        const blank=T.map((t,k)=>k===j?'_____'+punc:t).join(' ');
        const inS=new Set(TB.map(bare)); const mb=bare(miss), sc=v=>{ const b=bare(v); return (b.slice(-1)===mb.slice(-1)?2:0)+(b.slice(-2)===mb.slice(-2)?2:0)-Math.abs(b.length-mb.length)*.3+Math.random(); }; const ds=vocab.filter(v=>!inS.has(bare(v))&&(/^[A-ZÀ-Ý]/.test(miss)||/^[a-zà-ÿ]/.test(v))).sort((x,y)=>sc(y)-sc(x)).slice(0,3); /* بدائل من الشكل نفسه (mora ← fala، gosta) */
        if(ds.length>=2){ const o=shuffle([miss,...ds]); qs.push({key:`L${n}c${i}`, src:n, w, wp:w.p, q:`🧩 أكمل الجملة بالكلمة الناقصة:<div class="cloze pt" dir="ltr">${esc(blank)}</div><div class="small">${esc(w.m)}</div>`, a:o, c:o.indexOf(miss), sayAns:1}); }
        qs.push({key:`L${n}k${i}`, src:n, w, wp:w.p, write:1, q:`✍️ اكتب الكلمة الناقصة:<div class="cloze pt" dir="ltr">${esc(blank)}</div><div class="small">${esc(w.m)}</div>`, ans:miss}); }
    }
    if(T.length<=3){ const others=ws.filter(x=>x!==w && hasAr(x) && x.m!==w.m); if(others.length){ const tr=(i%2===0), shown=tr?w.m:others[i%others.length].m;
      qs.push({key:`L${n}f${i}`, src:n, w, wp:w.p, q:`صح أم خطأ؟ <b class="pt" style="color:var(--blue)">${esc(w.p)}</b> معناها «${esc(shown)}»`, say:w.p, a:['✅ صح','❌ خطأ'], c:tr?0:1, tf:1}); } }
    if(T.length<=7) qs.push({key:`L${n}s${i}`, src:n, w, wp:w.p, speak:1, q:'🎙️ اسمع ثم انطق بالبرتغالية', say:p, ans:p, hint:w.m});
  });
  { const mw=ws.filter(w=>hasAr(w)&&okW(w)&&w.p.split(/\s+/).length<=4&&w.m.length<=40); const seenM=new Set(), uniq=mw.filter(w=>{ if(seenM.has(clean(w.m))||seenM.has(w.p)) return false; seenM.add(clean(w.m)); seenM.add(w.p); return true; });
    for(let g=0; g+4<=uniq.length && g<24; g+=4){ const grp=uniq.slice(g,g+4); qs.push({key:`L${n}p${g/4}`, src:n, wp:grp[0].p, noSrs:1, match:grp.map(w=>[w.p,w.m]), q:'🔗 صِل كل كلمة بمعناها'}); } }
  /* dev13: numbers printed as numerals are real taught vocabulary too. The
     original wordsOf() intentionally omits digit-only meanings; without these
     exercises number lessons were assessed mostly on unrelated prior lessons. */
  const digitWords=getDay(n).body.filter(([t])=>t==='words')
    .flatMap(([,rows])=>rows).filter(w=>/^[0-9][0-9,.\s]*$/.test(String(w[2]||'').trim()));
  digitWords.forEach((w,i)=>{
    const meaning=String(w[2]).trim(), pt=String(w[0]).trim();
    const others=shuffle(digitWords.filter(x=>x!==w && String(x[2]).trim()!==meaning && String(x[0]).trim()!==pt)).slice(0,3);
    if(others.length<2)return;
    const base={src:n,w:{p:pt,r:w[1]||'',m:meaning},wp:pt};
    const options=shuffle([w,...others]);
    qs.push({...base,key:`L${n}m${1000+i}`,q:`🔢 ما الرقم المقصود بـ <b class="pt">${esc(pt)}</b>؟`,say:pt,a:options.map(x=>String(x[2]).trim()),c:options.indexOf(w)});
    const opts=shuffle([w,...others]);
    qs.push({...base,key:`L${n}r${1000+i}`,q:`🔢 الرقم ${esc(meaning)} بالبرتغالية؟`,a:opts.map(x=>x[0]),c:opts.indexOf(w),sayAns:1});
    if(!pt.includes(' / '))qs.push({...base,key:`L${n}d${1000+i}`,write:1,q:'🎧✍️ اسمع الرقم ثم اكتبه بالبرتغالية',say:pt,ans:pt});
  });
  // Keep the targeted grammar assessment discoverable by ALLQ()/weakness review.
  getDay(n).quiz.forEach((q,i)=>qs.push({...q, key:`L${n}q${i}`, src:n}));
  storyQs(n).forEach(q=>qs.push(q));
  // Only an explicitly linked individual word may join a lesson; never a saved sentence.
  const links=(curP().myWords||[]).filter(w=>Number(w.lessonLink)===n && w.lessonLink!==null && w.lessonLink!==undefined);
  if(links.length){
    const ids=new Set(links.map(w=>String(w.did)));
    qs.push(...dialoguePool().filter(q=>q.key.startsWith('D') && ids.has((q.key.match(/^D([a-z0-9]+)[a-z]\d+$/)||[])[1])).map(q=>({...q,src:n,linkedWord:1})));
  }
  return POOL[n]=qs;
}
/* Dialogue vocabulary is a separate course-independent track.
   Stable D<word-id> keys keep its SRS distinct from lesson L<lesson> keys. */
function dialoguePool(){
  const p=curP(), words=p.myWords||[], result=[];
  const candidates=words.map(w=>({p:w.p,m:w.m,r:w.r||'',dialogueId:w.dialogueId}));
  const distractors=[];
  // Already-authored course words are only distractors here, not questions in the lesson bank.
  for(let n=0;n<=Math.min(LAST,Math.max(0,maxDone()));n++){
    for(const w of wordsOf(n)) if(!candidates.some(x=>bare(x.p)===bare(w.p))) distractors.push(w);
    if(distractors.length>=70) break;
  }
  for(const w of words){
    if(!w.did) continue;
    const id='D'+w.did, pt=String(w.p||''), ar=String(w.m||'');
    if(!pt||!ar) continue;
    const base={src:'dialogue',dialogue:true,w:{p:pt,m:ar,r:w.r||'',my:1},wp:pt};
    // Individual questions always work even with just one custom word.
    result.push({...base,key:id+'w0',write:1,q:`✍️ اكتب بالبرتغالية: «${esc(ar)}»`,ans:pt});
    result.push({...base,key:id+'d0',write:1,q:'🎧✍️ اسمع واكتب الكلمة',say:pt,ans:pt});
    result.push({...base,key:id+'s0',speak:1,q:'🎙️ اسمع ثم انطق بالبرتغالية',say:pt,ans:pt,hint:ar});
    const seen=new Set([bare(pt)]), seenM=new Set([ar]);
    const other=[];
    for(const x of candidates.filter(x=>x.dialogueId&&x.dialogueId===w.dialogueId)){
      if(!x.p||!x.m||seen.has(bare(x.p))||seenM.has(x.m)) continue;
      seen.add(bare(x.p));seenM.add(x.m);other.push(x);
      if(other.length>=3) break;
    }
    if(other.length>=2){
      const o=shuffle([{p:pt,m:ar},...other]);
      result.push({...base,key:id+'m0',q:`ما معنى <b class="pt">${esc(pt)}</b>؟`,say:pt,a:o.map(x=>x.m),c:o.findIndex(x=>x.p===pt)});
      const v=shuffle([{p:pt,m:ar},...other]);
      result.push({...base,key:id+'r0',q:`«${esc(ar)}» بالبرتغالية؟`,a:v.map(x=>x.p),c:v.findIndex(x=>x.p===pt),sayAns:1});
      const a=shuffle([{p:pt,m:ar},...other]);
      result.push({...base,key:id+'l0',q:'🎧 اسمع واختر',say:pt,a:a.map(x=>x.p),c:a.findIndex(x=>x.p===pt)});
    }
  }
  return result;
}
/* Inject due words from the active learner's independent My Words track.
   Never add dialogue words to wordsOf() or poolOf(): lessons' authored lexicon stays intact.
   Only assessment question lists are combined. Distinct word IDs prevent one word
   being repeated in several question forms during a single assessment. */
function dialogueQuestions(k, excluded){
  if(k<=0)return [];
  const p=curP(),today=todayN(),deny=new Set(excluded||[]),groups=new Map();
  const all=[...dialoguePool(),...savedPool().filter(q=>q.w&&q.w.public)];
  for(const q of all){const u=unitOf(q.key);if(deny.has(q.key))continue;if(!groups.has(u))groups.set(u,[]);groups.get(u).push(q);}
  const ranked=shuffle([...groups.entries()]).sort((a,b)=>{
    const score=([u])=>{const s=p.srs[u];return !s?-3:s.d<=today?-2+(s.b||0)/10:2+(s.b||0)/10;};
    return score(a)-score(b);
  });
  const out=[],seen=new Set(),served=new Map();
  // Round-robin: a word can recur through DIFFERENT formats, never identical keys.
  while(out.length<k){let added=false;
    for(const [u,arr] of ranked){
      if(out.length>=k)break;
      const used=served.get(u)||0;
      const options=arr.filter(q=>!seen.has(q.key));
      if(!options.length)continue;
      const format=q=>q.speak?'speak':q.write?'write':q.order?'order':q.say?'listen':q.a?'choice':q.match?'match':'other';
      const prior=(served.get(u+'#formats')||[]);
      const fresh=options.filter(q=>!prior.includes(format(q)));
      const q=shuffle(fresh.length?fresh:options)[0];
      out.push({...q,q:'<span class="small">📗 من كلماتي</span> '+q.q});
      seen.add(q.key);served.set(u,used+1);served.set(u+'#formats',[...prior,format(q)]);added=true;
    }
    if(!added)break;
  }
  return out;
}
function mixDialogueQuestions(course, limit, fraction){
  const base=Array.isArray(course)?course.slice():[];
  const total=Math.max(0,limit==null?base.length:limit);
  if(total===0)return base;
  const count=Math.min(total,Math.max(1,Math.round(total*(fraction==null?.25:fraction))));
  const more=dialogueQuestions(count,new Set(base.map(q=>q.key)));
  if(!more.length)return base.slice(0,total);
  return shuffle([...base.slice(0,Math.max(0,total-more.length)),...more]);
}
/* Separate dialogue track. No lesson-test or pre-lesson injector calls this. */
function dialogueExamQuestions(total=25, dueOnly=false){
  const p=curP(), t=todayN(), sets=[dialoguePool(),savedPool()];
  if(dueOnly) sets.splice(0,sets.length,...sets.map(g=>g.filter(q=>{const st=(p.srs||{})[unitOf(q.key)];return !st||st.d<=t;})));
  const target=Math.max(1,Math.min(50,total));
  const used=new Set(), chosen=[];
  for(const g of sets){
    const cnt=Math.min(g.length,Math.floor(target/2));
    chosen.push(...priorityPick(g,cnt,used));
  }
  if(chosen.length<target)chosen.push(...priorityPick(sets.flat(),target-chosen.length,used));
  return shuffle(chosen).map(q=>({...q,track:'dialogues'}));
}
/* story-line questions: listen & understand, and full-sentence dictation */
function storyOf(n){ return (window.STORIES||{})[n]||null; }
function storyQs(n){
  const s=storyOf(n); if(!s) return [];
  const L=s.l, out=[];
  L.forEach((ln,i)=>{
    const others=shuffle(L.filter((x,j)=>j!==i && x[2]!==ln[2])).slice(0,3);
    if(others.length>=2){ const o=shuffle([ln,...others]); out.push({key:`L${n}t${i}`, src:n, tr:ln[2], q:'🎧 اسمع الجملة من الحوار: ما معناها؟', say:ln[1], a:o.map(x=>x[2]), c:o.indexOf(ln)}); }
    const k=ln[1].replace(/[?!.,]/g,'').split(/\s+/).length;
    if(k>=3 && k<=9){ const W=orderWordsE(ln[1]); const ex=shuffle(L.flatMap(x=>orderWordsE(x[1])).filter(t=>!W.map(bare).includes(bare(t)))).filter((t,q,arr)=>arr.indexOf(t)===q).slice(0,2); out.push({key:`L${n}y${i}`, src:n, tr:ln[2], order:1, q:'🎧🧩 اسمع الجملة ورتّب كلماتها', say:ln[1], ans:ln[1], extra:ex}); }
    if(k>=2 && k<=7) out.push({key:`L${n}x${i}`, src:n, tr:ln[2], write:1, q:'🎧✍️ إملاء: اسمع الجملة كلها واكتبها', say:ln[1], ans:ln[1], hint:ln[2]});
  });
  return out;
}
const ALLQ = () => { const m={}; for(let i=0;i<=LAST;i++) poolOf(i).forEach(q=>m[q.key]=q); try{ savedPool().forEach(q=>m[q.key]=q); }catch(e){} dialoguePool().forEach(q=>m[q.key]=q); return m; };
function pick(from, k, used){
  const out=[]; for(const q of shuffle(from)){ if(out.length>=k) break; if(!used.has(q.key)){ used.add(q.key); out.push(q);} } return out;
}
/* dev8: spaced-repetition-aware selection. Keep different formats of the same
   word; only an identical question key is excluded inside one assessment. */
function questionFormat(q){
  if(q.speak)return 'pronounce';
  if(q.order)return 'order';
  if(q.write)return q.say?'dictation':'writing';
  if(q.match)return 'matching';
  if(q.say)return 'listening';
  return q.a?'selection':'other';
}
function questionPriority(q, p, day){
  if(window.__chalDet) return 0; /* التحدي: نفس الأسئلة لكل الناس، لا علاقة لها بتقدّم المستخدم */
  const u=unitOf(q.key), s=p.srs[u], last=(p.seen||{})[q.key];
  const wrongN=(p.wrong||wrong||{})[q.key]||0;
  let score=wrongN?200+wrongN*15:0;
  if(s){
    if(s.d<=day) score+=125+Math.min(45,Math.max(0,day-s.d)*3);
    else score+=25;
    score+=Math.max(0,5-(s.b||0))*5+Math.min(25,s.errors||0)*2;
  } else score+=85;
  if(last===day)score-=65; else if(last===day-1)score-=20;
  return score;
}
function priorityPick(from, count, used, sh){
  const p=curP(), day=todayN(), rows=(sh||shuffle)(from).filter(q=>q&&q.key&&!used.has(q.key)), byUnit=new Map();
  for(const q of rows){const u=unitOf(q.key);if(!byUnit.has(u))byUnit.set(u,[]);byUnit.get(u).push(q);}
  const groups=[...byUnit.entries()].map(([id,items])=>({id, items, base:Math.max(...items.map(q=>questionPriority(q,p,day))), formats:new Set()}));
  groups.sort((a,b)=>b.base-a.base);
  const out=[];
  // First expose distinct words, then return to words for new formats.
  while(out.length<count){let progressed=false;
    for(const g of groups){
      if(out.length>=count)break;
      const available=g.items.filter(q=>!used.has(q.key));
      if(!available.length)continue;
      const novel=available.filter(q=>!g.formats.has(questionFormat(q)));
      const options=novel.length?novel:available;
      options.sort((a,b)=>questionPriority(b,p,day)-questionPriority(a,p,day));
      const q=options[0];
      used.add(q.key); g.formats.add(questionFormat(q)); out.push(q); progressed=true;
    }
    if(!progressed)break;
  }
  return out;
}
function recentKeys(days){ const p=curP(), t=todayN(), s=new Set(); Object.entries(p.seen||{}).forEach(([k,d])=>{ if(d>=t-(days||1)) s.add(k); }); return s; }
function buildReview(n, total){
  // قبل الدرس n: تركيز على اللي فات قريب، ومن غير ما نكرر نفس الأسئلة اللي اتسألت قريب (نفس الكلمة بشكل سؤال تاني)
  const all=ALLQ(), recent=recentKeys(1), used=new Set(recent), qs=[];
  const alt=k=>{ const b=all[k]; if(!/^L\d+[mrlwdockfs]\d+$/.test(k)) return recent.has(k)?null:b; const id=k.match(/(\d+)$/)[1]; const sib=Object.values(all).filter(q=>q.key!==k && q.src===b.src && /^L\d+[mrlwdockfs]\d+$/.test(q.key) && q.key.match(/(\d+)$/)[1]===id && !used.has(q.key)); return sib.length? shuffle(sib)[0] : (recent.has(k)?null:b); };
  const mist = Object.keys(wrong).filter(k=>/^L\d/.test(k)).map(k=>all[k]?alt(k):null).filter(q=>q && Number.isInteger(q.src) && q.src>=0 && q.src<n);
  qs.push(...priorityPick(mist, Math.min(5, mist.length), used));
  const near = [], mid=[], old=[];
  for(let i=0;i<n;i++){ (i===n-1?near: i>=n-4?mid:old).push(...poolOf(i)); }
  const want = total - qs.length;
  const sNear = old.length||mid.length ? Math.round(want*0.5) : want;
  const sMid = old.length ? Math.round(want*0.3) : want - sNear;
  qs.push(...priorityPick(near, sNear, used));
  qs.push(...priorityPick(mid, sMid, used));
  qs.push(...priorityPick(old, total-qs.length, used));
  if(qs.length<total){ const u2=new Set(qs.map(q=>q.key)); qs.push(...priorityPick([...near,...mid,...old], total-qs.length, u2)); }
  return shuffle(qs).slice(0,total);
}
function buildBig(total){
  const used=new Set(), all=ALLQ();
  let upto = Math.max(0, ...Object.keys(done).map(Number), 0);
  const src=[]; for(let i=0;i<=upto;i++) src.push(...poolOf(i));
  const mist=Object.keys(wrong).map(k=>all[k]).filter(Boolean);
  return shuffle([...priorityPick(mist.filter(q=>/^L/.test(q.key)), Math.min(8,mist.length), used), ...priorityPick(src, total, used)]).slice(0,total);
}

const norm = t => String(t).toLowerCase().replace(/[’]/g,"'").replace(/[?!.,;:¿¡]/g,'').replace(/\s+/g,' ').trim();
const bare = t => norm(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function lessonQuiz(n){
  const d=getDay(n),base=d.quiz.map((q,i)=>({...q,key:`L${n}q${i}`,src:n})),P=poolOf(n);
  const pick=(f,k)=>shuffle(P.filter(f)).slice(0,k);
  const lesson=[...base,...pick(q=>q.order,4),...pick(q=>q.write,6),...pick(q=>q.say,5),...pick(q=>/c\d+$/.test(q.key),4),...pick(q=>q.speak,4),...pick(q=>q.match,3),...pick(q=>/[lf]\d+$/.test(q.key),4),...pick(q=>/[mr]\d+$/.test(q.key),5)];
  // Preserve varied forms of the same word, deduplicate exact questions only.
  const seen=new Set();const unique=lesson.filter(q=>!seen.has(q.key)&&seen.add(q.key));
  const selected=shuffle(unique);
  return selected.slice(0,Math.min(40,Math.max(24,selected.length)));
}
/* اختبار متنوع من مجموعة أسئلة: يضمن كل الأنواع */
function mixQs(src, n, sh){
  sh=sh||shuffle; const used=new Set(), out=[], take=(f,k)=>{ out.push(...priorityPick(src.filter(f),Math.max(0,k),used,sh)); };
  const r=x=>Math.max(1,Math.round(n*x));
  take(q=>q.write&&!/k\d+$/.test(q.key), r(.15)); take(q=>/k\d+$/.test(q.key), r(.07)); take(q=>/c\d+$/.test(q.key), r(.1)); take(q=>q.order, r(.1)); take(q=>q.speak, r(.07)); take(q=>q.match, r(.05)); take(q=>/[lt]\d+$/.test(q.key), r(.15)); take(q=>/f\d+$/.test(q.key), r(.06)); take(q=>/[mr]\d+$/.test(q.key), r(.12));
  take(q=>!q.match&&!q.speak, n-out.length); if(out.length<n) take(()=>true, n-out.length);
  return sh(out);
}
const NAME = {}; ALPHA.forEach(a=>NAME[a[0].toLowerCase()]=a[1]);
function letterGame(){
  const box=document.getElementById('gl'); let round=0, score=0, cur;
  function next(){
    if(round===10){ box.innerHTML=`<p class="score">النتيجة: ${score} من 10 ${score>=8?'🎉':'🔁'}</p><button class="btn sec" id="glr">العب مرة أخرى</button>`; document.getElementById('glr').onclick=letterGame; return; }
    cur = ALPHA[Math.floor(Math.random()*26)];
    const opts=[cur]; while(opts.length<4){const x=ALPHA[Math.floor(Math.random()*26)]; if(!opts.includes(x)) opts.push(x);} opts.sort(()=>Math.random()-.5);
    box.innerHTML=`<p>جولة ${round+1} من 10 <button class="say" style="display:inline-grid;vertical-align:middle" id="glp">🔊</button></p><div class="opts" style="grid-template-columns:repeat(4,1fr)">`+opts.map(o=>`<button class="opt pt" style="text-align:center;font-size:22px;font-weight:800" data-l="${o[0]}">${o[0]}</button>`).join('')+`</div><div class="fb"></div>`;
    const p=document.getElementById('glp'); p.onclick=()=>speak(cur[1],p);
    box.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{
      if(box.dataset.lock) return; box.dataset.lock=1;
      const ok=b.dataset.l===cur[0]; if(ok){score++;b.classList.add('ok')} else {b.classList.add('no');box.querySelector(`[data-l="${cur[0]}"]`).classList.add('ok')}
      box.querySelector('.fb').textContent=(ok?'✅ ':'❌ ')+cur[0]+' اسمها «'+cur[2]+'»';
      setTimeout(()=>{delete box.dataset.lock;round++;next()},1300);
    });
  }
  box.innerHTML=`<button class="btn" id="gls">ابدأ ▶</button>`; document.getElementById('gls').onclick=()=>{next();speak(cur[1]);};
}
function spellGame(){
  const box=document.getElementById('gs'); const words=[...SPELL_WORDS].sort(()=>Math.random()-.5).slice(0,6); let i=0, score=0;
  const spelled=w=>w.toLowerCase().split('').map(c=>NAME[c]||c).join(', ');
  function next(){
    if(i===words.length){ box.innerHTML=`<p class="score">النتيجة: ${score} من ${words.length}</p><button class="btn sec" id="gsr">العب مرة أخرى</button>`; document.getElementById('gsr').onclick=spellGame; return; }
    const w=words[i];
    box.innerHTML=`<p>كلمة ${i+1} من ${words.length} <button class="say" style="display:inline-grid;vertical-align:middle" id="gsp">🔊</button> <small style="color:var(--muted)">(استخدم 🐢 البطيء إذا كان سريعًا)</small></p><input id="gsi" autocomplete="off" autocapitalize="none" placeholder="اكتب الكلمة هنا"><div style="margin-top:8px"><button class="btn" id="gsc">تأكد</button></div><div class="fb" id="gsf"></div>`;
    const p=document.getElementById('gsp'); p.onclick=()=>speak(spelled(w),p);
    document.getElementById('gsc').onclick=()=>{
      const v=document.getElementById('gsi').value.trim().toLowerCase(); const ok=v===w.toLowerCase(); if(ok) score++;
      document.getElementById('gsf').innerHTML=(ok?'✅ صح! ':'❌ الصحيحة: ')+`<span class="s" data-say="${w}">${w}</span>`;
      document.getElementById('gsc').textContent='التالية ←'; document.getElementById('gsc').onclick=()=>{i++;next()};
    };
    document.getElementById('gsi').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('gsc').click()});
  }
  box.innerHTML=`<button class="btn" id="gss">ابدأ ▶</button>`; document.getElementById('gss').onclick=()=>{next();speak(spelled(words[0]));};
}
