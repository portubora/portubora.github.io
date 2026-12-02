/* 🤖 طبقة الذكاء الاصطناعي بضوابط:
   1) «اشرح لي غلطتي»: شرح عربي قصير بعد الخطأ — لا يقيّم ولا يغيّر المراحل.
   2) جمل جديدة من كلمات المتعلم فقط: يولّدها الذكاء الاصطناعي في الخلفية، ويفحصها البرنامج كلمةً كلمة على قاموس ما درسه؛ المرفوض يُحذف.
      المقبول يُحفظ على الجهاز ويظهر في «تمرين اليوم» حتى بلا إنترنت. */
function aiWhyBtn(){ return '<button class="link sh-why" style="display:block;margin:4px auto 8px">🤔 اشرح لي غلطتي</button>'; }
function aiTxt(h){ const d=document.createElement('div'); d.innerHTML=String(h||''); return d.textContent.replace(/\s+/g,' ').trim(); }
function aiWhySaveButton(out,q,full){
  const i=window.__ncActiveLessonIndex;
  if(!Number.isInteger(i)||typeof ncNotes!=='function'||!String(full||'').trim()||!document.getElementById('ncNb'))return;
  const b=document.createElement('button');b.type='button';b.className='btn sec wide';b.textContent='📌 احفظ الشرح في ملاحظات هذا الدرس';
  b.onclick=()=>{const notes=ncNotes(i),label=aiTxt(q.q);if(notes.some(n=>n.q===label&&n.a===full)){toastMini('هذا الشرح محفوظ بالفعل');return;}
    notes.push({q:label,a:String(full),t:Date.now()});persist();toastMini('✅ حُفظ شرح الخطأ في ملاحظات الدرس');b.disabled=true;b.textContent='✅ محفوظ في ملاحظات الدرس';};
  out.appendChild(b);
}
/* 💬 بعد شرح الخطأ: محادثة متابعة مع المعلم (تسأل وتكمل حتى تفهم) */
function aiWhyMore(out,q,ans,mine,full){ if(typeof aiConv!=='function'||!String(full||'').trim()) return; const b=document.createElement('button'); b.type='button'; b.className='btn sec wide'; b.style.marginTop='6px'; b.textContent='💬 ما زلت لم أفهم؟ اسأل المعلم';
  b.onclick=()=>{ const box=document.createElement('div'); box.className='answer'; b.replaceWith(box); const L=(typeof ncFlat==='function'&&Number.isInteger(window.__ncActiveLessonIndex))?ncFlat()[window.__ncActiveLessonIndex]:null;
    aiConv(box,{q:`لماذا إجابتي «${mine||'—'}» خطأ، والصحيح «${ans}»؟`,a:full,ctx:(L?`The student is in the lesson "${L.t}". `:'')+`Exercise: ${aiTxt(q.q)}. Correct answer: ${ans}. Student's answer: ${mine||'(none)'}.`,save:'📌 احفظ الحوار في ملاحظات هذا الدرس',onSave:(t,T)=>{ const i=window.__ncActiveLessonIndex; if(Number.isInteger(i)&&typeof ncSaveConv==='function') ncSaveConv(T,ncNotes(i),()=>toastMini('✅ حُفظ في ملاحظات الدرس')); else noteSave(T[0].q,t.a); }});
    setTimeout(()=>{ const i=box.querySelector('.fuIn'); if(i) i.focus(); },80); };
  out.appendChild(b); }
