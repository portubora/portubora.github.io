/* ui-player.js — مشغّل الأسئلة (جزء من app.js سابقًا) */
/* ================= QUESTION PLAYER ================= */
/* plays qs one at a time; opts: {hearts, xp, onDone(res)} */
function player(box, qs, opts={}){
  // Keep the original generated questions and result, not only a question number.
  // Otherwise randomization would change the answers when Android closes the WebView.
  const PB_QUIZ_ENGINE='pb-6.51-v7-production-first';
  const profile=curP(), sessionId=opts.sessionId||'', prev=profile.quizSession;
  const restored=sessionId && prev && prev.engine===PB_QUIZ_ENGINE && prev.id===sessionId && Array.isArray(prev.qs) && prev.qs.length &&
    Date.now()-(prev.ts||0)<7*864e5 && (!sessionId.startsWith('lesson:') || prev.qs.every(q=>/^L\d/.test(q.key)||q.linkedWord)) ? prev : null;
  if(restored) qs=restored.qs;
  let i=restored?Math.min(qs.length,Math.max(0,restored.i||0)+(restored.answered?1:0)):0;
  let right=restored?restored.right||0:0, hearts=restored?restored.hearts:opts.hearts||0, lost=restored?restored.lost||0:0;
  const res={right:0,total:restored?restored.total:qs.length,lost:0};
  const checkpoint=answered=>{ if(!sessionId) return; profile.quizSession={engine:PB_QUIZ_ENGINE,id:sessionId,qs,i,right,hearts,lost,total:res.total,answered:!!answered,ts:Date.now()}; persist(); };
  const clearCheckpoint=()=>{ if(sessionId && profile.quizSession && profile.quizSession.id===sessionId){ delete profile.quizSession; persist(); } };
  if(sessionId&&!restored) checkpoint(false);
  const CMB={s:0,m:0};
  window.__ncCalm=!!opts.nc;
  if(!opts.nc){ try{ box.classList.add('ncq','pcomp'); }catch(e){} } /* نفس الشكل المضغوط لكل الأدوات: السؤال كله في شاشة واحدة */
  const hud=()=> opts.nc ? '' : opts.hearts ? `<span class="hearts">${'❤️'.repeat(Math.max(0,hearts))}${'🤍'.repeat(Math.max(0,opts.hearts-hearts))}</span>` : `<span class="small">سؤال ${i+1} من ${qs.length}</span>`;
  function show(){
    if(opts.hearts && hearts<=0){ clearCheckpoint(); opts.onFail&&opts.onFail(); return; }
    if(i>=qs.length){ res.right=right; res.lost=lost; clearCheckpoint(); try{ const cmb=document.getElementById('comboB'); if(cmb) cmb.remove(); if(!opts.nc&&typeof fxFinale==='function'&&res.total>=4&&right/res.total>=.7) fxFinale(['louro','yara','thiago','lia','karim','sara'][Math.floor(Math.random()*6)]); }catch(e){} opts.onDone&&opts.onDone(res); return; }
    let q=qs[i];
    const inlineCloze=q&&q.write&&q.t!=='pbdictation'?pbClozeInfo(q):null;
    if(q&&q._pbSentence){try{const p=curP();p.pbSentRecent=p.pbSentRecent||[];const x=bare(q._pbSentence);p.pbSentRecent=[x,...p.pbSentRecent.filter(y=>y!==x)].slice(0,150);persist();}catch(_){}}
    if(q&&q.speak5&&!q._pbSeen){try{const p=curP();p.pbSpeakRecent=p.pbSpeakRecent||[];const now=q.speak5.map(w=>bare(w.p));p.pbSpeakRecent=[...now,...p.pbSpeakRecent.filter(x=>!now.includes(x))].slice(0,45);q._pbSeen=true;persist();}catch(_){}}
    if(Array.isArray(q.a) && typeof q.c==='number' && !q.tf){ const perm=shuffle(q.a.map((_,j)=>j)); q={...q, a:perm.map(j=>q.a[j]), c:perm.indexOf(q.c), _src:qs[i]}; }
    // The spoken-vocabulary deck is a dedicated ONE-SCREEN layout, not a long quiz card.
    box.classList.toggle('pb-five-player',!!q.speak5);
    const ch=(t=>(t&&typeof pbCh==='function')?pbCh(t):t)((typeof charForQ==='function')?(q.ch||(q.speak||q.speak5?'lia':q.match?'yara':q.order||q.pbSlots?'thiago':charForQ(q))):'');
    const useStage=ch&&typeof stageHtml==='function'&&STATE.settings.chars!==false;
    box.innerHTML=`<div class="qhud">${hud()}</div><div class="qcard${useStage?' hasstage':''}">${useStage?stageHtml(ch,`<span class="qq">${q.speak5?'🎙️ انطق الكلمة بالبرتغالية':inlineCloze?inlineCloze.title:q.q}</span>`):`${ch?`<div class="qch">${charSvg(ch,ch==='thiago'?'talk':'teach',56)}<b>${CHARS[ch].n}</b></div>`:''}<div class="qq">${q.speak5?'🎙️ انطق الكلمة بالبرتغالية':inlineCloze?inlineCloze.title:q.q}</div>`}
      ${q.say?`<div class="sayrow"><button class="say huge" data-say="${esc(q.say)}">🔊</button>${q.write||q.say.split(' ').length>2?`<button class="say slow" data-slow="${esc(q.say)}" title="أبطأ">🐢</button>`:''}</div>`:''}
      ${q.hint?`<div class="small center">💡 المعنى: ${esc(q.hint)}</div>`:''}
      ${q.speak5?speakFiveBody(q):q.speak?speakBody(q):q.t==='pbdictation'?pbDictationBody(q):inlineCloze?pbClozeBody(inlineCloze,q):q.pbSlots?pbSlotBody(q):q.match?`<div class="mgrid" id="mg"></div>`:q.write?`<div class="pb-dict-wrap"><div class="pb-dict-line" dir="ltr" lang="pt-BR">${typeBoxes(q.ans,'wbox')}</div></div>`:q.order?`<div class="ansline" id="oAns"></div><div class="bank" id="oBank"></div>`:`<div class="opts">${q.a.map((o,j)=>`<button class="opt${q.aud?' aud':''}" dir="auto" data-o="${j}">${q.aud?`<span class="audl">🔊 ${j+1}</span><span class="audt" hidden>${esc(o)}</span>${opts.nc?`<span class="audok" data-ok="${j}">✓ اختر</span>`:''}`:esc(o)}</button>`).join('')}</div>${q.aud?'<button type="button" class="link" id="audRv" style="display:block;margin:8px auto">👁️ إظهار الإجابات</button>':''}`}
    </div>${q.speak||q.speak5?'':`<div class="qbar">${q.match?'':`<button class="btn wide" id="qCheck" ${q.write&&!inlineCloze&&q.t!=='pbdictation'?'':'disabled'}>${q.write||q.order||q.pbSlots?'تحقّق':'اختر إجابة'}</button>`}</div>`}`;
    linkify(box.querySelector('.qq'));
    /* 👁️ وضع الإدارة: تخطّي السؤال أو كل الأسئلة دون إجابة (لا يُسجَّل تقدّم) */
    try{ if(typeof trOwnerSafe==='function'&&trOwnerSafe()&&!box.querySelector('.admskip')){ const ab=document.createElement('div'); ab.className='admskip'; ab.innerHTML='<button type="button" id="admS1">⏭️ تخطّي السؤال</button><button type="button" id="admSA">⏩ تخطّي الكل</button>';
      const qc=box.querySelector('.qcard'); (qc||box).insertAdjacentElement(qc?'beforebegin':'afterbegin',ab);
      ab.querySelector('#admS1').onclick=()=>{ window.__admSkipped=true; try{ stopListen&&stopListen(); }catch(e){} i++; checkpoint(false); show(); };
      ab.querySelector('#admSA').onclick=()=>{ window.__admSkipped=true; try{ stopListen&&stopListen(); }catch(e){} i=qs.length; show(); }; } }catch(e){}
    /* 🤷 «لا أعلم» في اختبار تحديد المستوى: آخر اختيار دائمًا، وتُحسب إجابة غير صحيحة دون تخمين */
    try{ if(opts.idk&&!box.querySelector('#qIdk')){ const kb=document.createElement('button'); kb.type='button'; kb.id='qIdk'; kb.className='opt'; kb.style.cssText='border:2px dashed #B8C2BC !important;box-shadow:none !important;color:#5E6B62 !important;background:transparent !important'; kb.textContent='🤷 لا أعلم';
      const op=box.querySelector('.opts'); if(op) op.appendChild(kb); else { kb.style.cssText+=';display:block;width:100%;margin:10px 0 0'; const qb=box.querySelector('.qbar'); (qb||box).insertAdjacentElement(qb?'beforebegin':'beforeend',kb); }
      const go1=ev=>{ if(ev){ ev.preventDefault(); ev.stopImmediatePropagation(); } try{ stopListen&&stopListen(); }catch(e){} try{ if(opts.onAnswer) opts.onAnswer(q,false,i); }catch(e){} i++; checkpoint(false); show(); }; setTimeout(()=>{ kb.onclick=go1; },0); } }catch(e){}
    try{ if(window.q2Upd) q2Upd(i,qs.length,CMB.s); if(window.q2Listen) q2Listen(box,q); }catch(e){}
    if(q.say) setTimeout(()=>speak(q.say),250); /* كل سؤال فيه صوت يبدأ صوته وحده */
    let sel=null, wTried=false;
    if(q.aud){ const rv=$('#audRv'); if(rv) rv.onclick=()=>{ box.querySelectorAll('.audt').forEach(t=>t.hidden=false); rv.remove(); }; }
    box.querySelectorAll('.opt').forEach(b=>b.onclick=(ev)=>{ if(q.aud) speak(q.a[+b.dataset.o]); if(opts.nc&&q.aud&&!(ev.target.closest&&ev.target.closest('.audok'))){ box.querySelectorAll('.opt').forEach(x=>x.classList.remove('heard')); b.classList.add('heard'); return; } box.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); sel=+b.dataset.o; const c=$('#qCheck'); c.disabled=false; c.textContent='تحقّق'; });
    let oSel=[], oTiles=null;
    if(q.order){ const W=orderWords(q.ans);
      // Every answer token must occur exactly as often as required; distractors must not duplicate the answer.
      const required=new Set(W.map(x=>String(x).toLocaleLowerCase('pt-BR').trim()));
      const seen=new Set();
      const extras=(q.extra||[]).filter(x=>{const k=String(x).toLocaleLowerCase('pt-BR').trim();if(!k||required.has(k)||seen.has(k))return false;seen.add(k);return true;});
      oTiles=shuffle([...W,...extras].map((t,k)=>({t,k})));
      const drawO=()=>{ const lang=q.orderLang==='ar'?'ar':'pt',dir=lang==='ar'?'rtl':'ltr'; const ansLine=$('#oAns'),bank=$('#oBank'); ansLine.dir=bank.dir=dir; ansLine.lang=bank.lang=lang==='ar'?'ar':'pt-BR'; ansLine.innerHTML=oSel.map((o,k)=>`<button class="tile2 ${lang}" dir="${dir}" data-a="${k}">${esc(o.t)}</button>`).join('')||''; bank.innerHTML=oTiles.map((o,k)=>oSel.includes(o)?`<span class="tile2 ghost">${esc(o.t)}</span>`:`<button class="tile2 ${lang}" dir="${dir}" data-b="${k}">${esc(o.t)}</button>`).join('');
        box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ oSel.push(oTiles[+b.dataset.b]); drawO(); });
        box.querySelectorAll('#oAns [data-a]').forEach(b=>b.onclick=()=>{ oSel.splice(+b.dataset.a,1); drawO(); });
        const c=$('#qCheck'); if(c) c.disabled=!oSel.length; };
      drawO(); }
    if(box.querySelector('.wbox')){ const ck=$('#qCheck'); if(ck) ck.disabled=true; const ins=bindTypeBoxes(box,full=>{ if(ck) ck.disabled=!full; }); ins.forEach(x=>x.addEventListener('keydown',e=>{ if(e.key==='Enter'&&ck&&!ck.disabled) ck.click(); })); }
    const inp=$('#wIn')||box.querySelector('.pb-cloze-input'); if(inp){ const sl=[...box.querySelectorAll('.slot')];
      if(sl.length){ const fill=()=>{ const W=inp.value.replace(/[?!.,;:…]/g,' ').trim().split(/\s+/).filter(Boolean); sl.forEach((s,k)=>{ const t=k===sl.length-1?W.slice(k).join(' '):(W[k]||''); s.textContent=t; s.classList.toggle('filled',!!t); }); }; inp.addEventListener('input',fill); }
      const micQ=(typeof micSupported==='function'&&micSupported())&&!!inp.closest('.pb-dict-line,.pb-cloze-line'); if(!micQ) inp.focus(); inp.addEventListener('keydown',e=>{ if(e.key==='Enter') $('#qCheck').click(); });
      if(opts.nc){ const wrap=box.closest('.ncq')||box; const vis=()=>{ wrap.classList.add('typing'); setTimeout(()=>{ try{ inp.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){} },350); };
        inp.addEventListener('focus',vis); inp.addEventListener('blur',()=>setTimeout(()=>wrap.classList.remove('typing'),200)); if(window.visualViewport){ if(window.__pbVV) visualViewport.removeEventListener('resize',window.__pbVV); window.__pbVV=()=>{ if(document.activeElement===inp) vis(); }; visualViewport.addEventListener('resize',window.__pbVV); } if(!micQ) vis(); } }
    if(q.t==='pbdictation')pbBindDictation(box,q);
    if(inlineCloze)pbBindCloze(box,inlineCloze);
    if(q.speak){ bindSpeak(box, q, (ok,heard)=>finish(ok,false,q.ans, heard?`<div class="small">🎙️ سمعتك تقول: <b dir="ltr">${esc(heard)}</b></div>`:'',heard||''), ()=>{ res.total--; i++; checkpoint(false); show(); }); }
    if(q.speak5){
      pbFitFiveScreen(box); // fits the available Android viewport; no page-level scrolling
      bindSpeakFive(box,q,(state)=>{if(state.skipped>0){res.total--;i++;checkpoint(false);show();return;}finish(true,false,'أتممت الكلمات','', '');},()=>{ res.total--;i++;checkpoint(false);show(); });
    }
    if(q.match){ bindMatch($('#mg'), q, (ok,mist)=>finish(ok,false,'', mist?`<div class="small">أخطأت ${mist} ${mist===1?'مرة':'مرات'} في التوصيل.</div>`:'')); }
    let pbSlotState=null; if(q.pbSlots){pbSlotState=pbBindSlots(box,q,()=>{const b=$('#qCheck');if(b)b.disabled=pbSlotState.values().some(x=>!x);});}
    const ckBtn=$('#qCheck'); if(ckBtn) ckBtn.onclick=()=>{
      let ok, loose=false, ans, mine='';
      let diffHtml='';
      if(q.pbSlots){const selected=pbSlotState&&pbSlotState.values(); if(!selected||selected.some(x=>!x))return;mine=selected.join(' / ');ans=q.ans;ok=selected.every((x,k)=>String(x).normalize('NFC').toLowerCase()===String(q.pbSlots.words[q.pbSlots.missing[k]]).normalize('NFC').toLowerCase());if(!ok)diffHtml=wordDiff(mine,q.pbSlots.missing.map(j=>q.pbSlots.words[j]).join(' '));}
      else if(q.write){ let v=(q.t==='pbdictation'||box.querySelector('.wbox'))?Array.from(box.querySelectorAll('.pb-dict-input')).map(x=>x.value.trim()).join(' '):inp.value; if(!v.trim()) return; mine=v; { const st=x=>String(x).trim().replace(/^(o|a|os|as)\s+/i,''); if(!/^(o|a|os|as)\s/i.test(String(q.ans).trim())&&/^(o|a|os|as)\s/i.test(v.trim())&&!/\s/.test(st(v))) v=st(v); } ok=pbPtAnswerEqual(v,q.ans)||(typeof synOk==='function'&&synOk(v,q.ans)); loose=!ok && bare(v)===bare(q.ans); loose=loose||(!ok&&bare(v).replace(/[?!.,;:…¿¡]/g,'').trim()===bare(q.ans).replace(/[?!.,;:…¿¡]/g,'').trim()); /* اتفاق: خطأ العلامات وحدها يُقبل مع تنبيه «انتبه للعلامات» */ ans=q.ans; ok=ok||loose; const accOnly=!ok&&bare(v).replace(/[?!.,;:…¿¡]/g,'').trim()===bare(q.ans).replace(/[?!.,;:…¿¡]/g,'').trim(); const bagNear=!ok&&q2Bag(v,q.ans); if(!ok&&!wTried&&(accOnly||bagNear||q2Near(v,q.ans))){ wTried=true; sfxBad&&sfxBad(); const ws=String(q.ans).trim().split(/\s+/), ins=[...box.querySelectorAll('.pb-dict-input')]; if(ins.length===ws.length) ins.forEach((x,k)=>{ const st=t=>bare(String(t).replace(/[?!.,;:…¿¡]/g,'')); x.classList.toggle('q2near',(accOnly||bagNear)?String(x.value).toLowerCase().replace(/[?!.,;:…¿¡]/g,'').trim()!==String(ws[k]).toLowerCase().replace(/[?!.,;:…¿¡]/g,'').trim():st(x.value)!==st(ws[k])); });
          let n=box.querySelector('.q2nearmsg'); if(!n){ n=document.createElement('div'); n.className='q2nearmsg'; const qb=box.querySelector('.qbar'); (qb||box).insertAdjacentElement(qb?'beforebegin':'beforeend',n); } n.innerHTML=accOnly?'✏️ انتبه للعلامة فوق الحرف، فهي تغيّر المعنى. صحّحها وحاول مرة أخرى.':bagNear?'✏️ قريبة! الكلمات الملوّنة فيها خطأ في الحروف أو العلامات أو الترتيب. صحّحها وحاول مرة أخرى.':'✏️ قريبة جدًا! فيها حرف أو حرفان خطأ. صحّحها وحاول مرة أخرى.'; const f=box.querySelector('.q2near')||box.querySelector('.pb-dict-input,.pb-cloze-input,#wIn'); if(f){ f.focus(); try{ f.setSelectionRange(f.value.length,f.value.length); }catch(e){} } return; } if(!ok) diffHtml=wordDiff(v,q.ans); }
      else if(q.order){ if(!oSel.length) return; const v=oSel.map(o=>o.t).join(' '); mine=v; ok=orderEqual(v,q.ans)||(Array.isArray(q.alts)&&q.alts.some(a=>orderEqual(v,a))); ans=q.ans; if(!ok) diffHtml=wordDiff(v,q.ans); box.querySelectorAll('.tile2').forEach(t=>t.disabled=true); }
      else { if(sel===null) return; if(q.aud) box.querySelectorAll('.audt').forEach(t=>t.hidden=false); ok=sel===q.c||pbEquivalentChoice(q,sel); ans=q.a[q.c]; mine=q.a[sel]; box.querySelectorAll('.opt').forEach((b,j)=>{ b.disabled=true; if(j===q.c) b.classList.add('ok'); else if(j===sel) b.classList.add('no'); }); }
      finish(ok, loose, ans, diffHtml, mine);
    };
    function finish(ok, loose, ans, diffHtml, mine){
      const recovered=ok&&q.key&&typeof wrong!=='undefined'&&!!wrong[q.key];
      if(ok){ CMB.s++; CMB.m=0; } else { CMB.m++; CMB.s=0; }
      try{ const st=box.querySelector('.stage'); if(st) stageReact(st,ok,CMB.s,CMB.m,recovered); else if(ok&&typeof fxCorrect==='function') fxCorrect(CMB.s); }catch(e){}
      try{ if(window.q2Upd) q2Upd(i,qs.length,CMB.s); }catch(e){}
      if(opts.onAnswer) opts.onAnswer(q,ok,i);
      if(opts.record!==false&&!(!ok&&(q.speak||q.speak5))) recordAnswer(q, ok, (opts.xp!=null?opts.xp:10)); /* فشل الميكروفون لا يُسجَّل نسيانًا */
      if(ok){ right++; sfxOk(); } else { sfxBad(); if(opts.hearts){ hearts--; lost++; } }
      checkpoint(true);
      if(q.sayAns || q.write) speak(ans);
      const qb=box.querySelector('.qbar'); const sheet=document.createElement('div'); sheet.className='sheet '+(ok?'good':'bad');
      sheet.innerHTML=`${ch?`<div class="sh-ch">${(typeof chImg==='function'&&chImg(ch,ok?'happy':'oops',52))||charSvg(ch,ok?'happy':'oops',60)}<span><b>${CHARS[ch].n}:</b> ${esc(charSay(ch,ok))}</span></div>`:''}<div class="sh-t">${ok?(loose?'🟡 صحيح، لكن انتبه للعلامات':['🎉 أحسنت!','✅ أحسنت!','👏 صحيح!','💪 رائع!'][Math.floor(Math.random()*4)]+(CMB.s>=2?`<span class="q2strk">🔥 ${CMB.s} إجابات صحيحة متتالية</span>`:'')):'❌ الإجابة الصحيحة:'}</div>${(()=>{ const mh=meaningHtml(q), K=t=>bare(String(t||'').replace(/<[^>]+>/g,'')).replace(/[^a-z0-9]/g,''); const dupA=mh&&K(ans)&&K(mh).includes(K(ans)); return ((!ok||loose)&&!dupA?`<div class="sh-a pt" dir="auto">${esc(ans)}</div>`:'')+diffHtml+mh; })()}${!ok&&!q.match&&typeof aiWhyBtn==='function'?aiWhyBtn():''}<button class="btn wide sh-go">${opts.hearts&&hearts<=0?'نفدت القلوب 💔':'استمرار'}</button>`;
      box.appendChild(sheet); if(qb) qb.remove();
      { const wb=sheet.querySelector('.sh-why'); if(wb) wb.onclick=()=>aiWhy(q,ans,mine,wb); }
      sheet.querySelector('.sh-go').onclick=()=>{
        if(opts.hearts&&hearts<=0){ clearCheckpoint(); opts.onFail&&opts.onFail(); return; }
        i++; checkpoint(false); show();
      };
    }
  }
  show();
}
/* Put a typed answer on the blank IN the Portuguese sentence, not a detached input. */
function pbClozeInfo(q){
  const html=String(q.q||'');
  const m=html.match(/<span\b[^>]*\bclass=["'][^"']*\bpt\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
  if(!m)return null;
  const phrase=m[1].replace(/<[^>]*>/g,'').trim();
  if(!/_{3,}/.test(phrase))return null;
  const pieces=phrase.split(/_{3,}/);
  if(pieces.length!==2)return null;
  const meaning=(html.match(/<div\b[^>]*class=["']small["'][^>]*>([\s\S]*?)<\/div>/i)||[])[1]||'';
  return {before:pieces[0],after:pieces[1],meaning:meaning.replace(/<[^>]*>/g,'').trim(),title:'✍️ أكمل الجملة بالكلمة الناقصة'};
}
function pbClozeBody(meta,q){
  const safe=x=>esc(x);
  return `<div class="pb-cloze-wrap"><div class="pb-cloze-line" dir="ltr" lang="pt-BR"><span>${safe(meta.before)}</span><input type="text" class="pb-cloze-input" id="pbClozeInput" lang="pt-BR" dir="ltr" autocomplete="off" autocapitalize="none" spellcheck="false" inputmode="text" aria-label="اكتب الكلمة الناقصة داخل الجملة" data-max="${String(q.ans||'').trim().length}" style="width:${(String(q.ans||'').trim().length*1.15+1.2).toFixed(1)}ch" placeholder="${'·'.repeat(Math.min(12,String(q.ans||'').trim().length))}"><span>${safe(meta.after)}</span></div>${meta.meaning?`<div class="small center" dir="rtl">${safe(meta.meaning)}</div>`:''}</div>`;
}
function pbBindCloze(box,meta){const inp=box.querySelector('#pbClozeInput'),btn=box.querySelector('#qCheck');if(!inp)return;inp.addEventListener('input',()=>{if(btn)btn.disabled=!inp.value.trim();});}

/* Dictation: every word is typed on the UNDERLINED position in the sentence, never
   into a detached text field. Arabic hints are not shown; punctuation is static. */
function pbDictationBody(q){
  const words=String(q.ans||'').trim().split(/\s+/).filter(Boolean);
  return `<div class="pb-dict-wrap"><div class="pb-dict-line" dir="ltr" lang="pt-BR" aria-label="اكتب الجملة المسموعة">`+
   words.map((raw,i)=>{const punct=(raw.match(/[.,!?;:…]+$/)||[''])[0];const w=punct?raw.slice(0,-punct.length):raw;
     const width=(w.length*1.15+1.2).toFixed(1);
     return `<label class="pb-dict-token"><input class="pb-dict-input" data-dict="${i}" type="text" dir="ltr" lang="pt-BR" inputmode="text" autocapitalize="none" autocomplete="off" spellcheck="false" style="width:${width}ch" aria-label="الكلمة ${i+1}" placeholder="${'·'.repeat(Math.min(12,w.length))}" data-max="${w.length}">${punct?`<span class="pb-dict-punc">${esc(punct)}</span>`:''}</label>`;
   }).join(' ')+`</div></div>`;
}
function pbBindDictation(box,q){
  const inputs=[...box.querySelectorAll('.pb-dict-input')],check=box.querySelector('#qCheck');
  if(!inputs.length)return;
  const update=()=>{if(check)check.disabled=inputs.some(x=>!x.value.trim());};
  const next=(i)=>{if(i<inputs.length-1)inputs[i+1].focus();else if(check&&!check.disabled)check.focus();};
  inputs.forEach((input,i)=>{
    input.addEventListener('input',()=>{
      const parts=input.value.replace(/\s+/g,' ').split(' ');
      if(parts.length>1){input.value=parts[0];for(let j=1;j<parts.length&&i+j<inputs.length;j++)inputs[i+j].value=parts[j];next(Math.min(inputs.length-2,i+parts.length-2));}
      update();
    });
    input.addEventListener('keydown',e=>{
      if(e.key===' '){e.preventDefault();next(i);}
      else if(e.key==='Enter'){e.preventDefault();if(i<inputs.length-1)next(i);else if(check&&!check.disabled)check.click();}
      else if(e.key==='Backspace'&&!input.value&&i>0){inputs[i-1].focus();}
    });
  });
  update();
}
/* Five Arabic prompts -> Brazilian Portuguese. A missed word is recycled in this SAME card. */
function speakFiveBody(q){
  // Show only the CURRENT word. Upcoming cards are kept face-down (progress dots only).
  return `<section class="pb-five-screen" aria-label="تمرين نطق الكلمات المتتابعة">
    <div class="pb-five-top"><span id="pbFiveScore" class="small">0 / ${(q.speak5||[]).length}</span><div id="pbFiveLog" role="status" aria-label="تقدم نطق الكلمات"></div></div>
    <div class="pb-five-stack" aria-live="polite"><div id="pbFiveWord" class="pb-five-ar" dir="rtl"></div></div>
    <div id="pbFiveTip" class="small center"></div>
    <div class="pb-five-controls">
      ${micSupported()?`<button type="button" class="micbig" id="pbFiveMic" aria-label="ابدأ نطق الكلمة">🎙️</button><div class="small center" id="pbFiveLab" aria-live="polite">اضغط الميكروفون ثم تكلّم</div>`:
        `<div class="small center">التعرّف الصوتي غير متاح. انطق الكلمة ثم قيّم نفسك.</div><button class="btn" id="pbFiveSelf">🗣️ نطقتها</button>`}
      <div class="pb-five-actions">
        <button type="button" class="btn sec" id="pbFiveHelp">🔊 مساعدة</button>
        <button type="button" class="btn sec" id="pbFiveNext">⏭️ الكلمة التالية</button>
        <button type="button" class="btn sec pb-five-exit" id="pbFiveSkip">تعذّر الميكروفون — تجاوز المجموعة</button>
      </div>
    </div>
  </section>`;
}
/* Only the five-word speaking deck is constrained to the space visible below the lesson header.
   Recalculate on rotate and virtual viewport changes, without touching ordinary quizzes. */
function pbFitFiveScreen(box){
  const fit=()=>{
    const card=box.querySelector('.qcard');
    if(!box.classList.contains('pb-five-player')||!card||!card.isConnected)return;
    const vv=window.visualViewport;
    const visibleBottom=vv?vv.offsetTop+vv.height:window.innerHeight;
    const top=card.getBoundingClientRect().top;
    const avail=Math.floor(visibleBottom-top-12); // reserve #view bottom padding and a small margin
    if(avail>0){card.style.setProperty('--pb-five-avail',Math.max(240,avail)+'px');box.classList.toggle('pb-five-tight',avail<430);}
  };
  box._pbFiveFit=fit;
  fit();requestAnimationFrame(fit);
  // Only one resize listener per quiz box; subsequent questions reuse it.
  if(!box._pbFiveFitBound){
    box._pbFiveFitBound=true;
    window.addEventListener('resize',()=>{if(box.isConnected&&box._pbFiveFit)box._pbFiveFit();},{passive:true});
    if(window.visualViewport)window.visualViewport.addEventListener('resize',()=>{if(box.isConnected&&box._pbFiveFit)box._pbFiveFit();},{passive:true});
  }
}
function bindSpeakFive(box,q,done,skip){
  const src=q.speak5||[],queue=src.map((w,i)=>i), passed=new Set(), skipped=new Set(), misses={}, recovered=new Set(), tries={}, rows=[];
  const el=id=>box.querySelector('#'+id), mic=el('pbFiveMic'),self=el('pbFiveSelf'),lab=el('pbFiveLab'),word=el('pbFiveWord'),tip=el('pbFiveTip'),list=el('pbFiveLog');
  const skipBtn=el('pbFiveSkip');if(skipBtn)skipBtn.onclick=skip;
  let attempt=0;const nextBtn=el('pbFiveNext');if(nextBtn)nextBtn.onclick=()=>{if(!queue.length||revealing)return;attempt++;skipped.add(queue.shift());if(mic){mic.disabled=false;mic.classList.remove('rec');}active=false;redraw();};
  const help=el('pbFiveHelp');
  let active=false, revealing=false; const autoN={}, fails={}, typeM={};
  /* ✍️ بعد 3 محاولات فاشلة للكلمة نفسها (أو بطلب المتعلم) تُكتب بدل نطقها */
  let tbox=el('pbFiveType'); if(!tbox){ tbox=document.createElement('div'); tbox.id='pbFiveType'; (lab||tip).insertAdjacentElement('afterend',tbox); }
  const typeLink=()=>`<button type="button" class="link" id="pbFiveTyL" style="display:block;margin:4px auto">✍️ الميكروفون لا يسمعني؟ اكتبها بدلًا من ذلك</button>`;
  function drawType(){ const w=src[queue[0]]; if(!w){ tbox.innerHTML=''; return; }
    if(!typeM[w.p]){ tbox.innerHTML=typeLink(); el('pbFiveTyL').onclick=()=>{ typeM[w.p]=1; attempt++; active=false; try{ stopListen&&stopListen(); }catch(e){} drawType(); }; if(mic) mic.style.display=''; return; }
    if(mic) mic.style.display='none'; if(lab) lab.textContent='✍️ اكتب الكلمة بالبرتغالية:'; if(tip) tip.textContent='';
    tbox.innerHTML=`<div class="pb-dict-wrap"><div class="pb-dict-line" dir="ltr">${typeBoxes(w.p)}</div></div><button class="btn wide" id="pbFiveTyOk" disabled style="margin-top:8px">تحقّق</button>`;
    const ok=el('pbFiveTyOk'), ins=bindTypeBoxes(tbox,full=>{ ok.disabled=!full; }); setTimeout(()=>{ try{ ins[0].focus(); }catch(e){} },100);
    ins.forEach(x=>x.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!ok.disabled) ok.click(); }));
    ok.onclick=()=>{ const v=ins.map(x=>x.value.trim()).join(' '), nm=t=>bare(String(t).replace(/[?!.,;:…¿¡]/g,' ')).replace(/\s+/g,' ').trim(); resolve(nm(v)===nm(w.p),v); }; }
  const failOne=t=>{ fails[t]=(fails[t]||0)+1; if(fails[t]>=3&&!typeM[t]){ typeM[t]=1; drawType(); if(lab) lab.textContent='✍️ الميكروفون لم يلتقطها 3 مرات — اكتبها بدلًا من النطق:'; } };
  function redraw(){
    if(!queue.length){q._speechMistakes=Object.keys(misses);q._speechTries=tries;q._speechSkipped=[...skipped].map(j=>src[j].p);done({passed:passed.size,skipped:skipped.size,total:src.length});return;}
    const index=queue[0],w=src[index];revealing=false;word.textContent=w.m;word.setAttribute('dir','rtl');word.classList.remove('pb-five-revealed');
    el('pbFiveScore').textContent='الكلمة '+Math.min(src.length,passed.size+skipped.size+1)+' من '+src.length;
    tip.textContent=(misses[w.p]?'🔁 أعد نطق هذه الكلمة.':'')+(bare(w.p).replace(/[^a-z]/g,'').length<=4?' (كلمة قصيرة: قلها مرتين بوضوح ليلتقطها الميكروفون)':'');
    list.innerHTML=src.map((x,j)=>`<span class="pb-five-dot ${passed.has(x.p)?'done':skipped.has(j)?'skipped':queue[0]===j?'current':misses[x.p]?'retry':''}" title="${passed.has(x.p)?'مكتملة':queue[0]===j?'الحالية':'لم تُنجز بعد'}"></span>`).join('');
    if(lab)lab.textContent='🎙️ الميكروفون سيفتح تلقائيًا — انطق الكلمة';
    /* 🎙️ يفتح الميكروفون وحده مع كل كلمة (مرتين على الأكثر للكلمة نفسها) — لا حاجة للضغط */
    const cur=src[queue[0]]&&src[queue[0]].p; autoN[cur]=(autoN[cur]||0)+1; drawType();
    if(mic&&!typeM[cur]&&autoN[cur]<=2&&typeof micSupported==='function'&&micSupported()) setTimeout(()=>{ if(box.isConnected&&!active&&!revealing&&queue.length&&src[queue[0]].p===cur) mic.click(); },650);
  }
  if(help)help.onclick=()=>{const w=src[queue[0]];if(!w)return;speak(w.p);tip.innerHTML='💡 تلميح: <b class="pt" dir="ltr">'+esc(w.p)+'</b> — استمع ثم أعد النطق.';};
  const resolve=(ok,heard)=>{if(!queue.length||revealing)return;const index=queue.shift(),w=src[index];tries[w.p]=(tries[w.p]||0)+1;
    if(ok){
      // Keep the correct Brazilian spelling visible briefly before the next face-down card.
      if(misses[w.p])recovered.add(index);
      passed.add(w.p); delete misses[w.p];revealing=true;
      word.textContent=w.p;word.setAttribute('dir','ltr');word.classList.add('pb-five-revealed');
      list.innerHTML=src.map((x,j)=>`<span class="pb-five-dot ${passed.has(x.p)?'done':skipped.has(j)?'skipped':queue[0]===j?'current':misses[x.p]?'retry':''}"></span>`).join('');
      sfxOk();tip.textContent=recovered.has(index)?'✅ صحّحت الكلمة! أصبحت علامتها خضراء.':'✅ أحسنت! هذه هي الكلمة بالبرتغالية.';
      if(lab)lab.textContent='✅ '+w.p;
      if(mic)mic.disabled=true;
      setTimeout(()=>{if(!box.isConnected)return;revealing=false;if(mic)mic.disabled=false;redraw();},950);
    } else {
      misses[w.p]=(misses[w.p]||0)+1; if(!typeM[w.p]) fails[w.p]=(fails[w.p]||0)+1; if(fails[w.p]>=3) typeM[w.p]=1; queue.push(index);sfxBad();if(lab)lab.textContent='🔁 ستعود هذه الكلمة داخل المجموعة.';
      if(misses[w.p]>=2)tip.innerHTML='💡 الكلمة: <b class="pt" dir="ltr">'+esc(w.p)+'</b> — استمع إليها ثم حاول مجددًا.';
      redraw();
    }
  };
  if(mic)mic.onclick=()=>{if(active||revealing||!queue.length)return;active=true;mic.disabled=true;mic.classList.add('rec');lab.textContent='⏳ أجهّز الميكروفون…';const target=src[queue[0]].p;
    const thisAttempt=++attempt;listenPt((alts,err)=>{if(thisAttempt!==attempt||!box.isConnected)return;active=false;mic.disabled=false;mic.classList.remove('rec');
      if(err||!alts){lab.textContent=micErrText(err||'nomatch')+' — أو اضغط «الكلمة التالية»'; failOne(target); return;}
      const result=scoreSpeech(target,alts);resolve(result.score>=70,result.heard);
    },ev=>{if(ev==='ready')lab.textContent='🎙️ الميكروفون جاهز — تكلّم الآن';else if(ev==='restarting')lab.textContent='⏳ أعيد تهيئة الميكروفون تلقائيًا…';});};
  if(self)self.onclick=()=>resolve(true,'');
  redraw();
}
/* سؤال «انطق» */
function speakBody(q){
  // Keep the non-speaking path inside the question itself so it is always visible,
  // not obscured by Android system navigation / a floating footer.
  const inQ=(()=>{ try{ const t=bare(String(q.q||'').replace(/<[^>]+>/g,' ')), a=bare(String(q.ans||'')).replace(/[^a-z0-9 ]/g,'').trim(); return a.length>0 && t.replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').includes(a); }catch(e){ return false; } })(); /* الجملة مكتوبة في السؤال؟ لا نكررها */
  const rd=/اقرأ|قل اسمك|عرّف نفسك/.test(String(q.q||'')); /* «اقرأ» تحتاج النص؛ غيرها يُسمع فقط */
  return `<div class="spk"><div class="spk-t pt" dir="ltr"${rd&&!inQ?'':' style="display:none"'}>${esc(q.ans)}</div></div>`+ /* لا نكتب ما يُطلب ترديده: يُسمع فقط، ويظهر بعد الإجابة */
    (micSupported()?`<button class="micbig" id="spMic">🎙️</button><div class="small center" id="spLab">اسمع 🔊 ثم اضغط 🎙️ وقل ${String(q.ans).trim().replace(/^(o|a|os|as|um|uma)\s+/i,'').split(/\s+/).length>1?'الجملة':(bare(q.ans).replace(/[^a-z]/g,'').length<=4?'الكلمة مرتين بوضوح (كلمة قصيرة)':'الكلمة')}</div><div id="spRes"></div>`:`<div class="small center" style="margin:10px 0">الميكروفون غير متاح هنا. انطقها بصوت عالٍ 3 مرات ثم اضغط:</div><button class="btn wide" id="spSelf">🗣️ نطقتها</button>`)+
    (micSupported()?`<button type="button" class="link" id="spType" style="display:block;margin:8px auto 0">✍️ الميكروفون لا يسمعني؟ اكتبها بدلًا من ذلك</button>`:'')+
    `<button type="button" class="btn sec wide" id="qSkip" style="display:block;margin:14px auto 6px;max-width:440px">⏭️ لا أستطيع الحديث الآن — تخطَّ السؤال دون خطأ</button>`;
}
/* ✍️ كتابة بدل النطق: خانة لكل كلمة على قدّ حروفها بالضبط (لا يقبل حروفًا زائدة) */
function typeBoxes(ans,cls){ return String(ans).trim().split(/\s+/).map((raw,k)=>{ const pc=(raw.match(/[.,!?;:…]+$/)||[''])[0], w=pc?raw.slice(0,-pc.length):raw; return `<label class="pb-dict-token"><input class="pb-dict-input ${cls||''}" data-k="${k}" type="text" dir="ltr" lang="pt-BR" autocapitalize="none" autocomplete="off" spellcheck="false" data-max="${w.length}" style="width:${(w.length*1.15+1.2).toFixed(1)}ch" placeholder="${'·'.repeat(Math.min(w.length,12))}" aria-label="الكلمة ${k+1}">${pc?`<span class="pb-dict-punc">${esc(pc)}</span>`:''}</label>`; }).join(' '); }
function bindTypeBoxes(root,onFull){ const ins=[...root.querySelectorAll('.pb-dict-input')]; ins.forEach((x,k)=>{ x.addEventListener('input',()=>{ if(/\s/.test(x.value.trim())&&ins[k+1]){ const ws=x.value.trim().split(/\s+/); x.value=ws.shift(); for(let j=k+1;j<ins.length&&ws.length;j++){ ins[j].value=(j===ins.length-1?ws.splice(0).join(' '):ws.shift()); } const nx=ins.find(y=>!y.value); if(nx) nx.focus(); } /* كلمات كُتبت في خانة واحدة تتوزّع على الخانات */ else if(!x.__cmp&&x.value.length>=+(x.dataset.max||99)&&ins[k+1]) ins[k+1].focus(); if(onFull) onFull(ins.every(y=>y.value.trim())); }); x.addEventListener('keydown',e=>{ if(e.key===' '){ e.preventDefault(); if(x.value&&ins[k+1]) ins[k+1].focus(); } if(e.key==='Backspace'&&!x.value&&ins[k-1]){ ins[k-1].focus(); } }); }); if(ins[0]&&!(typeof micSupported==='function'&&micSupported())) setTimeout(()=>ins[0].focus(),80); /* مع الميكروفون لا يظهر الكيبورد وحده: المتعلم يلمس الخانة إن أراد الكتابة */ return ins; }
function bindSpeak(box, q, done, skip){
  const sk=$('#qSkip'); if(sk) sk.onclick=skip;
  const self=$('#spSelf'); if(self){ self.onclick=()=>done(true,''); return; }
  const b=$('#spMic'), lab=$('#spLab'); let tries=0, errs=0, over=false; if(!b) return;
  const toType=(why)=>{ if(over) return; over=true; try{ stopListen&&stopListen(); }catch(e){}
    const area=box.querySelector('.spk'); b.remove(); const tl=$('#spType'); if(tl) tl.remove();
    lab.innerHTML=(why?`<div>${why}</div>`:'')+'✍️ اكتب ما سمعته بدلًا من النطق (🔊 للاستماع مرة أخرى):';
    lab.insertAdjacentHTML('afterend',`<div class="pb-dict-wrap"><div class="pb-dict-line" dir="ltr">${typeBoxes(q.ans)}</div></div><button class="btn wide" id="spTypeOk" disabled style="margin-top:10px">تأكد</button>`);
    const ok=$('#spTypeOk'), ins=bindTypeBoxes(box,full=>{ ok.disabled=!full; });
    ok.onclick=()=>{ const v=ins.map(x=>x.value.trim()).join(' '), norm=t=>bare(String(t).replace(/[?!.,;:…¿¡]/g,' ')).replace(/\s+/g,' ').trim(); done(norm(v)===norm(q.ans), v); }; };
  const tl=$('#spType'); if(tl) tl.onclick=()=>toType('');
  const run=()=>{ if(over||!box.isConnected) return; b.disabled=true; b.classList.add('rec'); lab.textContent='⏳ أجهّز الميكروفون…';
    listenPt((alts,err)=>{ if(over) return; b.disabled=false; b.classList.remove('rec');
      if(err||!alts){ errs++; if(errs+tries>=3) return toType('🎙️ تعذّر سماعك 3 مرات.'); lab.textContent=micErrText(err||'nomatch')+' — سأفتح الميكروفون مرة أخرى'; setTimeout(run,1400); return; }
      const r=scoreSpeech(q.ans, alts); tries++;
      if(r.score>=60||(tries>=2&&r.score>=45)) done(true, r.heard);
      else if(tries+errs>=3) toType(`🟠 سمعت: <b dir="ltr">${esc(r.heard)}</b>`);
      else { lab.innerHTML=`🟠 قريب (${r.score}%). سمعت: <b dir="ltr">${esc(r.heard)}</b> — حاول مرة أخرى (${3-tries-errs} محاولات)`; setTimeout(run,1800); }
    }, ev=>{ if(ev==='ready') lab.textContent='🎙️ الميكروفون يسمعك الآن — تكلّم'; else if(ev==='restarting') lab.textContent='⏳ أعيد تهيئة الميكروفون…'; });
  };
  b.onclick=run;
  /* 🎙️ يفتح الميكروفون وحده بعد انتهاء صوت النموذج */
  const wait=q.say?Math.min(6000,900+String(q.say).length*80):500; setTimeout(()=>{ if(!over&&box.isConnected&&!b.disabled&&box.contains(b)) run(); },wait);
}
/* سؤال «صِل» */
function bindMatch(el, q, done){
  // Audio pair matching: Portuguese audio is on the visual LEFT. Learner listens first,
  // then taps the matching Arabic meaning on the visual RIGHT.
  const rows=shuffle(q.match.map((x,k)=>({k,ar:x[0],pt:x[1]})));
  const audMode=q.matchFmt==='ar-audio',arMode=!!q.matchFmt;
  let selected=null,okN=0,mist=0,lock=false;
  el.classList.toggle('pb-matching',arMode);
  el.classList.toggle('pb-audio-first',audMode);
  if(audMode){
    const aud=shuffle(rows),ar=shuffle(rows);
    el.innerHTML=`<div class="mcol pb-audio-column" dir="ltr">${aud.map((x,j)=>`<button type="button" class="mb pb-sound" dir="ltr" data-pt="${x.k}" aria-label="اسمع الكلمة البرتغالية رقم ${j+1}">🔊 <span class="pb-wave" aria-hidden="true">▂▄▆█▆▄▂</span></button>`).join('')}</div><div class="mcol pb-ar-column" dir="rtl">${ar.map(x=>`<button type="button" class="mb pb-ar" dir="rtl" disabled data-ar="${x.k}">${esc(x.ar)}</button>`).join('')}</div>`;
    el.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{
      if(b.disabled||lock)return;
      el.querySelectorAll('[data-pt]').forEach(x=>x.classList.remove('sel'));
      b.classList.add('sel');selected=+b.dataset.pt;
      el.querySelectorAll('[data-ar]').forEach(x=>{if(!x.classList.contains('ok'))x.disabled=false;});
      speak(q.match[selected][1]);
    });
    el.querySelectorAll('[data-ar]').forEach(b=>b.onclick=()=>{
      if(b.disabled||selected===null||lock)return;
      const a=el.querySelector(`[data-pt="${selected}"]`);
      if(+b.dataset.ar===selected){b.disabled=a.disabled=true;b.classList.add('ok');a.classList.add('ok');a.classList.remove('sel');a.classList.remove('pb-sound');a.textContent=q.match[selected][1];a.setAttribute('aria-label',q.match[selected][1]);selected=null;el.querySelectorAll('[data-ar]').forEach(x=>{if(!x.classList.contains('ok'))x.disabled=true;});okN++;sfxOk();if(okN===q.match.length){lock=true;setTimeout(()=>done(mist===0,mist),350);}}
      else{mist++;b.classList.add('no');sfxBad();setTimeout(()=>b.classList.remove('no'),500);}
    });
    const help=document.createElement('button');help.type='button';help.className='btn sec wide';help.style.margin='10px auto';help.textContent='لا أستطيع الاستماع الآن — أظهر الكلمات';el.after(help);
    help.onclick=()=>{el.querySelectorAll('[data-pt]').forEach(b=>{b.innerHTML=esc(q.match[+b.dataset.pt][1]);b.classList.remove('pb-sound');});help.remove();};
    return;
  }
  /* العربي دائمًا في العمود الأيمن والبرتغالي في الأيسر، ويمكن البدء من أي عمود */
  const AR=/[؀-ۿ]/; rows.forEach(x=>{ if(AR.test(x.pt)&&!AR.test(x.ar)){ const t=x.ar; x.ar=x.pt; x.pt=t; } });
  const arL=rows.some(x=>AR.test(x.ar)), L=shuffle(rows),R=shuffle(rows);let selL=null,selR=null;
  el.style.direction='rtl';
  el.innerHTML=`<div class="mcol">${L.map(x=>`<button type="button" class="mb ${arL?'pb-ar':'pt'}" dir="${arL?'rtl':'ltr'}" data-l="${x.k}">${esc(x.ar)}</button>`).join('')}</div><div class="mcol">${R.map(x=>`<button type="button" class="mb pt" dir="ltr" data-r="${x.k}">${esc(x.pt)}</button>`).join('')}</div>`;
  const tryPair=()=>{ if(selL===null||selR===null) return; const lb=el.querySelector(`[data-l="${selL}"]`), rb=el.querySelector(`[data-r="${selR}"]`);
    if(selL===selR){ rb.disabled=lb.disabled=true; rb.classList.add('ok'); lb.classList.add('ok'); lb.classList.remove('sel'); rb.classList.remove('sel'); selL=selR=null; okN++; sfxOk(); if(okN===q.match.length){lock=true;setTimeout(()=>done(mist===0,mist),350);} }
    else{ mist++; rb.classList.add('no'); lb.classList.add('no'); sfxBad(); const a=lb,b=rb; setTimeout(()=>{a.classList.remove('no','sel');b.classList.remove('no','sel');},500); selL=selR=null; } };
  el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.disabled||lock)return;el.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');selL=+b.dataset.l;tryPair();});
  el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(b.disabled||lock)return;el.querySelectorAll('[data-r]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');selR=+b.dataset.r;try{ if(!b.classList.contains('ok')) speak(b.textContent); }catch(e){} tryPair();});
}
/* Multiple Portuguese blanks completed with movable, distractor-containing word chips. */
function pbSlotBody(q){
 const cfg=q.pbSlots,W=cfg.words,miss=new Set(cfg.missing);
 return `<div class="pb-slot-wrap"><div class="pb-slot-line pt" lang="pt-BR" dir="ltr">`+
 W.map((w,j)=>miss.has(j)?`<button type="button" class="pb-slot" data-pos="${j}" aria-label="الفراغ ${cfg.missing.indexOf(j)+1}">____</button>`:`<span>${esc(w)}</span>`).join(' ')+
 `</div><div class="pb-slot-bank" id="pbSlotBank" dir="ltr"></div></div>`;
}
function pbBindSlots(box,q,update){
 const cfg=q.pbSlots,slotValues=cfg.missing.map(()=>null),used=new Set(), bank=box.querySelector('#pbSlotBank');
 let selected=0;
 const get=pos=>box.querySelector(`.pb-slot[data-pos="${pos}"]`);
 const draw=()=>{
  cfg.missing.forEach((pos,i)=>{const b=get(pos);if(!b)return;b.textContent=slotValues[i]||'____';b.classList.toggle('chosen',!!slotValues[i]);b.classList.toggle('active',selected===i);});
  bank.innerHTML=cfg.bank.map((w,i)=>used.has(i)?`<span class="pb-slot-chip used">${esc(w)}</span>`:`<button type="button" class="pb-slot-chip" data-pbopt="${i}">${esc(w)}</button>`).join('');
  bank.querySelectorAll('[data-pbopt]').forEach(b=>b.onclick=()=>{
   if(slotValues[selected]){const old=cfg.bank.findIndex((x,j)=>used.has(j)&&x===slotValues[selected]);if(old>=0)used.delete(old);}
   const idx=+b.dataset.pbopt;slotValues[selected]=cfg.bank[idx];used.add(idx);
   const next=slotValues.findIndex(x=>!x);if(next>=0)selected=next;
   draw();update();
  });
  cfg.missing.forEach((pos,i)=>{const b=get(pos);if(b)b.onclick=()=>{
   const old=cfg.bank.findIndex((x,j)=>used.has(j)&&x===slotValues[i]);if(old>=0)used.delete(old);
   slotValues[i]=null;selected=i;draw();update();
  };});
 };
 draw();return {values:()=>slotValues.slice()};
}

/* ---- معنى الكلمة بعد الإجابة ---- */
let DMAP=null;
function dmap(){ if(DMAP) return DMAP; DMAP={}; for(let i=0;i<=LAST;i++){ wordsOf(i).forEach(w=>{ DMAP[bare(w.p)]=DMAP[bare(w.p)]||w; w.p.split(' / ').forEach(x=>{ const k=bare(x); if(!DMAP[k]) DMAP[k]=w; }); }); const s=storyOf(i); if(s) s.l.forEach(l=>{ const k=bare(l[1]); if(!DMAP[k]) DMAP[k]={p:l[1],r:'',m:l[2]}; }); } return DMAP; }
function meaningHtml(q){
  let w=q.w||null;
  /* «اسمع واختر المعنى»: بعد الحل تظهر الجملة البرتغالية مع معناها */
  if(!w&&!q.tr&&q.say&&Array.isArray(q.a)&&q.c!=null&&/[\u0600-\u06FF]/.test(String(q.a[q.c]))&&!/[\u0600-\u06FF]/.test(String(q.say))) w={p:q.say, r:'', m:String(q.a[q.c])};
  if(!w && q.tr){ const pp=String(q.tr).split(' · '), base=q.say||q.ans||(q.a&&q.c!=null?q.a[q.c]:''), AR=/[\u0600-\u06FF]/;
    if(pp.length>1&&!AR.test(pp[0])) w={p:pp[0], r:'', m:pp.slice(1).join(' · ')};
    else if(pp.length===2&&AR.test(pp[0])&&AR.test(pp[1])) w={p:base, r:pp[0], m:pp[1]};
    else w={p:base, r:'', m:q.tr};
    if(!w.p) w.p=base; w.p=String(w.p||'').replace(/<[^>]+>/g,''); }
  if(!w){ const AC=t=>String(t||'').toLowerCase().replace(/^(o|a|os|as)\s+/,'').replace(/[?!.,;:…¿¡]/g,'').trim(); const cands=[q.ans, q.say, q.a&&q.a[q.c]].filter(Boolean); for(const c of cands){ const f=dmap()[bare(c)]; if(f&&AC(f.p)===AC(c)){ w=f; break; } } } /* avó ≠ avô */
  if(!w || !w.m || !/[\u0600-\u06FF]/.test(w.m)) return '';
  const wa=typeof ncWithArt==='function'?ncWithArt(w.p):w.p;
  return `<div class="mean"><button class="say sm" data-say="${esc(wa)}">🔊</button>${wimg(w.p,"wimg sm")}<div><b class="pt" dir="ltr">${esc(wa)}</b>${w.r?` <span class="mr">«${esc(w.r)}»</span>`:''}<div class="mm">= ${esc(w.m)}</div></div></div>`;
}
/* ---- مساعدات الكتابة والترتيب ---- */
function slotHint(ans){ return `<div class="slots" dir="ltr">${String(ans).split(/\s+/).map(w=>{ const m=/^(.*?)([?!.,;:…]*)$/.exec(w); return `<span class="slotw"><span class="slot" style="min-width:${(Math.max(2,m[1].length)*0.62+0.3).toFixed(2)}em"></span>${m[2]?`<b class="punc">${esc(m[2])}</b>`:''}</span>`; }).join(' ')}</div>`; }
function orderWords(s){ return String(s).replace(/[?!.,;:…؟،؛«»‎‏]/g,' ').split(/\s+/).filter(Boolean); }
function orderEqual(a,b){ const fix=x=>bare(orderWords(x).join(' ')).replace(/[ً-ٰٟـ]/g,'').replace(/\s+/g,' ').trim(); return fix(a)===fix(b); }
function wordDiff(v, ans){
  const U=orderWords(v), A=orderWords(ans), KA=t=>String(t).toLowerCase().replace(/[?!.,;:…¿¡"']/g,'').trim(), Ab=A.map(KA), used=A.map(()=>false); /* العلامة جزء من الكلمة: e ليست é */
  const marks=U.map(w=>{ const j=Ab.findIndex((x,k)=>!used[k]&&x===KA(w)); if(j>=0){ used[j]=true; return [w,1]; } return [w,0]; });
  const miss=A.filter((w,k)=>!used[k]);
  const bad=marks.filter(m=>!m[1]).length;
  return `<div class="diff"><div class="small">إجابتك: <span class="pt" dir="ltr">${marks.map(([w,k])=>`<span class="${k?'wok':'wno'}">${esc(w)}</span>`).join(' ')}</span></div>${miss.length?`<div class="small">الكلمة الصحيحة: <span class="pt wok" dir="ltr">${miss.map(esc).join(' ')}</span></div>`:''}${A.length>=2&&bad<=1&&miss.length<=1&&U.length===A.length?'<div class="small">👌 قريبة جدًا! خطأ في كلمة واحدة فقط.</div>':''}</div>`;
}

/* ================= SPEAKABLE TEXT ================= */
function linkify(root){
  if(!root) return;
  root.querySelectorAll('.s,[data-sayx]').forEach(e=>{ if(!e.dataset.say) e.dataset.say=(e.dataset.sayx||e.textContent).trim(); e.classList.add('s'); });
  root.querySelectorAll('.pt:not(.p)').forEach(e=>{ if(!e.dataset.say && !e.closest('[data-say],button')){ e.classList.add('s'); e.dataset.say=e.textContent.trim(); } });
  const re=/[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’-]*(?:[ ]+[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’-]*)*[?!]?/g;
  const tw=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n=> (n.parentElement.closest('[data-say],button,.why,script,style')) ? NodeFilter.FILTER_REJECT : (/[A-Za-zÀ-ÿ]/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT)});
  const nodes=[]; while(tw.nextNode()) nodes.push(tw.currentNode);
  nodes.forEach(n=>{ const t=n.nodeValue.replace(/([A-Za-zÀ-ÿ\/)\]])\s+و\s+(?=[A-Za-zÀ-ÿ(])/g,'$1 ، '); let last=0, m; const frag=document.createDocumentFragment(); re.lastIndex=0;
    /* الجملة البرتغالية (مع الفراغ ___ وعلامات الترقيم) تُعزل باتجاه يسار←يمين حتى لا ينقلب ترتيب كلماتها داخل النص العربي */
    const chips=(txt,into)=>{ let lst=0, mm; re.lastIndex=0; while((mm=re.exec(txt))){ if(mm.index>lst) into.appendChild(document.createTextNode(txt.slice(lst,mm.index))); const sp=document.createElement('span'); sp.className='s pt lat'; sp.dataset.say=mm[0].trim(); sp.textContent=mm[0]; into.appendChild(sp); lst=mm.index+mm[0].length; } if(lst<txt.length) into.appendChild(document.createTextNode(txt.slice(lst))); };
    const runRe=/[A-Za-zÀ-ÖØ-öø-ÿ_][A-Za-zÀ-ÖØ-öø-ÿ0-9'’_\-\s.,;:?!…]*[A-Za-zÀ-ÖØ-öø-ÿ0-9_.?!…]|[A-Za-zÀ-ÖØ-öø-ÿ]/g;
    while((m=runRe.exec(t))){ if(m.index>last) frag.appendChild(document.createTextNode(t.slice(last,m.index))); const run=m[0];
      if(/[\s_.,;:?!]/.test(run.trim())&&/[A-Za-zÀ-ÿ]/.test(run)){ const w=document.createElement('span'); w.className='ltrrun'; w.dir='ltr'; chips(run,w); frag.appendChild(w); } else chips(run,frag);
      last=m.index+run.length; }
    if(last<t.length) frag.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(frag,n); });
}

/* v8: consistent answer comparison and ambiguity guard shared by lesson/review/assessment. */
function pbPtAnswerEqual(a,b){
 const n=t=>String(t||'').normalize('NFC').toLocaleLowerCase('pt-BR').replace(/[\u200e\u200f\u2066-\u2069\u00a0]/g,' ').replace(/[“”„]/g,'"').replace(/[’‘]/g,"'").replace(/[!?.,;:¿¡؟،؛…]+/g,' ').replace(/\s+/g,' ').trim();
 return n(a)===n(b);
}
function pbEquivalentChoice(q,sel){
 if(!q||!Array.isArray(q.a)||!Number.isInteger(q.c)||sel===q.c)return false;
 // Translate-by-meaning exercises: permit several equivalent Portuguese ways to say a name.
 if(q.say||q.aud||q.t==='lp')return false; // auditory recognition must match what was heard
 const key=t=>String(t||'').toLocaleLowerCase('pt-BR').replace(/[.!?]/g,'').trim();
 const variants=['eu sou ahmed','meu nome é ahmed','me chamo ahmed'];
 return variants.includes(key(q.a[q.c]))&&variants.includes(key(q.a[sel]));
}

/* ✍️ حدّ الحروف: بدل maxlength (لوحات مفاتيح أندرويد تقصّ آخر حرف أثناء الكتابة التنبؤية) نقصّ الزائد بعد انتهاء الكلمة */
(function(){ const cut=x=>{ const m=+(x&&x.dataset&&x.dataset.max||0); if(!m) return;
    /* كلمتان أو أكثر في خانة واحدة (اقتراح الكيبورد أو لصق): تتوزّع على الخانات التالية بدل أن تُدمج وتُقصّ */
    if(x.classList.contains('pb-dict-input')&&/\S\s+\S/.test(x.value)){ const line=x.closest('.pb-dict-line')||document, all=[...line.querySelectorAll('.pb-dict-input')], k=all.indexOf(x), ws=x.value.trim().split(/\s+/); for(let j=k;j<all.length&&ws.length;j++) all[j].value=(j===all.length-1?ws.splice(0).join(''):ws.shift()); const nx=all.find(y=>!y.value); if(nx) setTimeout(()=>nx.focus(),0); return; }
    if(/\s/.test(x.value)&&x.classList.contains('pb-dict-input')){ const lead=/^\s/.test(x.value)?'':(/\s$/.test(x.value)?'next':''); x.value=x.value.replace(/\s+/g,''); if(lead==='next'){ const all=[...document.querySelectorAll('.pb-dict-input')], k=all.indexOf(x); if(all[k+1]) setTimeout(()=>all[k+1].focus(),0); } } if(x.value.length>m){ x.value=x.value.slice(0,m); } };
  document.addEventListener('compositionstart',e=>{ if(e.target&&e.target.dataset&&e.target.dataset.max) e.target.__cmp=1; },true);
  document.addEventListener('compositionend',e=>{ const x=e.target; if(x&&x.dataset&&x.dataset.max){ x.__cmp=0; setTimeout(()=>{ cut(x); x.dispatchEvent(new Event('input',{bubbles:true})); },0); } },true);
  document.addEventListener('input',e=>{ const x=e.target; if(x&&!x.__cmp&&!e.isComposing) cut(x); },true);
  /* المسافة تنقل للكلمة التالية حتى في لوحات أندرويد (لا ترسل keydown للمسافة) */
  document.addEventListener('beforeinput',e=>{ const x=e.target; if(!x||!x.classList||!x.classList.contains('pb-dict-input')) return; if(e.data&&/^\s+$/.test(e.data)&&!e.isComposing){ e.preventDefault(); const all=[...document.querySelectorAll('.pb-dict-input')], k=all.indexOf(x); if(all[k+1]&&x.value) all[k+1].focus(); } },true); })();

/* ✏️ خطأ بحرف أو حرفين: فرصة ثانية قبل اعتبارها خطأ */
function q2Lev(a,b){ const m=a.length,n=b.length; if(!m) return n; if(!n) return m; let pr=Array.from({length:n+1},(_,j)=>j); for(let i=1;i<=m;i++){ const cu=[i]; for(let j=1;j<=n;j++) cu[j]=Math.min(pr[j]+1,cu[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1)); pr=cu; } return pr[n]; }
function q2Near(v,ans){ const st=t=>bare(String(t).replace(/[?!.,;:…¿¡]/g,' ')).replace(/\s+/g,' ').trim(); const a=st(v), b=st(ans); if(!a||a===b) return false; const lim=Math.max(1,Math.min(2,Math.floor(b.replace(/ /g,'').length/3))); return q2Lev(a,b)<=lim; }

/* الكلمات كلها موجودة تقريبًا (مهما كان ترتيبها) وكل كلمة قريبة من صحيحها بحرفين على الأكثر = فرصة ثانية */
function q2Bag(v,ans){ try{ const T=t=>String(t).toLowerCase().replace(/[?!.,;:…¿¡"]/g,' ').split(/\s+/).filter(Boolean); const A=T(ans), V=T(v); if(!A.length||Math.abs(A.length-V.length)>1) return false;
  const used=V.map(()=>false); let miss=0; A.forEach(w=>{ let bi=-1,bd=99; V.forEach((x,k)=>{ if(used[k]) return; const d=(typeof q2Lev==='function'?q2Lev(bare(x),bare(w)):(bare(x)===bare(w)?0:9)); if(d<bd){ bd=d; bi=k; } }); if(bi>=0&&bd<=Math.max(1,Math.min(2,Math.floor(w.length/3)))) used[bi]=true; else miss++; });
  return miss===0; }catch(e){ return false; } }
