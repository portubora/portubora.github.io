/* 👨‍🏫 المعلم الوافي: شرح بأسلوب المعلم الخصوصي (السبب + أمثلة + مقارنة + خطأ شائع + سؤال تأكد) */
const TEACH_DEEP='TEACHING STYLE (very important): explain like an excellent private tutor talking to one student, not like a dictionary. '+
 'Start with the direct answer in one sentence. Then explain the real reason behind it (the rule or how Brazilians actually use it); if something is simply convention, say so honestly and never invent a historical or emotional reason. '+
 'Then give 3 to 5 short examples using words the student already knows, each with pronunciation in brackets and its Arabic meaning, each on its own line. '+
 'When it helps, compare with Arabic (or English) so the idea clicks. Mention the most common mistake Arabic speakers make with this point and how to avoid it. '+
 'If the student wrote a Portuguese sentence, say clearly whether a Brazilian would really say it; if it is unnatural or wrong, give the natural Brazilian version. '+
 'Organise the answer in short paragraphs, each starting with one of these labels: ✅ الجواب: / 🔎 السبب: / 📌 أمثلة: / ⚖️ مقارنة: / ⚠️ خطأ شائع: — use only the labels you need. '+
 'End with ❓ followed by ONE short question that checks the student understood. '+
 'Accuracy check before answering: verify every claim. Known traps: some cities DO take the article (o Rio de Janeiro, o Porto, o Cairo); countries vary (o Brasil, a França, Portugal without article); em casa has no article by usage; weather in Brazil is usually "está calor / está frio / o tempo está bom" (faz calor/faz frio also common), not "faz tempo bom". Never present European Portuguese as Brazilian. If you are not sure, say you are not sure.';

/* زر «اسأل المعلم» ظاهر دائمًا أعلى الدرس */
function q2AskBtn(){ const sub=document.querySelector('.q2sub'); if(!sub||sub.querySelector('#q2Ask')) return; const i=window.__ncActiveLessonIndex; if(!Number.isInteger(i)) return;
  const b=document.createElement('button'); b.id='q2Ask'; b.className='q2ask'; b.innerHTML='👨‍🏫 اسأل المعلم';
  b.onclick=()=>{ window.__q2CurQ=null; try{ const qc=document.querySelector('#ncBox .qcard'); if(qc){ const bt=qc.querySelector('.bubble .bt'), ops=[...qc.querySelectorAll('.opt')].map(o=>o.innerText.trim()).filter(Boolean); window.__q2CurQ=((bt?bt.innerText:qc.innerText.slice(0,300)).replace(/\s+/g,' ').trim())+(ops.length?' | Options: '+ops.join(' / '):''); } }catch(e){}
    const L=ncFlat()[i]; if(L) ncNoteSheet(i,L,'ask'); setTimeout(()=>{ const t=document.getElementById('ncaIn'); if(t) t.focus(); },120); };
  const nb=sub.querySelector('#ncNb'); sub.insertBefore(b,nb||null); }

/* 📖 «اشرح أكثر» تحت كل كارت شرح: شرح وافي من المعلم (يُحفظ ليفتح فورًا بعد ذلك) + أسئلة متابعة + حفظ في الملاحظات */
function q2MoreKey(i,title){ return 'ptMore|'+i+'|'+title; }
function q2MoreGet(k){ try{ return JSON.parse(localStorage.getItem('ptMoreC')||'{}')[k]||''; }catch(e){ return ''; } }
function q2MoreSet(k,v){ try{ const o=JSON.parse(localStorage.getItem('ptMoreC')||'{}'); o[k]=v; const ks=Object.keys(o); if(ks.length>150) delete o[ks[0]]; localStorage.setItem('ptMoreC',JSON.stringify(o)); }catch(e){} }
function q2MoreBtns(){ const i=window.__ncActiveLessonIndex; if(!Number.isInteger(i)) return;
  document.querySelectorAll('#ncBox .card').forEach(c=>{ const st=c.querySelector('.stitle'); if(!st||c.dataset.q2m||!/👨‍🏫/.test(st.textContent)) return; c.dataset.q2m=1;
    const title=st.textContent.replace('👨‍🏫','').trim(), b=document.createElement('button'); b.className='q2more'; b.innerHTML='📖 اشرح لي أكثر'; c.appendChild(b);
    b.onclick=()=>q2More(c,b,i,title); }); }