async function aiWhy(q,ans,mine,btn){
  const out=document.createElement('div'); out.className='card small'; out.style.cssText='text-align:right;margin:4px 0 8px;max-height:46vh;overflow:auto'; btn.replaceWith(out);
  const k='ptWhy|'+aiTxt(q.q)+'|'+ans+'|'+mine; try{ const c=sessionStorage.getItem(k); if(c){ out.innerHTML=aiHtml(c);aiWhySaveButton(out,q,c); aiWhyMore(out,q,ans,mine,c); return; } }catch(e){}
  const sample=await getSample(); if(!sample){ out.textContent='المعلم الذكي غير متاح هنا.'; return; }
  out.textContent='يفكر… 🤔'; let full='';
  const opts=q.a&&!q.write&&!q.order?`Options shown: ${q.a.map(x=>aiTxt(x)).join(' | ')}\n`:'';
  const tiles=q.order&&q.orderLang==='ar'?`The learner builds the Arabic answer ONLY from these tiles: ${String(q.ans)}${q.extra&&q.extra.length?' (+ distractors: '+q.extra.join(' | ')+')':''}. When you explain, use exactly these Arabic words; never mention an Arabic word that is not in the tiles (e.g. do not say لدى if the tiles use عند).\n`:'';
  const run=async()=>{ try{
      full=await sample(`You are a patient Brazilian Portuguese teacher. An Arabic-speaking learner (level ${lvText()}) answered an exercise wrongly.\nExercise: ${aiTxt(q.q)||'(listening/speaking exercise)'}\n${q.say?`Audio said: ${q.say}\n`:''}${opts}${tiles}Correct answer: ${ans}\nLearner's answer: ${mine||'(no answer)'}\nExplain in simple Modern Standard Arabic (no dialect), in about 6-9 short lines, like a great private tutor: first say exactly what differs in the learner's answer (meaning, spelling, accent, gender, word order or sound); then the real reason behind the correct form (the rule or usage, without inventing reasons); then 2 short examples from this level with pronunciation and meaning; then, if the two words look or sound similar, a short trick to tell them apart. Use only facts about real Brazilian usage; do not invent rules; do not introduce new vocabulary. No greetings. ${typeof PRON_RULE!=='undefined'?PRON_RULE:''}`,{onText:({text})=>{ full=text; out.innerHTML=aiHtml(text); }});
      full=full||out.textContent; out.innerHTML=aiHtml(full); aiWhySaveButton(out,q,full); aiWhyMore(out,q,ans,mine,full); try{ sessionStorage.setItem(k,full); }catch(e){} }
    catch(e){ aiErr(out,e&&e.code,run); } };
  run();
}

/* ===== جمل مولّدة من كلمات المتعلم ===== */
function aiTok(s){ return bare(String(s)).replace(/[^a-z\s-]/g,' ').split(/\s+/).filter(Boolean); }
/* أسماء الأعلام (São Paulo، Lisa…) لا تجعل الكلمة العادية المشابهة «معروفة»: São ≠ são */
function aiTokO(s){ return String(s).replace(/[^A-Za-zÀ-ÿ\s-]/g,' ').split(/\s+/).filter(Boolean); }
const AI_CAP=/^[A-ZÀ-Ý]/;
function aiVAdd(V,s){ V.proper=V.proper||new Set(); V.low=V.low||new Set(); const T=aiTokO(s); T.forEach((t,k)=>{ const b=bare(t).replace(/[^a-z-]/g,''); if(!b) return; const prop=AI_CAP.test(t)&&(k>0||(T[k+1]&&AI_CAP.test(T[k+1]))); if(prop) V.proper.add(b); else { V.low.add(b); V.add(b); } }); }
function aiVFin(V){ if(V.proper) V.proper.forEach(b=>{ if(!V.low.has(b)) V.delete(b); }); return V; }
function aiTokOk(pt,V){ return aiTokO(pt).every((t,k)=>{ const b=bare(t).replace(/[^a-z-]/g,''); if(!b) return true; if(V.has(b)&&(!V.low||V.low.has(b)||!V.proper||!V.proper.has(b))) return true; return !!(V.proper&&V.proper.has(b)&&AI_CAP.test(t)&&k>0); }); }

/* 🔎 فحص الترجمة العربية للجمل المولّدة: يرفض «ابن والرجل» ويصلح «أنا ليس لدي» */
function aiArFix(ar){ return String(ar||'').replace(/^أنا\s+(ليس|لست|لدي|لديّ|عندي)/,'$1').replace(/(^|\s)ليس لدي(\s|$)/g,'$1ليس لديّ$2').trim(); }
function aiArOk(pt,ar){ try{ const P=' '+String(pt).toLowerCase()+' ', A=' '+String(ar)+' ';
  if(/\s(do|da|dos|das)\s/.test(P)&&!/\se\s/.test(P)&&/\sوال(?!د)/.test(A)) return false; /* de+o = إضافة لا «و» */
  return true; }catch(e){ return true; } }
