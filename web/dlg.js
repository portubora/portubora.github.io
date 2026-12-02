/* 🎭 حواراتي: يكتب المتعلم حوارًا بالعربي (أو يحفظ حوار المعلم) → برتغالي → يُحفظ عنده + يُقترح على البرنامج */
function dlgMine(){ const p=curP(); return p.dlgs=p.dlgs||[]; }
function dlgCom(){ try{ return (JSON.parse(localStorage.getItem('ptDLG')||'null')||{list:[]}).list; }catch(e){ return []; } }
/* Approval automatically publishes all dialogue lines and extracted words.
   Sync is per learner: every profile has its own SRS progress.  Syncing the
   same approved revision again never resets it or charges a Gemini request. */
function dlgSharedHash(list){
  const s=JSON.stringify(list.map(d=>[d.id,d.t,d.w,d.l,d.rev||0])), n=s.length;
  let h=2166136261;for(let i=0;i<n;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
  return String(n)+'-'+(h>>>0).toString(36);
}
function dlgSharedLineId(id,i){
  const s=String(id)+'|'+i;let h=2166136261;
  for(let j=0;j<s.length;j++){h^=s.charCodeAt(j);h=Math.imul(h,16777619);}
  return 'c'+(h>>>0).toString(36);
}
function dlgSyncApproved(){
  if(!STATE||!STATE.profiles||!STATE.profiles[STATE.active])return {words:0,sentences:0};
  const cache=localStorage.getItem('ptDLG'); if(!cache)return {words:0,sentences:0};
  const approved=dlgCom(), p=curP(), stamp=dlgSharedHash(approved);
  if(p.sharedDialogueVersion===stamp)return {words:0,sentences:0};
  p.myWords=p.myWords||[];
  dlgMigrateWords(p);
  p.publicSentences=p.publicSentences||[];
  p.sharedRetiredSrs=p.sharedRetiredSrs||{};
  p.sharedRetiredWords=p.sharedRetiredWords||{};
  const validIds=new Set(approved.map(d=>String(d.id)));
  // Remove withdrawn community content, leaving personal lessons/sentences untouched.
  const oldSharedWords=p.myWords.filter(w=>w.source==='approved');
  // Keep previous entries until their surviving published source is known; SRS IDs must not reset.
  const previousSentences=new Map(p.publicSentences.map(s=>[s.id,s]));
  const byId=new Map();let added=0;
  const actualApprovedWordKeys=new Set();
  for(const d of approved){
    if(!d||!d.id||!Array.isArray(d.l))continue;
    const rows=d.l.slice(0,14);
    for(let i=0;i<rows.length;i++){
      const x=rows[i];if(!Array.isArray(x)||typeof x[1]!=='string'||typeof x[2]!=='string'||!x[1].trim()||!x[2].trim())continue;
      const prior=[...previousSentences.values()].find(y=>y.storyId===String(d.id)&&y.p===String(x[1]).slice(0,200)&&y.m===String(x[2]).slice(0,200));
      const initial=dlgSharedLineId(d.id,i);
      const id=prior?prior.id:previousSentences.has(initial)?dlgSharedLineId(d.id,i+'|'+x[1]+'|'+x[2]):initial;
      byId.set(id,{id,p:String(x[1]).slice(0,200),m:String(x[2]).slice(0,200),r:'',storyId:String(d.id),title:String(d.t||'حوار معتمد').slice(0,60),public:1});
      if(!p.srs['S'+id+'u0'])p.srs['S'+id+'u0']=p.sharedRetiredSrs['S'+id+'u0']||{b:0,d:todayN()};
    }
    const existing=new Set(p.myWords.map(w=>dlgWordKey(w.p)));
    for(const [pt,m,r] of dlgCleanWords(d.w)){
      const k=dlgWordKey(pt);actualApprovedWordKeys.add(k);if(existing.has(k)){const prev=p.myWords.find(w=>dlgWordKey(w.p)===k);if(prev&&prev.source==='approved'){prev.sharedStoryId=String(d.id);prev.dialogueId='c_'+d.id;prev.m=m;prev.r=r;}continue;}
      const priorWord=p.sharedRetiredWords[k];
      const did=priorWord&&priorWord.did?priorWord.did:(++p.dialogueWordSeq).toString(36);
      const w={p:pt,m,r,did,dialogueTrackV4:1,ts:Date.now(),source:'approved',dialogueId:'c_'+d.id,sharedStoryId:String(d.id)};
      p.myWords.push(w);existing.add(k);added++;
      if(!p.srs['D'+did+'u0'])p.srs['D'+did+'u0']=p.sharedRetiredSrs['D'+did+'u0']||{b:0,d:todayN()};
    }
  }
  // Approved revisions may change a list of words; withdraw only stale community-only words.
  p.myWords=p.myWords.filter(w=>w.source!=='approved'||(validIds.has(String(w.sharedStoryId))&&actualApprovedWordKeys.has(dlgWordKey(w.p))));
  // All approved lines, with stable per-user review identity. Unapproved and deleted lines are absent.
  p.publicSentences=[...byId.values()];
  for(const old of oldSharedWords){
    if(!p.myWords.includes(old) && !p.myWords.some(w=>dlgWordKey(w.p)===dlgWordKey(old.p))){
      p.sharedRetiredWords[dlgWordKey(old.p)]={p:old.p,did:old.did};
      if(p.srs['D'+old.did+'u0'])p.sharedRetiredSrs['D'+old.did+'u0']=p.srs['D'+old.did+'u0'];
      delete p.srs['D'+old.did+'u0'];
    }
  }
  for(const old of previousSentences.values())if(!byId.has(old.id)){if(p.srs['S'+old.id+'u0'])p.sharedRetiredSrs['S'+old.id+'u0']=p.srs['S'+old.id+'u0'];delete p.srs['S'+old.id+'u0'];}
  if(Object.keys(p.sharedRetiredSrs).length>1000){const keys=Object.keys(p.sharedRetiredSrs);keys.slice(0,keys.length-1000).forEach(k=>delete p.sharedRetiredSrs[k]);}
  // Recreate public sentence questions and make all imported vocabulary testable.
  try{SPOOL=null;}catch(e){}
  try{Object.keys(POOL).forEach(k=>delete POOL[k]);}catch(e){}
  p.sharedDialogueVersion=stamp;
  persist();
  return {words:added,sentences:p.publicSentences.length};
}
function dlgReg(){ window.STORIES=window.STORIES||{}; Object.keys(STORIES).filter(k=>/^u_|^c_/.test(k)).forEach(k=>delete STORIES[k]); dlgMine().forEach(d=>STORIES['u_'+d.id]={t:d.t,l:d.l,q:d.q||[]}); dlgCom().forEach(d=>STORIES['c_'+d.id]={t:d.t,l:d.l,q:d.q||[]}); dlgSyncApproved(); }
function dlgFetch(force){ dlgSyncApproved(); const u=msgUrl(); if(!u||!IS_APP) return Promise.resolve(); let c=null; try{ c=JSON.parse(localStorage.getItem('ptDLG')||'null'); }catch(e){} if(c&&!force&&Date.now()-c.t<15*60*1000) return Promise.resolve();
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'dlgs'})}).then(r=>r.json()).then(r=>{ if(r&&r.ok){ localStorage.setItem('ptDLG',JSON.stringify({t:Date.now(),list:r.list||[]})); dlgReg(); } }).catch(()=>{}); }
function dlgOk(d){ return d&&typeof d.t==='string'&&Array.isArray(d.l)&&d.l.length>=2&&d.l.every(x=>Array.isArray(x)&&x.length>=3&&x.every(y=>typeof y==='string'&&y.trim())); }
async function dlgConvert(src, isTranscript){
  const sample=await getSample(); if(!sample) throw {code:'nokey'};
  const r=await sample.json(`Turn the following ${isTranscript?'role-play transcript (fix the learner\'s mistakes)':'dialogue written in Arabic by a learner'} into a short, natural dialogue in everyday spoken BRAZILIAN Portuguese for Arabic-speaking learners at level ${lvText()}.
Rules: keep the same story and meaning; 2 speakers; at most 12 lines; short real-life sentences; always correct accents (você, está, não, é). Replace any real personal names with common Brazilian first names, and remove any phone numbers, addresses, emails or other personal data. Arabic must be simple Modern Standard Arabic (not dialect).
Also list in "w" up to 8 useful Portuguese words or short expressions from the dialogue that a learner at this level probably does not know yet, each as ["Portuguese word as used in a dictionary (infinitive for verbs)","short Arabic meaning","pronunciation in Arabic letters, Brazilian accent"].
Return JSON only: {"t":"short Arabic title","w":[["palavra","معنى","نطق"]],"l":[["speaker first name","Portuguese line","Arabic translation"],...],"q":[{"q":"Arabic comprehension question","a":["correct answer","wrong","wrong"],"c":0},{"q":"...","a":["...","...","..."],"c":0}]}
Input:
${String(src).slice(0,3000)}`);
  const d={t:String(r.t||'حوار').slice(0,60),l:(r.l||[]).slice(0,14).map(x=>[String(x[0]||'').slice(0,20),String(x[1]||'').slice(0,200),String(x[2]||'').slice(0,200)]),q:(Array.isArray(r.q)?r.q:[]).filter(q=>q&&q.q&&Array.isArray(q.a)&&q.a.length>=2).slice(0,3),w:(Array.isArray(r.w)?r.w:[]).filter(x=>Array.isArray(x)&&x[0]&&x[1]).slice(0,8).map(x=>[String(x[0]).slice(0,40),String(x[1]).slice(0,60),String(x[2]||'').slice(0,40)])};
  if(!dlgOk(d)) throw {code:'ai_err'}; return d;
}
async function dlgAI(d, instr){
  const sample=await getSample(); if(!sample) throw {code:'nokey'};
  const r=await sample.json(`Here is a learning dialogue (JSON) for Arabic-speaking learners of everyday spoken BRAZILIAN Portuguese:
${JSON.stringify({t:d.t,l:d.l,q:d.q||[]})}
Task: ${instr}
Rules: each line is ["speaker","Portuguese","Arabic"]; Portuguese and Arabic of every line must match in meaning; correct accents; simple Modern Standard Arabic; at most 14 lines; no personal data. Return the full updated dialogue as JSON only in the same format {"t":...,"l":[...],"q":[...]}.`);
  const n={t:String(r.t||d.t).slice(0,60),l:(r.l||[]).slice(0,14).map(x=>[String(x[0]||'').slice(0,20),String(x[1]||'').slice(0,200),String(x[2]||'').slice(0,200)]),q:(Array.isArray(r.q)?r.q:d.q||[]).slice(0,3),w:[]};
  if(!dlgOk(n)) throw {code:'ai_err'}; return n;
}
/* مفردات حوارات المعلم: لا نستبعد كلمات دروس لم يكملها المتعلم بعد. */
function dlgWordKey(pt){ return bare(String(pt||'').trim()).replace(/\s+/g,' '); }
function dlgCleanWords(w){
  if(!Array.isArray(w)) return [];
  const seen=new Set(), out=[];
  for(const x of w){
    if(!Array.isArray(x)||x.length<2) continue;
    const pt=String(x[0]||'').trim().slice(0,40), ar=String(x[1]||'').trim().slice(0,60), pr=String(x[2]||'').trim().slice(0,40);
    if(!/[A-Za-zÀ-ÿ]/.test(pt)||!/[\u0600-\u06FF]/.test(ar)) continue;
    const k=dlgWordKey(pt); if(!k||seen.has(k)) continue;
    seen.add(k); out.push([pt,ar,pr]); if(out.length===8) break;
  }
  return out;
}
function dlgKnownLearned(p){
  const known=new Set();
  // اكتمل الدرس فعلاً؛ لا نعتبر محتوى الدروس المغلقة كلمات درسها المستخدم.
  Object.keys(p.done||{}).forEach(k=>{
    const n=+k; if(!p.done[k]||!Number.isInteger(n)||n<0||n>LAST) return;
    getDay(n).body.forEach(([type,content])=>{
      if(type==='words'&&Array.isArray(content)) content.forEach(w=>known.add(dlgWordKey(w[0])));
    });
  });
  return known;
}
/* One-time migration of already saved dialogue words, per learner profile.
   The original app appended dialogue words after authored lesson vocabulary and
   used L<lesson>u<index> keys, indistinguishable from native lesson keys.
   We copy proven historic progress to stable D IDs before separating banks.
   We never delete old SRS entries, avoiding loss of course progress in collisions. */