async function q2More(card,btn,i,title){ const F=ncFlat(), L=F[i]; if(!L) return; const out=document.createElement('div'); out.className='answer q2moreOut'; btn.replaceWith(out);
  const body=card.cloneNode(true); body.querySelectorAll('button,.q2moreOut').forEach(x=>x.remove()); const text=body.innerText.replace(/\s+\n/g,'\n').slice(0,1800);
  const known=F.slice(0,i+1).flatMap(l=>l.items||[]).slice(-60).map(x=>x.p).join(', ');
  const ctx=`The student is in the lesson "${L.t}" (unit: ${L.unit}). Words already learned (use these in examples): ${known}.`;
  const q=`اشرح لي «${title}» شرحًا وافيًا`;
  const show=a=>{ out.innerHTML=''; if(typeof aiConv==='function') aiConv(out,{q,a,ctx,save:'📌 احفظ الشرح في ملاحظات هذا الدرس',onSave:(t,T)=>ncSaveConv(T,ncNotes(i),()=>toastMini('✅ حُفظ في ملاحظات الدرس'))}); else out.innerHTML=aiHtml(a); };
  const k=q2MoreKey(i,title), c=q2MoreGet(k); if(c) return show(c);
  const sample=await getSample(); if(!sample){ out.textContent='المعلم الذكي غير متاح الآن (يحتاج اتصالًا بالإنترنت).'; return; }
  out.innerHTML='<div class="q2think">👨‍🏫 المعلم يحضّر لك شرحًا وافيًا… (حتى 30 ثانية)</div>';
  const run=async()=>{ try{ let a=''; a=await aiTO(sample(`You are a patient, warm Brazilian Portuguese teacher. Your student is an Arabic-speaking beginner. ${ctx}\n${TEACH_DEEP}\nAnswer in simple Modern Standard Arabic (no dialect). ${PRON_RULE}\nThe app showed the student this short explanation card:\n"""\n${text}\n"""\nThe student wants a fuller explanation of this exact point. Explain it deeply and clearly (about 15-25 short lines): the rule and the real reason behind it, how it differs from Arabic, plenty of examples from the words above, the common mistake, and a tiny self-check question at the end. Do not add new grammar beyond this point.`,(typeof IS_APP!=='undefined'&&IS_APP)?{smart:true}:{}),90000);
      if(a){ q2MoreSet(k,a); show(a); } else throw {code:'ai_err'}; }catch(e){ const th=out.querySelector('.q2think'); if(th) th.remove(); aiErr(out,e&&e.code,run,true); } };
  run(); }

new MutationObserver(()=>{ try{ q2AskBtn(); q2MoreBtns(); }catch(e){} }).observe(document.documentElement,{childList:true,subtree:true});
(function(){ const s=document.createElement('style'); s.textContent=`
.q2ask{flex:0 0 auto;background:#EAF1FF;color:#1B4FBF;border:2px solid #C9D9FB;border-radius:14px;padding:4px 10px;font-weight:800;font-size:.82rem;box-shadow:0 2px 0 #C9D9FB;white-space:nowrap}
.q2more{display:block;width:100%;margin-top:10px;background:#FFF7DD;color:#7A5A00;border:2px solid #F5C518;border-radius:14px;padding:10px;font-weight:800;font-size:.95rem;box-shadow:0 3px 0 #E5B800}
.q2moreOut{margin-top:10px;background:#FFFCF2;border:2px solid #F3E2A6;border-radius:14px;padding:10px 12px;text-align:right;line-height:1.85}
.q2think{color:#7A5A00;font-weight:700;animation:q2pulse 1.4s ease-in-out infinite}
@keyframes q2pulse{50%{opacity:.45}}
`; document.head.appendChild(s); })();

/* 📖 أثناء الأسئلة: نافذة «الشرح والكلمات» فوق السؤال، تغلقها فترجع لنفس السؤال دون أن تخسر تقدمك */
function q2ReadBtn(){ const sub=document.querySelector('.q2sub'); if(!sub||sub.querySelector('#q2Read')) return; const i=window.__ncActiveLessonIndex; if(!Number.isInteger(i)) return; const L=ncFlat()[i]; if(!L||L.rev||L.all) return;
  const b=document.createElement('button'); b.id='q2Read'; b.className='q2ask'; b.textContent='📖'; b.title='الشرح والكلمات';
  b.onclick=()=>{ const ov=document.createElement('div'); ov.className='modal';
    const d=(L.intro||[]).find(s=>s.deep)||(L.intro||[]).find(s=>s.k==='teach');
    const items=(L.items||[]).map(x=>[x.p,x.r,x.m]);
    ov.innerHTML=`<div class="mbox" style="max-height:88vh;overflow:auto"><div class="rowsb"><b>📖 ${esc(L.t)}</b><button class="x" data-x>✕</button></div>${d?ncIso(`<div class="card">${d.html||''}</div>`):''}<div class="card"><div class="stitle">🆕 كلمات الدرس</div>${ncExRows(items)}</div><button class="btn wide" data-x>↩️ ارجع إلى السؤال</button></div>`;
    ov.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>ov.remove()); document.body.appendChild(ov); };
  const ask=sub.querySelector('#q2Ask'); sub.insertBefore(b,ask||sub.querySelector('#ncNb')||null); }
new MutationObserver(()=>{ try{ q2ReadBtn(); }catch(e){} }).observe(document.documentElement,{childList:true,subtree:true});