function aiVocab(i,F){ const V=new Set(), __B=aiBlocked(i,F); F.slice(0,i).forEach(l=>(l.deepW||[]).forEach(w=>aiVAdd(V,w))); F.slice(0,i).forEach(l=>(l.items||[]).forEach(it=>{ aiVAdd(V,it.p); (it.ex||[]).forEach(e=>aiVAdd(V,Array.isArray(e)?e[0]:e)); })); aiVFin(V); __B.forEach(t=>V.delete(t)); return V; }
/* كلمات ظهرت مبكرًا لتعليم النطق فقط (مثل já) لا تدخل الجمل المولّدة قبل درس معناها الحقيقي */
function aiBlocked(i,F){ const B=new Set(); try{ const j=F.findIndex(l=>l&&l.t==='الأسبوع الماضي'); if(j<0||i<=j) B.add('ja'); }catch(e){} return B; }
function aiSGet(){ try{ return JSON.parse(localStorage.getItem('ptAiS')||'null')||{i:-1,list:[],t:0}; }catch(e){ return {i:-1,list:[],t:0}; } }
function aiSSet(v){ try{ localStorage.setItem('ptAiS',JSON.stringify(v)); }catch(e){} }
let AIS_BUSY=0;
async function aiSentFill(i,F){
  if(AIS_BUSY||!navigator.onLine) return; const C=aiSGet(), fresh=C.list.filter(x=>!x.u);
  if(C.i===i&&fresh.length>=6) return; if(C.t&&Date.now()-C.t<6*36e5&&C.i===i) return;
  const M=ncM(), prev=F.slice(0,i).flatMap(l=>l.items).filter(it=>M[it.p]); if(prev.length<25) return;
  const sample=await getSample(); if(!sample||!sample.json) return; AIS_BUSY=1;
  try{ const V=aiVocab(i,F), focus=prev.filter(it=>it.k==='w').sort((a,b)=>((M[b.p].x||0)-(M[a.p].x||0))||((M[a.p].st||0)-(M[b.p].st||0))).slice(0,12).map(it=>it.p);
    const words=[...V].slice(0,700);
    const r=await sample.json(`Write 10 short, natural, everyday BRAZILIAN Portuguese sentences (3 to 7 words each) for an Arabic-speaking learner.\nSTRICT RULE: use ONLY words from this allowed list, in exactly these forms (no other words, no other verb forms, no names): ${words.join(', ')}\nEach sentence must contain at least one of these focus words: ${focus.join(', ')}\nGive each sentence a correct translation in simple Modern Standard Arabic. Arabic translation rules: write natural, correct Modern Standard Arabic as a careful translator would (not word by word). Translate do/da/dos/das + noun as an Arabic idafa (o filho do homem = ابن الرجل), never with و. Do not start with أنا before لديّ/ليس لديّ/عندي (write ليس لديّ إخوة, not أنا ليس لدي أخ). When Brazilians use a singular noun generically (não tenho irmão) translate the real meaning. Re-read every translation before answering.\nReturn JSON: {"s":[{"pt":"...","ar":"..."}]}`);
    const L=(r&&r.s)||[], ok=[];
    L.forEach(x=>{ if(!x||!x.pt||!x.ar) return; const pt=String(x.pt).trim(), T=aiTok(pt); if(T.length<3||T.length>8) return; if(!aiTokOk(pt,V)) return; if(!aiArOk(pt,x.ar)) return; x.ar=aiArFix(x.ar); if(ok.some(y=>bare(y.pt)===bare(pt))) return; ok.push({pt,ar:String(x.ar).trim().slice(0,120)}); });
    const keep=C.i===i?C.list.filter(x=>!x.u):[]; aiSSet({i,t:Date.now(),list:keep.concat(ok).slice(-20)});
  }catch(e){ const c=aiSGet(); c.t=Date.now(); aiSSet(c); } finally{ AIS_BUSY=0; } }
/* أسئلة من الجمل المحفوظة (تُستعمل في تمرين اليوم) */
function aiSentQs(i,F,n){ const C=aiSGet(); if(C.i<0) return []; const V=aiVocab(i,F), list=C.list.filter(x=>!x.u&&aiTokOk(x.pt,V)&&aiArOk(x.pt,x.ar)).map(x=>Object.assign({},x,{ar:aiArFix(x.ar)})); if(!list.length) return [];
  const pick=shuffle(list).slice(0,n||2), out=[];
  pick.forEach((x,k)=>{ x.u=1; const others=shuffle(C.list.filter(y=>y!==x)).slice(0,2).map(y=>y.ar);
    if(k%2===0||others.length<2) out.push({t:'ord', q:`رتّب: «${esc(x.ar)}»`, order:1, ans:x.pt, extra:[], say:x.pt, ai:1});
    else out.push({t:'lm', q:'🔊 اسمع واختر المعنى', say:x.pt, a:[x.ar,...others], c:0, ai:1}); });
  aiSSet(C); return out; }