function dlgMigrateWords(p){
  p.myWords=p.myWords||[];
  const seenIds=new Set(); let seq=Number.isInteger(p.dialogueWordSeq)?p.dialogueWordSeq:0;
  for(const w of p.myWords){
    if(w.did&&/^[a-z0-9]+$/.test(w.did)&&!seenIds.has(w.did)){
      seenIds.add(w.did);seq=Math.max(seq,parseInt(w.did,36)||0);
    }else w.did='';
  }
  const counts=new Map(), present=new Map();
  for(const w of p.myWords){
    if(!w.did){ do{w.did=(++seq).toString(36)}while(seenIds.has(w.did));seenIds.add(w.did); }
    const n=Number(w.l), valid=Number.isInteger(n)&&n>=0&&n<=LAST;
    if(valid && !present.has(n)){
      const authored=[];
      getDay(n).body.forEach(([t,c])=>{if(t==='words') for(const [pt,r,m] of c){ if(m&&!/^[\d\s.,:()]+$/.test(m)) authored.push(String(pt).toLowerCase()); }});
      present.set(n,new Set(authored)); counts.set(n,authored.length);
    }
    const dest='D'+w.did+'u0';
    if(!w.dialogueTrackV4){
      // Only migrate a previous word's SRS when its original L-index is known.
      if(valid && !present.get(n).has(String(w.p||'').toLowerCase())){
        const index=counts.get(n), old='L'+n+'u'+index, state=p.srs&&p.srs[old];
        if(state && typeof state==='object' && !p.srs[dest]) p.srs[dest]={...state};
        // No curriculum/GWBY entry occupied this position in the old bank:
        // remove its obsolete SRS unit to avoid double counting and phantom daily dues.
        // GWBY is the only possible legacy collision, so preserve old keys if present.
        const hasGlobal=(typeof GWBY!=='undefined' && GWBY[n] && GWBY[n].length>0);
        if(!hasGlobal){
          if(state) delete p.srs[old];
          if(p.wrong) for(const k of Object.keys(p.wrong)){
            if(new RegExp('^L'+n+'[mrlwdockfs]'+index+'$').test(k)){
              const nk='D'+w.did+'w0'; p.wrong[nk]=Math.max(p.wrong[nk]||0,p.wrong[k]||0);delete p.wrong[k];
            }
          }
          if(p.seen) for(const k of Object.keys(p.seen)){
            if(new RegExp('^L'+n+'[mrlwdockfs]'+index+'$').test(k)){
              const nk='D'+w.did+'w0';p.seen[nk]=Math.max(p.seen[nk]||0,p.seen[k]||0);delete p.seen[k];
            }
          }
        }
        counts.set(n,index+1);present.get(n).add(String(w.p).toLowerCase());
      }
      w.dialogueTrackV4=1;
    }else if(valid && !present.get(n).has(String(w.p||'').toLowerCase())){
      counts.set(n,counts.get(n)+1);present.get(n).add(String(w.p).toLowerCase());
    }
    p.srs=p.srs||{};
    if(!p.srs[dest]) p.srs[dest]={b:0,d:todayN()};
  }
  p.dialogueWordSeq=seq;
}
function dlgMigrateAllProfiles(){
  let changed=false;
  for(const p of Object.values(STATE.profiles)){
    const prev=(p.myWords||[]).some(w=>!w.did||!w.dialogueTrackV4);
    dlgMigrateWords(p);
    if(prev) changed=true;
  }
  if(changed) persist();
}
function dlgAddWords(d, id){
  const p=curP(), t=todayN();
  dlgMigrateWords(p);
  const w=dlgCleanWords(d.w); d.w=w;
  const known=dlgKnownLearned(p), existing=new Set((p.myWords||[]).map(x=>dlgWordKey(x.p)));
  p.myWords=p.myWords||[];
  const meta={extracted:w.length,added:0,learned:0,repeated:0,error:''};
  const added=[];
  try{
    for(const [pt,m,r] of w){
      const k=dlgWordKey(pt);
      if(known.has(k)){meta.learned++; continue;}
      if(existing.has(k)){meta.repeated++; continue;}
      const did=(++p.dialogueWordSeq).toString(36);
      const word={p:pt,m,r,did,dialogueTrackV4:1,ts:Date.now(),source:'dialogue',dialogueId:id};
      p.myWords.push(word); existing.add(k); added.push(word);
    }
    if(added.length){
      const all=dialoguePool();
      const newKeys=new Set(added.map(w=>dlgWordKey(w.p)));
      const viable=new Set(all.filter(q=>q.w&&q.w.my&&newKeys.has(dlgWordKey(q.w.p))).map(q=>dlgWordKey(q.w.p)));
      // لا نعلن نجاح إضافة كلمة لا يمتلك لها المحرك أي سؤال مراجعة.
      for(let i=added.length-1;i>=0;i--) if(!viable.has(dlgWordKey(added[i].p))){
        const idx=p.myWords.indexOf(added[i]); if(idx>=0) p.myWords.splice(idx,1);
        added.splice(i,1); meta.error='بعض الكلمات لم تصلح لأسئلة المراجعة';
      }
      dialoguePool().forEach(q=>{
        if(q.w&&q.w.my&&viable.has(dlgWordKey(q.w.p))){
          const u=unitOf(q.key); if(!p.srs[u]) p.srs[u]={b:0,d:t};
        }
      });
    }
    meta.added=added.length;
  }catch(e){
    meta.error='تعذّرت إضافة الكلمات للمراجعة';
    // يتجنب حفظ كلمات ناقصة أو تقديم نتيجة نجاح زائفة.
    for(const w of added){const i=p.myWords.indexOf(w);if(i>=0)p.myWords.splice(i,1);}
    // No lesson POOL is modified by dialogue vocabulary.
    meta.added=0;
  }
  d.wordMeta=meta;
  d.added=meta.added;
  return meta;
}
function dlgSavedSummary(meta){
  if(meta.error) return '⚠️ حُفظ الحوار، لكن '+meta.error;
  if(meta.added) return `✅ حُفظ الحوار + ${meta.added} كلمات جديدة للمراجعة`;
  if(!meta.extracted) return '✅ حُفظ الحوار، لكن لم تُستخرج كلمات. استخدم «استخراج الكلمات» من حواراتي.';
  return `✅ حُفظ الحوار، دون كلمات جديدة (${meta.learned} دُرست سابقًا، ${meta.repeated} مضافة بالفعل).`;
}
function dlgSave(d, share){
  const p=curP(), id=Date.now().toString(36)+Math.random().toString(36).slice(2,7);
  const saved={id,t:d.t,l:d.l,q:d.q||[],w:dlgCleanWords(d.w),ts:Date.now()};
  const meta=dlgAddWords(saved,id); d.added=meta.added; d.wordMeta=meta;
  dlgMine().unshift(saved); if(p.dlgs.length>40) p.dlgs.length=40;
  // تظل جمل الحوار المحفوظة مستقلة عن الكلمات، ولا تؤدي لأي استدعاء API.
  d.l.slice(0,6).forEach(x=>{ try{ if(saveSentence(x[1],x[2],'')===true){ const L=savedList(), sv=L[L.length-1]; if(sv) sv.dlgId=id; } }catch(e){} }); /* جمل الحوار مربوطة به: تُحذف معه */
  persist(); dlgReg();
  if(share&&IS_APP&&msgUrl()) fetch(msgUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'dlg',uid:lgId(),nick:p.lgName||'متعلم',t:saved.t,l:saved.l,q:saved.q,w:saved.w})}).catch(()=>{});
  return 'u_'+id;
}
/* استعادة مفردات الحوار القديم عملية اختيارية، وتستهلك طلب AI واحدًا فقط. */
async function dlgRecoverWords(d){
  const sample=await getSample(); if(!sample) throw {code:'nokey'};
  const text=d.l.map(x=>x[1]+' = '+x[2]).join('\n').slice(0,4000);
  const r=await sample.json(`Extract up to 8 useful words/short expressions for an Arabic speaker learning BRAZILIAN Portuguese from the following dialogue ONLY. Prefer useful words not obvious to a beginner. Each item is [Portuguese word or short phrase, short Arabic meaning, Brazilian pronunciation written in Arabic letters]. Return JSON only: {"w":[["palavra","معنى","نطق"]]}. No names, phone numbers, addresses or personal information. Dialogue:\n${text}`);
  d.w=dlgCleanWords(r&&r.w);
  const meta=dlgAddWords(d,d.id);
  persist(); dlgReg();
  return meta;
}
function dlgWordsReview(box,back){
  const qs=shuffle(dialoguePool());
  if(!qs.length){ toastMini('ليس لديك كلمات من الحوارات لاختبارها'); return; }
  box.innerHTML='<div class="stitle">📝 مراجعة كلمات حواراتي</div><div id="dQ"></div>';
  player(box.querySelector('#dQ'),qs.slice(0,Math.min(25,qs.length)),{xp:5,onDone:r=>{
    box.innerHTML=`<div class="center"><h2>✅ ${r.right} من ${r.total}</h2><button class="btn wide" id="drAgain">اختبار آخر</button><button class="btn sec wide" id="drBack">رجوع لكلماتي</button></div>`;
    box.querySelector('#drAgain').onclick=()=>dlgWordsReview(box,back);
    box.querySelector('#drBack').onclick=back;
  }});
}

/* مفرداتي ملك لقسم كلمات الدروس، وليس لتبويبات الحوارات. */
function dlgOpenMyWords(){
  dlgSyncApproved();TUT.tab='phr'; TUT.ptab='words'; TUT.phr=null;
  if(location.hash==='#tutor') tutorPage('#tutor');
  else go('tutor');
}
function dlgWordsTab(box){
  dlgSyncApproved();const w=curP().myWords||[];

    box.innerHTML=`<div class="why">📗 <b>كلماتي</b> — ${w.length} كلمة نشطة في اختبار الحوارات ومراجعتها المستقلين عن الدروس، دون تغيير قائمة كلمات الدروس.</div>${w.length?`<button class="btn wide" id="dRev">📝 اختبر كلماتي</button>`:''}
      <div class="words" style="margin-top:8px">${w.length?w.slice().reverse().map(x=>{const story=dlgMine().find(d=>d.id===x.dialogueId)||dlgCom().find(d=>'c_'+d.id===x.dialogueId);return `<div class="w"><button class="say" data-say="${esc(x.p)}">🔊</button><div class="txt"><div class="p pt" dir="ltr">${esc(x.p)}</div>${x.r?`<div class="r">${esc(x.r)}</div>`:''}<div class="m">${esc(x.m)}</div><div class="small">🎭 ${esc(story?story.t:'حوار محفوظ')} · مسار حواراتي</div></div><button class="pchip" data-link="${esc(String(x.did))}">${Number.isInteger(x.lessonLink)&&x.lessonLink>=0?'📚 درس '+x.lessonLink:'🔗 ربط بدرس'}</button></div>`;}).join(''):'<div class="center"><p>لا توجد كلمات محفوظة بعد. كلمات الحوارات التي يعتمدها المدير ستظهر هنا تلقائيًا عند الاتصال بالإنترنت.</p></div>'}</div>
      <div class="why" style="margin-top:12px">🌍 كلمات الحوارات المعتمدة تُضاف تلقائيًا لكل حساب عند الاتصال بالإنترنت، دون طلب من Gemini. الجمل المعتمدة موجودة في «⭐ جملي» وفي اختبارات المراجعة.</div>`;
    box.querySelectorAll('[data-link]').forEach(b=>b.onclick=async()=>{
      const w=(curP().myWords||[]).find(w=>String(w.did)===b.dataset.link);if(!w)return;
      const old=Number.isInteger(w.lessonLink)?w.lessonLink:null;
      const v=await askText(`ربط الكلمة «${w.p}» بدرس مناسب (رقم من 0 إلى ${LAST}). اتركه فارغًا لإلغاء الربط. الربط للكلمة فقط وليس جملة الحوار.`,old===null?'':String(old));
      if(v===null || v===undefined)return;
      const n=String(v).trim()===''?null:Number(String(v).trim());
      if(n!==null&&(!Number.isInteger(n)||n<0||n>LAST)){toastMini('رقم الدرس غير صحيح');return;}
      if(n!==null){const ok=await confirmBox(`إضافة كلمة «${esc(w.p)}» فقط إلى أسئلة الدرس ${n}: ${esc(getDay(n).t)}؟ الجمل لا تُضاف.`);if(!ok)return;}
      if(old!==null)delete POOL[old];if(n!==null)delete POOL[n];
      if(n===null)delete w.lessonLink;else w.lessonLink=n;
      persist();dlgWordsTab(box);
    });
    if(box.querySelector('#dRev')) box.querySelector('#dRev').onclick=()=>dlgWordsReview(box,dlgOpenMyWords);
    if(!box.dataset.sharedFetched){box.dataset.sharedFetched='1';dlgFetch(true).then(()=>{ if(box.isConnected&&TUT.ptab==='words')dlgWordsTab(box); });}
}
function dlgShow(box,key,back){ storyStep(box,key,back,'',l=>`<div class="qbar"><button class="btn wide" id="nx">${l||'رجوع ←'}</button></div>`,()=>{}); }
function dlgSaveBox(d, after){
  const m=document.createElement('div'); m.className='modal';
  m.innerHTML=`<div class="mbox"><b>💾 حفظ الحوار</b><label class="small" style="display:block;margin-top:6px">اسم الحوار (يمكنك تغييره):<input class="inp" id="dT" maxlength="60" value="${esc(d.t)}" style="width:100%"></label><div class="dlg" style="max-height:45vh;overflow:auto;margin:8px 0">${d.l.map(([w,pt,ar])=>`<div class="bub"><div class="who">${esc(w)}</div><div class="pt" dir="ltr">${esc(pt)}</div><div class="small">${esc(ar)}</div></div>`).join('')}</div>
  ${IS_APP?`<label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="dShare" checked> اقترحه على PortuBora ليستفيد منه كل المتعلمين</label>`:''}
  <button class="btn wide" id="dOk" style="margin-top:8px">💾 احفظه في حواراتي</button><button class="btn sec wide" id="dNo" style="margin-top:6px">إلغاء</button></div>`;
  document.body.appendChild(m);
  m.querySelector('#dNo').onclick=()=>m.remove();
  m.querySelector('#dOk').onclick=()=>{ const tv=m.querySelector('#dT').value.trim(); if(tv) d.t=tv; const sh=m.querySelector('#dShare'); const key=dlgSave(d, sh?sh.checked:false); m.remove(); sfxWin(); toastMini(dlgSavedSummary(d.wordMeta)); after&&after(key); const note=document.createElement('div'); note.className='modal'; note.innerHTML=`<div class="mbox"><b>نتيجة حفظ الحوار</b><p>${esc(dlgSavedSummary(d.wordMeta))}</p><div class="small">المستخرجة: ${d.wordMeta.extracted} · المضافة: ${d.wordMeta.added} · موجودة بدروس مكتملة: ${d.wordMeta.learned} · مكررة: ${d.wordMeta.repeated}</div><button class="btn wide" id="goMyWords" style="margin-top:10px">📗 افتح كلماتي بجوار كلمات الدروس</button><button class="btn sec wide" id="goClose" style="margin-top:6px">إغلاق</button></div>`; document.body.appendChild(note); note.querySelector('#goMyWords').onclick=()=>{note.remove();dlgOpenMyWords();}; note.querySelector('#goClose').onclick=()=>note.remove(); };
}
async function dlgFromRole(btn){
  const tr=TUT.turns.map(t=>(t.who==='me'?'Learner: ':'Other: ')+(t.fix||t.pt)).join('\n'); if(TUT.turns.length<3){ toastMini('أكمل الحوار قليلًا أولًا'); return; }
  btn.disabled=true; btn.textContent='⏳ المعلم يرتّب الحوار…';
  try{ const d=await dlgConvert(`Scene: ${TUT.scen[2]}\n${tr}`, true); dlgSaveBox(d); }catch(e){ toastMini(capFor((e&&e.code)||'ai_err')); }
  btn.disabled=false; btn.textContent='💾 احفظ الحوار';
}
function dlgPage(tab){
  dlgReg(); tab=tab||'mine';
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🎭 الحوارات</div></div><div class="seg"><button data-dt="mine">🎭 حواراتي</button><button data-dt="new">✍️ اكتب حوارًا</button><button data-dt="com">💬 المتعلمين</button></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go('tutor'); document.querySelectorAll('[data-dt]').forEach(b=>{ b.classList.toggle('on',b.dataset.dt===tab); b.onclick=()=>dlgPage(b.dataset.dt); });
  const box=$('#stp'), back=()=>dlgPage(tab);
  if(tab==='words'){dlgOpenMyWords();return;}
  const list=(L,pre,empty,del)=>{ box.innerHTML=L.length?L.map(d=>`<div class="card rowcard" style="display:flex;align-items:center"><button class="link" data-o="${pre+d.id}" style="flex:1;text-align:right"><b>🎭 ${esc(d.t)}</b><br><small>${d.l.length} سطر${d.nick?' · من: '+esc(d.nick):''}</small></button>${del?`<button class="pchip" data-xw="${d.id}" title="إعادة استخراج الكلمات (طلب AI واحد)">📗 ${d.wordMeta&&d.wordMeta.added?d.wordMeta.added+' كلمة':'استخرج'}</button><button class="pchip" data-ren="${d.id}">✏️</button><button class="pchip" data-del="${d.id}">🗑️</button>`:''}</div>`).join(''):`<div class="center"><div class="bigemo">🎭</div><p>${empty}</p></div>`;
    box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>dlgShow(box,b.dataset.o,back));
    box.querySelectorAll('[data-xw]').forEach(b=>b.onclick=async()=>{
      const d=dlgMine().find(x=>x.id===b.dataset.xw); if(!d) return;
      const ok=await confirmBox('إعادة استخراج كلمات هذا الحوار عبر المعلم تستهلك طلبًا واحدًا من الرصيد اليومي (أو مفتاحك الخاص). هل تريد المتابعة؟');
      if(!ok) return;
      b.disabled=true; b.textContent='⏳';
      try{ const m=await dlgRecoverWords(d); toastMini(dlgSavedSummary(m)); dlgPage('mine'); }
      catch(e){ b.disabled=false; b.textContent='📗 استخرج'; toastMini(capFor(e&&e.code||'ai_err')); }
    });
    box.querySelectorAll('[data-ren]').forEach(b=>b.onclick=async()=>{ const d=dlgMine().find(x=>x.id===b.dataset.ren); const t=await askText('اسم الحوار',d.t); if(!t) return; d.t=t.slice(0,60); persist(); dlgReg(); back(); });
    box.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{ const id=b.dataset.del, p=curP(), ws=(p.myWords||[]).filter(w=>w.source==='dialogue'&&w.dialogueId===id); if(!(await confirmBox('حذف هذا الحوار'+(ws.length?` ومعه ${ws.length} كلمة استُخرجت منه`:'')+' وجمله وأسئلتها في المراجعة؟'))) return; const dg=dlgMine().find(x=>x.id===id); p.dlgs=dlgMine().filter(x=>x.id!==id); /* جمل الحوار المحفوظة تُحذف معه (المربوطة به، أو المطابقة لسطوره في النسخ القديمة) */ try{ const lines=new Set(((dg&&dg.l)||[]).map(x=>String(x[1]||'').trim())); savedList().filter(x=>x.dlgId===id||(!x.dlgId&&lines.has(String(x.p||'').trim()))).forEach(x=>unsave(x.id)); }catch(e){} if(ws.length){ const dids=new Set(ws.map(w=>'D'+w.did)); p.myWords=p.myWords.filter(w=>!ws.includes(w)); ['wrong','srs'].forEach(f=>{ if(p[f]) Object.keys(p[f]).forEach(k=>{ if([...dids].some(d=>k.startsWith(d))) delete p[f][k]; }); }); } persist(); try{ window.__portuResetProfileCaches&&__portuResetProfileCaches(); }catch(e){} try{ dlgReg(); }catch(e){} try{ SPOOL=null; }catch(e){} toastMini('🗑️ حُذف الحوار وكلماته وأسئلته'); back(); }); };
  if(tab==='mine') return list(dlgMine(),'u_','لم تحفظ حوارات بعد. اكتب حوارًا بالعربي، أو احفظ حوارك مع المعلم من «🎭 حوار».',true);
  if(tab==='com'){ list(dlgCom(),'c_','لا توجد حوارات من المتعلمين بعد.'); dlgFetch(true).then(()=>{if(box.isConnected)list(dlgCom(),'c_','لا توجد حوارات من المتعلمين بعد.');}); return; }
  box.innerHTML=`<div class="why">✍️ اكتب حوارًا قصيرًا بالعربي بين شخصين عن موقف تعيشه، والمعلم يحوّله لبرتغالي برازيلي صحيح بالنطق والترجمة.<br><small>لا تكتب أسماء حقيقية أو أرقام هواتف.</small></div>
  <textarea class="wi ar" id="dIn" style="height:180px" placeholder="مثال:&#10;أنا: صباح الخير، أريد دواء للصداع.&#10;الصيدلي: لدي هذا الدواء، تناول قرصًا كل ثماني ساعات.&#10;أنا: بكم؟&#10;الصيدلي: 15 ريال."></textarea>
  <button class="btn wide" id="dGo" style="margin-top:8px">✨ حوّله لبرتغالي</button><div id="dMsg" class="small center" style="margin-top:6px"></div>`;
  $('#dGo').onclick=async()=>{ const v=$('#dIn').value.trim(); if(v.length<15){ $('#dMsg').textContent='اكتب الحوار أولًا'; return; } $('#dGo').disabled=true; $('#dMsg').textContent='⏳ المعلم يكتب الحوار بالبرتغالي…';
    try{ const d=await dlgConvert(v,false); dlgSaveBox(d, key=>{ dlgPage('mine'); setTimeout(()=>dlgShow($('#stp'),key,()=>dlgPage('mine')),50); }); $('#dMsg').textContent=''; }catch(e){ $('#dMsg').textContent=capFor((e&&e.code)||'ai_err'); }
    $('#dGo').disabled=false; };
}
/* لوحة الإدارة: الحوارات المقترحة */
function dlgAdminCard(){ return `<div class="card"><b>🎭 حوارات مقترحة من المتعلمين</b> <button class="btn sec sm" id="dBackfill" title="استكمال مفردات حوار قديم معتمد واحد في كل مرة">📗 استكمال كلمات حوار قديم</button> <button class="btn sec sm" id="dRel">🔄</button><div id="dPend" class="small" style="margin-top:8px">${msgUrl()?'جارٍ التحميل…':'جهّز الرابط أولًا.'}</div></div><div class="card"><b>✅ الحوارات المعتمدة — تعديل أو سحب النشر</b><div class="small">أي تعديل على الحوار المعتمد يُنشر لكل المستخدمين في المزامنة التالية. تعديل الأسطر يعيد استخراج الكلمات قبل النشر، ولا يمس درجات المراجعة للمحتوى غير المتغير.</div><div id="dApproved" class="small" style="margin-top:8px">جارٍ تحميل الحوارات المعتمدة…</div></div>`; }
function dlgApprovedEditor(d, onSaved){
  const mm=document.createElement('div');mm.className='modal';
  mm.innerHTML=`<div class="mbox admin-dialog-editor"><div class="admin-editor-head"><b>✏️ تعديل الحوار المعتمد</b><button class="admin-icon-btn" id="aCancel" aria-label="إغلاق">✕</button></div><label class="small admin-label">عنوان الحوار<input class="inp" id="aT" value="${esc(d.t)}" style="width:100%"></label>
  ${d.l.map((x,i)=>`<div class="admin-edit-line"><b>السطر ${i+1} — ${esc(x[0])}</b><label class="small admin-label">الترجمة العربية<input class="inp ar" data-ai="${i}" value="${esc(x[2])}" style="width:100%"></label><label class="small admin-label">البرتغالية البرازيلية<input class="inp pt" dir="ltr" data-pi="${i}" value="${esc(x[1])}" style="width:100%"></label></div>`).join('')}
  <p class="small">عدّل لغة واحدة في كل سطر؛ تُترجم اللغة الأخرى آليًا، ثم تراجع النتيجة قبل نشرها. تعديل العنوان فقط لا يحتاج Gemini.</p>
  <div id="aPreview" class="admin-preview" hidden></div><div class="admin-editor-actions"><button class="btn" id="aSave">✨ ترجمة ومعاينة</button><button class="btn sec" id="aClose">إلغاء</button></div><div class="small center" id="aMsg" role="status"></div></div>`;
  document.body.appendChild(mm);
  const close=()=>mm.remove();mm.querySelector('#aCancel').onclick=close;mm.querySelector('#aClose').onclick=close;
  let preview=null,rawKey='';
  const failMsg={both_changed:'غيّرت العربي والبرتغالي في نفس السطر. عدّل لغة واحدة فقط، وسأترجم الأخرى تلقائيًا.',translation_invalid:'لم تُرجع الترجمة الآلية نصًا صالحًا. لم يُنشر شيء؛ حاول مرة أخرى.',nokey:'مفتاح Gemini الإداري غير مضبوط.',stale:'الحوار تغير من جهاز آخر. أغلق النافذة وافتح أحدث نسخة.',preview_required:'لا يمكن نشر تعديل الجمل دون معاينة الترجمة أولًا.',words_missing:'فشل استخراج الكلمات الجديدة. لم يُنشر التعديل.'};
  mm.querySelector('#aSave').onclick=async()=>{
    const title=mm.querySelector('#aT').value.trim();if(!title){mm.querySelector('#aMsg').textContent='أدخل عنوان الحوار';return;}
    const lines=d.l.map(x=>x.slice());mm.querySelectorAll('[data-pi]').forEach(inp=>lines[+inp.dataset.pi][1]=inp.value.trim());mm.querySelectorAll('[data-ai]').forEach(inp=>lines[+inp.dataset.ai][2]=inp.value.trim());
    if(lines.some(x=>!x[1]||!x[2])){mm.querySelector('#aMsg').textContent='لا تترك أي سطر فارغًا';return;}
    const changed=JSON.stringify(lines)!==JSON.stringify(d.l),key=JSON.stringify([title,lines]);
    const btn=mm.querySelector('#aSave'),msg=mm.querySelector('#aMsg'),pre=mm.querySelector('#aPreview');
    btn.disabled=true;
    try{
      if(changed&&(!preview||rawKey!==key)){
        msg.textContent='⏳ جارٍ ترجمة الأسطر المعدّلة باستخدام Gemini…';pre.hidden=true;
        const out=await adminPost({op:'dlgpreview',id:d.id,baseRev:d.rev||0,l:lines});
        if(!out.ok)throw Error(out.err||'translation_invalid');
        preview=out;rawKey=key;
        pre.innerHTML='<b>راجع الترجمة الجديدة قبل النشر:</b>'+out.l.map((x,i)=>`<div class="admin-preview-line"><b>السطر ${i+1} — ${esc(x[0])}</b><div class="pt" dir="ltr">${esc(x[1])}</div><div>${esc(x[2])}</div></div>`).join('');
        pre.hidden=false;btn.textContent='✅ اعتماد ونشر الترجمة';msg.textContent='راجع كل سطر ثم اضغط نشر. لم تُحفظ التعديلات بعد.';return;
      }
      msg.textContent=changed?'⏳ حفظ الحوار مع تحديث الكلمات…':'⏳ حفظ اسم الحوار…';
      const z=await adminPost({op:'dlgupd',id:d.id,t:title,baseRev:d.rev||0,...(changed?{l:preview.l,previewToken:preview.previewToken}:{})});
      if(!z.ok)throw Error(z.err||'save_failed');
      close();toastMini('✅ نُشرت التعديلات بعد المعاينة');await dlgFetch(true);onSaved();
    }catch(e){const err=String(e.message||e);msg.textContent='⚠️ '+(failMsg[err]||'تعذر الحفظ: '+err);preview=null;rawKey='';pre.hidden=true;btn.textContent='✨ ترجمة ومعاينة';}
    finally{btn.disabled=false;}
  };
}
function dlgApprovedBind(){
  const area=$('#dApproved');if(!area)return Promise.resolve();
  return adminPost({op:'dlgs'}).then(r=>{
    if(!r.ok)throw Error(r.err||'load');const list=r.list||[];
    area.innerHTML=list.length?list.map(d=>`<div class="admin-approved-card"><div class="admin-approved-title"><b>🎭 ${esc(d.t)}</b><span class="small">${d.l.length} جمل · ${dlgCleanWords(d.w).length} كلمات · إصدار ${d.rev||0}</span></div><div class="admin-approved-actions"><button class="admin-action edit" data-aedit="${esc(d.id)}">✏️ تعديل</button><button class="admin-action remove" data-adel="${esc(d.id)}">🗑️ سحب النشر</button></div></div>`).join(''):'لا توجد حوارات معتمدة بعد.';
    area.querySelectorAll('[data-aedit]').forEach(b=>b.onclick=()=>{const d=list.find(x=>x.id===b.dataset.aedit);if(d)dlgApprovedEditor(d,dlgApprovedBind);});
    area.querySelectorAll('[data-adel]').forEach(b=>b.onclick=async()=>{
      const d=list.find(x=>x.id===b.dataset.adel);if(!d)return;
      if(!await confirmBox('هل تؤكد حذف «'+esc(d.t)+'» من حوارات جميع المستخدمين؟ سيختفي من المحتوى العام بعد المزامنة، ولن تُحذف درجات المتعلم الخاصة.'))return;
      b.disabled=true;try{const z=await adminPost({op:'dlgdel',id:d.id});if(!z.ok)throw Error(z.err||'خطأ');await dlgFetch(true);await dlgApprovedBind();toastMini('✅ سُحب الحوار من النشر');}catch(e){toastMini('تعذر الحذف: '+String(e.message||e));b.disabled=false;}
    });
  }).catch(()=>{area.textContent='تعذّر تحميل الحوارات المعتمدة. تحقق من سكربت الإدارة.';});
}
function dlgAdminBind(){
  const el=$('#dPend'); if(!el||!msgUrl()) return; let stop=null;
  const load=()=>adminPost({op:'dlgp'}).then(r=>{ if(!r.ok){ el.textContent=r.err==='key'?'حدّث كود الـ Script أولًا.':'تعذّر التحميل'; return; } const L=r.list||[];
    el.innerHTML=L.length?L.map(d=>`<div style="border-bottom:1px solid var(--line);padding:8px 0"><b>🎭 ${esc(d.t)}</b> <small>· من: ${esc(d.nick||'متعلم')} · ${dlgCleanWords(d.w).length} كلمات مرفقة</small>${d.l.map(x=>`<div style="margin:3px 0"><b>${esc(x[0])}:</b> ${esc(x[2])}<div class="pt small" dir="ltr">${esc(x[1])}</div></div>`).join('')}
      <div class="row2" style="margin-top:6px"><button class="btn sm" data-dok="${esc(d.id)}">✅ أضف للكل</button><button class="btn sec sm" data-dpl="${esc(d.id)}">🔊 اسمع</button><button class="btn sec sm" data-ddel="${esc(d.id)}">🗑️ تجاهل</button></div><div class="row2" style="margin-top:6px"><button class="btn sec sm" data-ded="${esc(d.id)}">✏️ تعديل</button><button class="btn sec sm" data-dai="${esc(d.id)}">✨ حسّنه بالمعلم</button></div><div class="small" id="dm_${esc(d.id)}"></div></div>`).join(''):'لا توجد حوارات مقترحة الآن.';
    el.querySelectorAll('[data-dpl]').forEach(b=>b.onclick=()=>{ if(stop) stop(); const d=L.find(x=>x.id===b.dataset.dpl); stop=playLines(d.l.map(x=>x[1]),()=>{},()=>{}); });
    el.querySelectorAll('[data-dok]').forEach(b=>b.onclick=()=>{ b.disabled=true; adminPost({op:'dlgok',id:b.dataset.dok}).then(z=>{if(!z.ok){b.disabled=false;toastMini('تعذر اعتماد الحوار مع الكلمات: '+(z.err||'خطأ'));return;}dlgFetch(true).then(load);}).catch(()=>{b.disabled=false;toastMini('تعذر الاتصال بالإدارة');}); });
    const upd=(id,n)=>adminPost({op:'dlgupd',id,t:n.t,l:n.l,q:n.q,w:n.w||[]}).then(r=>{ if(r.ok) load(); else $('#dm_'+id).textContent='حدّث كود الـ Script أولًا.'; });
    el.querySelectorAll('[data-dai]').forEach(b=>b.onclick=async()=>{ const d=L.find(x=>x.id===b.dataset.dai), ins=await askText('ماذا تريد من المعلم؟','','مثال: اجعله أعم وأفيد / بسّطه للمبتدئين / أضف سطرين عن الدفع'); if(!ins) return; const m=$('#dm_'+d.id); m.textContent='⏳ المعلم يعدّل الحوار…'; try{ upd(d.id, await dlgAI(d, 'Apply this instruction from the course owner (written in Arabic): '+ins)); }catch(e){ m.textContent=capFor((e&&e.code)||'ai_err'); } });
    el.querySelectorAll('[data-ded]').forEach(b=>b.onclick=()=>{ const d=L.find(x=>x.id===b.dataset.ded), mm=document.createElement('div'); mm.className='modal';
      mm.innerHTML=`<div class="mbox" style="max-height:90vh;overflow:auto"><b>✏️ تعديل الحوار</b><label class="small" style="display:block;margin:6px 0">الاسم<input class="inp" id="eT" value="${esc(d.t)}" style="width:100%"></label>${d.l.map((x,i)=>`<label class="small" style="display:block;margin:4px 0">${esc(x[0])} <span class="pt" dir="ltr">${esc(x[1])}</span><input class="inp ar" data-ei="${i}" value="${esc(x[2])}" style="width:100%"></label>`).join('')}<div class="small">عدّل العربي فقط، والمعلم يترجم الأسطر المعدّلة للبرتغالي.</div><button class="btn wide" id="eOk" style="margin-top:8px">💾 حفظ</button><button class="btn sec wide" id="eNo" style="margin-top:6px">إلغاء</button><div class="small center" id="eM"></div></div>`;
      document.body.appendChild(mm); mm.querySelector('#eNo').onclick=()=>mm.remove();
      mm.querySelector('#eOk').onclick=async()=>{ const n={t:mm.querySelector('#eT').value.trim()||d.t,l:d.l.map(x=>x.slice()),q:d.q||[]}; const ch=[]; mm.querySelectorAll('[data-ei]').forEach(inp=>{ const i=+inp.dataset.ei, v=inp.value.trim(); if(v&&v!==d.l[i][2]){ n.l[i][2]=v; ch.push(i+1); } });
        let out=n; if(ch.length){ mm.querySelector('#eM').textContent='⏳ المعلم يترجم الأسطر المعدّلة…'; try{ out=await dlgAI(n,`The Arabic of lines ${ch.join(', ')} was edited by the course owner. Rewrite the Portuguese of those lines to match the new Arabic exactly; keep all other lines; keep the title "${n.t}".`); out.t=n.t; }catch(e){ mm.querySelector('#eM').textContent=capFor((e&&e.code)||'ai_err'); return; } }
        mm.remove(); upd(d.id,out); }; });
    el.querySelectorAll('[data-ddel]').forEach(b=>b.onclick=()=>{ b.disabled=true; adminPost({op:'dlgdel',id:b.dataset.ddel}).then(load); }); }).catch(()=>{ el.textContent='تعذّر الاتصال'; });
  const oldBtn=$('#dBackfill');if(oldBtn)oldBtn.onclick=()=>{oldBtn.disabled=true;oldBtn.textContent='⏳ جاري الاستكمال…';adminPost({op:'dlgbackfill'}).then(r=>{if(r.ok){toastMini(r.filled?'✅ أضيفت كلمات حوار قديم، المتبقي: '+r.remaining:'✅ كل الحوارات المعتمدة لها كلمات');dlgFetch(true);}else toastMini('⚠️ '+(r.err||'تعذر الاستخراج'));}).catch(()=>toastMini('تعذر الاتصال')).finally(()=>{oldBtn.disabled=false;oldBtn.textContent='📗 استكمال كلمات حوار قديم';});};
  $('#dRel').onclick=()=>{load();dlgApprovedBind();}; load(); dlgApprovedBind();
}
try{ dlgReg(); }catch(e){}

/* Upgrade stored learner profiles without changing any lesson completion data. */
dlgMigrateAllProfiles();
try{dlgSyncApproved();}catch(e){}