/* ربط: إضافة جملتين مولّدتين إلى تمرين اليوم، وملء المخزون في الخلفية */
(function(){ if(typeof ncDailyQs!=='function') return; const orig=ncDailyQs;
  ncDailyQs=function(i,F){ const q=orig(i,F); try{ const x=aiSentQs(i,F,2); if(x.length) q.splice(Math.min(q.length,6),0,...x); setTimeout(()=>aiSentFill(i,F),3000); }catch(e){} return q; };
  window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ try{ if(typeof ncCan==='function'&&!ncCan()) return; const F=ncFlat(), D=ncDone(), cur=F.findIndex((l,j)=>!D[j]); aiSentFill(cur<0?F.length:cur,F); }catch(e){} },25000));
})();
/* 🤖 جمل الدرس من المعلم الذكي: عند فتح الدرس نطلب جملًا جديدة تجمع كلمات الدرس مع كل ما سبق (أعمار وأعداد وأشخاص مختلفة)،
   تُفحص كلمةً كلمة ولا تمر كلمة لم تُدرَّس، ثم تستعملها تمارين الدرس بدل تكرار الأمثلة الثابتة. */
let AIL_BUSY=0;
function aiLGet(){ try{ return JSON.parse(localStorage.getItem('ptAiL')||'null')||{}; }catch(e){ return {}; } }
function aiLSet(v){ try{ localStorage.setItem('ptAiL',JSON.stringify(v)); }catch(e){} }
async function aiLessonFill(i,F){
  try{ if(AIL_BUSY||!navigator.onLine) return; const L=F[i]; if(!L||L.rev||L.all) return; const c=aiLGet()[i];
    if(c&&(((c.list||[]).length>=6)||Date.now()-(c.t||0)<6*36e5)) return;
    const V=aiVocab(i,F); (L.items||[]).forEach(it=>aiVAdd(V,it.p)); (L.deepW||[]).forEach(w=>aiVAdd(V,w)); aiVFin(V); if(V.size<40) return;
    const sample=await getSample(); if(!sample||!sample.json) return; AIL_BUSY=1;
    const focus=(L.items||[]).map(it=>it.p), words=[...V].slice(0,800);
    const r=await sample.json(`Lesson topic: "${L.t}". New items in this lesson: ${focus.join(' | ')}.\nWrite 16 short, natural, everyday BRAZILIAN Portuguese sentences (3 to 8 words each) for an Arabic-speaking beginner that practise this lesson together with earlier vocabulary. Each sentence must COMBINE a new lesson item with words learned in earlier lessons to make a new, richer sentence (e.g. a family word + a profession, an age, a place, a verb or an adjective the learner already knows). Vary them a lot: statements, questions, negatives, different people (eu, você, ele, ela, nós), different numbers and ages. Do NOT just repeat the lesson items, and never write odd or illogical sentences.\nSTRICT RULE: use ONLY words from this allowed list, in exactly these forms: ${words.join(', ')}\nAt least 12 sentences must contain a word from the new lesson items.\nGive each a correct translation in simple Modern Standard Arabic (no dialect). Arabic translation rules: write natural, correct Modern Standard Arabic as a careful translator would (not word by word). Translate do/da/dos/das + noun as an Arabic idafa (o filho do homem = ابن الرجل), never with و. Do not start with أنا before لديّ/ليس لديّ/عندي (write ليس لديّ إخوة, not أنا ليس لدي أخ). When Brazilians use a singular noun generically (não tenho irmão) translate the real meaning. Re-read every translation before answering.\nReturn JSON: {"s":[{"pt":"...","ar":"..."}]}`);
    const ok=[]; ((r&&r.s)||[]).forEach(x=>{ if(!x||!x.pt||!x.ar) return; const pt=String(x.pt).trim(), T=aiTok(pt); if(T.length<3||T.length>9||!aiTokOk(pt,V)||!aiArOk(pt,x.ar)) return; x.ar=aiArFix(x.ar);
      if(ok.some(y=>bare(y.pt)===bare(pt))||(L.items||[]).some(it=>bare(it.p)===bare(pt))) return; ok.push({pt,ar:String(x.ar).trim().slice(0,120)}); });
    const D=aiLGet(); D[i]={t:Date.now(),list:ok}; Object.keys(D).forEach(k=>{ if(Math.abs(+k-i)>6) delete D[k]; }); aiLSet(D);
  }catch(e){ const D=aiLGet(); D[i]={t:Date.now(),list:(D[i]&&D[i].list)||[]}; aiLSet(D); } finally{ AIL_BUSY=0; } }
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ try{ if(typeof ncPage==='function'){ const op=ncPage; ncPage=function(i){ const r=op.apply(this,arguments); try{ const F=ncFlat(); setTimeout(()=>aiLessonFill(i,F),600); }catch(e){} return r; }; }
  const F=ncFlat(), D=ncDone(), n=F.findIndex((l,j)=>!D[j]&&!l.rev&&!l.all); if(n>0) setTimeout(()=>aiLessonFill(n,F),5000); }catch(e){} },1800));
