/* ===== المعلم الذكي: صوت لكل جملة برتغالية، حفظ الجمل، كرّر وقيّم، سجل المحادثات، «اشرحلي» ===== */
const AIS=[];
const PRON_RULE='Write naturally as flowing, connected text like a human teacher (explanation or dialogue as needed) — no markdown, no asterisks, no headings, no tables, no bullet symbols. Every time you write Brazilian Portuguese (a word, phrase or sentence), put its pronunciation written in Arabic letters (Brazilian accent) in square brackets right after it, for example: Bom dia! [بوⁿ دژيا] يعني صباح الخير. Follow real Brazilian pronunciation in the brackets: L at the end of a syllable sounds like و (Qual [كواو], Brasil [برازيو], hotel [أوتيو], mal [ماو], alto [آوتو]); final -de/-te sound دژي/تشي (cidade [سيدادژي], noite [نويتشي]); j and g before e/i = ژ, v = ڤ, p = پ, nasal vowels marked ⁿ (bom [بوⁿ], quando [كواⁿدو]); unstressed initial de-/des-/dez- sounds دژي (depois [دژيپويس], desculpa [دژيسكووپا], dezoito [دژيزويتو]); s before a voiced consonant = ز (desde [ديزدژي], mesmo [ميزمو]); unstressed final -o sounds و and final -e sounds ي; initial R and RR sound like هـ (Rio [هيو], carro [كاهو]). Always write Portuguese with its correct accents and spelling (Olá, você, está, não, é, até, obrigado) — never drop accents. When you list several items (letters, words, numbers, days), put each item on its own line. Use natural, everyday spoken Brazilian Portuguese, the way people really talk in Brazil (not stiff textbook phrases). In dialogues write each line as: Speaker name in Arabic: Portuguese line [pronunciation] (Arabic meaning).';
const hasLat=s=>/[A-Za-zÀ-ÿ]{2,}/.test(s);
function latPart(s){ const m=String(s).match(/[A-Za-zÀ-ÿ¿¡][A-Za-zÀ-ÿ0-9'’\-\s,.!?¿¡:;…]*[A-Za-zÀ-ÿ!?.…]?/g)||[]; return m.map(x=>x.trim()).filter(x=>/[A-Za-zÀ-ÿ]{2,}/.test(x)).sort((a,b)=>b.length-a.length)[0]||''; }
/* كارت مضغوط (للتصحيح والحوار التمثيلي) */
function aiCard(pt, pr, ar){
  const k=AIS.push({p:String(pt).trim(), r:String(pr||'').trim(), m:String(ar||'').trim()})-1, e=AIS[k];
  return `<div class="ais" data-ai="${k}"><div class="ais-r"><b class="pt aip" dir="ltr" data-say="${esc(e.p)}">${esc(e.p)}</b><span class="ais-i"><button class="ib" data-slow="${esc(e.p)}" title="أبطأ">🐢</button><button class="ib" data-aisv="${k}" title="احفظ">${isSaved(e.p)?'✅':'⭐'}</button><button class="ib" data-aimic="${k}" title="كرّر">🎙️</button></span></div>${e.r||e.m?`<div class="ais-sub">${e.r?`<span class="aipr">[${esc(e.r)}]</span> `:''}${esc(e.m)}</div>`:''}<div class="ais-o" id="aio${k}"></div></div>`;
}
/* نص متصل: البرتغالي ملوّن وقابل للسماع، والنطق [ ] بخط صغير */
const LATRE=/([¿¡]?[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9'’\-]*(?:[ \t]*[,;:.!?…]*[ \t]+[¿¡]?[A-Za-zÀ-ÿ0-9'’\-]+)*[ \t]*[.!?…]*)(\s*\[[^\]\n]{1,80}\])?/g;
function aiInline(line){
  let out='', last=0, m; LATRE.lastIndex=0;
  while((m=LATRE.exec(line))){
    const ph=m[1].trim(); if(!/[A-Za-zÀ-ÿ]{2,}/.test(ph) && !(m[2] && /^[¿¡]?[A-Za-zÀ-ÿ][.!?]?$/.test(ph))){ continue; }
    out+=esc(line.slice(last,m.index));
    const k=AIS.push({p:ph, r:m[2]?m[2].trim().slice(1,-1):'', m:''})-1;
    out+=`<span class="aip" dir="ltr" data-say="${esc(ph)}" data-ai="${k}">${esc(ph)}</span>`+(m[2]?` <span class="aipr">${esc(m[2].trim())}</span>`:'')+(m[1].endsWith(' ')?' ':'');
    last=m.index+m[0].length;
  }
  return out+esc(line.slice(last));
}
function aiHtml(text){
  const lines=String(text||'').replace(/\r/g,'').replace(/\*\*|__/g,'').split('\n'), out=[];
  lines.forEach(line=>{ let l=line.replace(/^#+\s*/,'').trim(); if(!l){ out.push('<div class="ai-sp"></div>'); return; }
    const parts=l.split('|').map(s=>s.trim()); if(parts.length>=3 && hasLat(parts[0])) l=`${parts[0]} [${parts[1]}] — ${parts.slice(2).join(' ')}`;
    out.push(`<div class="ai-l">${aiInline(l)}</div>`); });
  const n=(String(text).match(LATRE)||[]).length;
  return `<div class="ai">${n>1?`<button class="pchip aiall">🔊 اسمع كل البرتغالي</button>`:''}${out.join('')}</div>`;
}
function bindAI(root){
  if(!root) return;
  root.querySelectorAll('.aiall').forEach(b=>b.onclick=()=>{ const ph=[...b.parentElement.querySelectorAll('.aip')].map(x=>x.dataset.say).filter((x,i,a)=>a.indexOf(x)===i); playLines(ph, k=>{ b.parentElement.querySelectorAll('.aip').forEach(x=>x.classList.toggle('now', x.dataset.say===ph[k])); }, ()=>b.parentElement.querySelectorAll('.aip').forEach(x=>x.classList.remove('now'))); });
  root.querySelectorAll('[data-aisv]').forEach(b=>b.onclick=()=>{ const e=AIS[+b.dataset.aisv]; const r=saveSentence(e.p,e.m,e.r); b.textContent=r===false?'⭐':'✅'; if(r===true){ sfxOk(); toastMini('⭐ حُفظت في جملي — ستعود إليك في المراجعة'); } });
  root.querySelectorAll('[data-aimic]').forEach(b=>b.onclick=()=>repeatCheck(AIS[+b.dataset.aimic].p, $('#aio'+b.dataset.aimic), b));
}
function repeatCheck(target, out, btn){
  if(!out) return;
  if(!micSupported()){ out.innerHTML='<div class="small">🎙️ تقييم النطق متاح في تطبيق الأندرويد وفي Chrome. اسمع 🔊 وكرّر بصوت عالٍ.</div>'; return; }
  btn.disabled=true; const old=btn.textContent; btn.textContent='⏳';
  listenPt((alts,err)=>{ btn.disabled=false; btn.textContent=old;
    if(err||!alts){ out.innerHTML=`<div class="small" style="color:var(--red)">${micErrText(err||'nomatch')}</div>`; return; }
    const r=scoreSpeech(target, alts), col=r.score>=80?'var(--green)':r.score>=50?'#D99700':'var(--red)';
    out.innerHTML=`<div class="small"><b style="color:${col}">${r.score>=80?'🎉 ممتاز':r.score>=50?'🟠 قريب':'🔁 حاول مرة أخرى'} — ${r.score}%</b><br>سمعتك: <span dir="ltr">${esc(r.heard)}</span></div>`;
    if(r.score>=80) sfxOk();
  });
}
function toastMini(t){ const d=document.createElement('div'); d.className='tmini'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.classList.add('on'),20); setTimeout(()=>{ d.classList.remove('on'); setTimeout(()=>d.remove(),300); },2200); }

/* ---- جملي المحفوظة → المراجعة الذكية ---- */
function savedList(){ const p=curP(); return p.saved=p.saved||[]; }
function isSaved(pt){ try{ return savedList().some(x=>bare(x.p)===bare(pt)); }catch(e){ return false; } }
let SPOOL=null;
function saveSentence(pt, ar, pr){
  pt=String(pt||'').trim(); if(!pt) return false; if(isSaved(pt)) return 'dup';
  const id='x'+Date.now().toString(36), L=savedList(); L.push({id, p:pt, m:String(ar||''), r:String(pr||''), ts:Date.now()});
  if(L.length>300) L.splice(0, L.length-300);
  const p=curP(), t=todayN(); p.srs[`S${id}u0`]={b:0,d:t}; SPOOL=null; persist(); return true;
}
function unsave(id){ const p=curP(); p.saved=savedList().filter(x=>x.id!==id); delete p.srs[`S${id}u0`]; SPOOL=null; persist(); }
function savedPool(){
  if(SPOOL)return SPOOL;
  const L=[...savedList(),...(curP().publicSentences||[])].filter(x=>x&&x.p),qs=[];
  const cleanPt=t=>String(t||'').replace(/[?!.,;:…]/g,'').trim();
  // Never draw wrong meanings from an unrelated lesson or dictionary category.
  for(const s of L){
    const pt=String(s.p).trim(), meaning=String(s.m||'').trim(), toks=orderWordsE(cleanPt(pt)), w={p:pt,m:meaning,r:s.r||'',public:!!s.public},base={src:'dialogue',track:'dialogues',w,wp:pt};
    const peer=L.filter(x=>x.id!==s.id&&x.m&&x.m!==meaning&&x.p!==pt && ((s.storyId&&x.storyId===s.storyId) || (!s.storyId&&!x.storyId&&Math.abs(orderWordsE(x.p).length-toks.length)<=2)));
    const others=shuffle(peer).slice(0,3);
    if(meaning&&others.length>=2){
      const o=shuffle([s,...others]);qs.push({...base,key:`S${s.id}m0`,q:`⭐ ما معنى الجملة؟ <b class="pt">${esc(pt)}</b>`,say:pt,a:o.map(x=>x.m),c:o.indexOf(s)});
      const o2=shuffle([s,...others]);qs.push({...base,key:`S${s.id}r0`,q:`⭐ اختر الجملة البرتغالية الصحيحة: «${esc(meaning)}»`,a:o2.map(x=>x.p),c:o2.indexOf(s),sayAns:1});
      const o3=shuffle([s,...others]);qs.push({...base,key:`S${s.id}l0`,q:'⭐🎧 اسمع الجملة واخترها',say:pt,a:o3.map(x=>x.p),c:o3.indexOf(s)});
    }
    if(toks.length>=3&&toks.length<=14){
      qs.push({...base,key:`S${s.id}o0`,order:1,q:'⭐🧩 رتّب كلمات الجملة',say:pt,ans:pt,extra:[]});
      const j=toks.findIndex(t=>bare(t).length>=4);
      if(j>=0){const miss=toks[j], blank=toks.map((x,i)=>i===j?'_____':x).join(' ');
        qs.push({...base,key:`S${s.id}k0`,write:1,q:`⭐✍️ أكمل الكلمة الناقصة: <span class="pt" dir="ltr">${esc(blank)}</span><div class="small">${esc(meaning)}</div>`,ans:miss});
      }
    }
    if(toks.length<=9)qs.push({...base,key:`S${s.id}d0`,write:1,q:'⭐🎧✍️ اسمع واكتب الجملة',say:pt,ans:pt,hint:meaning});
    qs.push({...base,key:`S${s.id}s0`,speak:1,q:'⭐🎙️ اسمع ثم انطق',say:pt,ans:pt,hint:meaning});
  }
  return SPOOL=qs;
}

/* ---- سجل المحادثات ---- */
function aiLog(kind, q, a){ const p=curP(); p.aihist=p.aihist||[]; p.aihist.push({kind,q:String(q).slice(0,400),a:String(a).slice(0,6000),ts:Date.now()}); if(p.aihist.length>30) p.aihist.splice(0,p.aihist.length-30); persist(); }
function histPage(){
  const box=subPage('🕘 سجل المعلم','tutor'), H=(curP().aihist||[]).slice().reverse();
  box.innerHTML=H.length?`<div class="why">آخر محادثاتك مع المعلم محفوظة هنا، تفتحها وتسمعها حتى بدون إنترنت.</div>`+H.map((h,i)=>`<details class="card gr"><summary><b>${{ask:'❓',fix:'✍️',role:'🎭'}[h.kind]||'💬'} ${esc(h.q.slice(0,60))}</b> <small>${new Date(h.ts).toLocaleDateString('ar-EG')}</small></summary><div class="hb" data-h="${H.length-1-i}"></div></details>`).join('')
    :'<div class="center"><div class="bigemo">🕘</div><p>لا توجد محادثات محفوظة بعد.</p></div>';
  box.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{ const b=d.querySelector('.hb'); if(!d.open||b.innerHTML) return; const h=(curP().aihist||[])[+b.dataset.h]; b.innerHTML=aiHtml(h.a); bindAI(b); }));
}

/* ---- جملي المحفوظة (تبويب في العبارات) ---- */
function savedTab(ptb){
  dlgSyncApproved();const mine=savedList(), publicLines=curP().publicSentences||[], L=[...mine,...publicLines].slice().reverse();
  ptb.innerHTML=`<div class="why">⭐ <b>جملي:</b> جملك الشخصية وجُمل الحوارات التي اعتمدها المدير للجميع، ولها اختبارات ومراجعة مستقلة عن منهج الدروس. (${mine.length} شخصية + ${publicLines.length} معتمدة)</div>${L.length?`<div class="row2" style="margin:8px 0"><button class="btn" id="svPlay">▶️ اسمع الكل</button><button class="btn sec" id="svTest">📝 اختبرني</button></div>`:''}<div class="words" id="svList">${L.length?L.map(s=>`<div class="w"><button class="say" data-say="${esc(s.p)}">🔊</button><div class="txt"><div class="p pt">${esc(s.p)}</div>${s.r?`<div class="r">${esc(s.r)}</div>`:''}<div class="m">${esc(s.m)}</div>${s.public?`<div class="small">🌍 ${esc(s.title)}</div>`:''}</div>${s.public?'':`<button class="pchip" data-unsv="${s.id}">🗑️</button>`}</div>`).join(''):'<div class="center"><div class="bigemo">⭐</div><p>لا توجد جمل شخصية أو معتمدة بعد. الجمل المعتمدة تُضاف تلقائيًا عند اتصال التطبيق بالإنترنت.</p></div>'}</div>`;
  if(!ptb.dataset.sharedFetched){ptb.dataset.sharedFetched='1';dlgFetch(true).then(()=>{if(ptb.isConnected&&TUT.ptab==='sv')savedTab(ptb);});}
  ptb.querySelectorAll('[data-unsv]').forEach(b=>b.onclick=()=>{ unsave(b.dataset.unsv); savedTab(ptb); });
  const pa=$('#svPlay'); if(pa) pa.onclick=()=>playLines(L.map(s=>s.p), ()=>{}, ()=>{});
  const pt=$('#svTest'); if(pt) pt.onclick=function run(){ const back=()=>{ TUT.tab='phr'; TUT.ptab='sv'; TUT.phr=null; tutorPage('#tutor'); };
    shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">⭐ اختبار جملي</div></div><div id="stp" class="stp"></div>`,{full:true}); $('#lsX').onclick=back;
    player($('#stp'), priorityPick(savedPool(),Math.min(25,savedPool().length),new Set()), {xp:5, onDone:r=>{ $('#stp').innerHTML=`<div class="center"><div class="bigemo">⭐</div><h2>${r.right} من ${r.total}</h2><button class="btn wide" id="ag">اختبار جديد</button><button class="btn sec wide" id="bk" style="margin-top:8px">رجوع</button></div>`; $('#ag').onclick=run; $('#bk').onclick=back; }}); };
}

/* ---- زر ميكروفون للكتابة بالصوت ---- */
function micInto(btn, input, lang){
  if(!btn) return; if(!micSupported()){ btn.style.display='none'; return; }
  btn.onclick=()=>{ btn.disabled=true; btn.classList.add('rec'); const old=btn.textContent; btn.textContent='⏳';
    listenPt((alts,err)=>{ btn.disabled=false; btn.classList.remove('rec'); btn.textContent=old; if(alts&&alts[0]){ input.value=(input.value?input.value+' ':'')+alts[0]; input.dispatchEvent(new Event('input')); } else toastMini(micErrText(err||'nomatch')); }, null, lang); };
}

/* ---- «اشرحلي»: ضغطة طويلة على أي كلمة في الدروس أو القاموس ---- */
(function(){
  let tm=null, sx=0, sy=0;
  document.addEventListener('pointerdown',e=>{ const ap=e.target.closest('.aip'); if(ap){ sx=e.clientX; sy=e.clientY; tm=setTimeout(()=>{ tm=null; aiPhraseBox(+ap.dataset.ai); },600); return; } const el=e.target.closest('.secc [data-say], .words .w .p, .words .w [data-say], .dlb .w .p'); if(!el || e.target.closest('.qcard')) return; sx=e.clientX; sy=e.clientY;
    tm=setTimeout(()=>{ tm=null; const w=(el.dataset.say||el.textContent||'').trim(); if(!w) return; explainBox(w); },650); },true);
  ['pointerup','pointercancel','scroll'].forEach(ev=>document.addEventListener(ev,()=>{ if(tm){ clearTimeout(tm); tm=null; } },true));
  document.addEventListener('pointermove',e=>{ if(tm && (Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)){ clearTimeout(tm); tm=null; } },true);
})();
function explainBox(w){
  const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox"><b dir="ltr" class="pt" style="font-size:1.2rem">${esc(w)}</b><div class="row2"><button class="btn" data-ok>🤖 اشرح لي هذه</button><button class="btn sec" data-no>إلغاء</button></div><button class="link" data-sv style="margin-top:8px">⭐ احفظها في جملي</button></div>`;
  document.body.appendChild(m); try{ navigator.vibrate&&navigator.vibrate(30); }catch(e){}
  m.querySelector('[data-no]').onclick=()=>m.remove();
  m.querySelector('[data-sv]').onclick=()=>{ buildDict(); const d=DICT.find(x=>bare(x.p)===bare(w)); saveSentence(w, d?d.m:'', d?d.r:''); m.remove(); toastMini('⭐ حُفظت في جملي'); };
  m.querySelector('[data-ok]').onclick=()=>{ m.remove(); TUT.tab='ask'; TUT.prefill=`اشرح لي «${w}»: معناها، ومتى أستخدمها، مع 3 أمثلة قصيرة.`; TUT.auto=1; go('tutor'); };
}

function aiPhraseBox(k){
  const e=AIS[k]; if(!e) return; const m=document.createElement('div'); m.className='modal';
  m.innerHTML=`<div class="mbox"><b dir="ltr" class="pt" style="font-size:1.25rem;color:var(--blue)">${esc(e.p)}</b>${e.r?`<div class="small">[${esc(e.r)}]</div>`:''}
    <div class="row2" style="flex-wrap:wrap"><button class="btn sec" data-say="${esc(e.p)}">🔊 اسمع</button><button class="btn sec" data-slow="${esc(e.p)}">🐢 أبطأ</button></div>
    <div class="row2"><button class="btn" data-m="sv">${isSaved(e.p)?'✅ محفوظة':'⭐ احفظ'}</button><button class="btn" data-m="mic">🎙️ كرّر</button></div><div id="apo" style="margin-top:6px"></div>
    <div class="row2"><button class="btn sec" data-m="ex">🤖 اشرح لي</button><button class="btn sec" data-m="x">إغلاق</button></div></div>`;
  document.body.appendChild(m); try{ navigator.vibrate&&navigator.vibrate(30); }catch(_){}
  m.querySelector('[data-m="x"]').onclick=()=>m.remove();
  m.querySelector('[data-m="sv"]').onclick=b=>{ buildDict(); const d=DICT.find(x=>bare(x.p)===bare(e.p)); saveSentence(e.p, e.m||(d?d.m:''), e.r||(d?d.r:'')); b.target.textContent='✅ محفوظة'; toastMini('⭐ حُفظت في جملي'); };
  m.querySelector('[data-m="mic"]').onclick=b=>repeatCheck(e.p, m.querySelector('#apo'), b.target);
  m.querySelector('[data-m="ex"]').onclick=()=>{ m.remove(); TUT.tab='ask'; TUT.prefill=`اشرح لي «${e.p}»: معناها، ومتى أستخدمها، مع أمثلة.`; TUT.auto=1; if(location.hash==='#tutor') tutorPage('#tutor'); else go('tutor'); };
}

/* 💬 حوار مع المعلم تحت الإجابة + 🧠 إجابة أذكى — مشترك بين «اسأل» و«اسأل» داخل الدرس */
function aiTO(p,ms){ return Promise.race([p,new Promise((_,j)=>setTimeout(()=>j({code:'busy'}),ms))]); }
function aiConv(out,o){
  const T=[{q:o.q,a:o.a,smart:false}]; let busy=false;
  const hist=()=>T.filter(t=>t.a).slice(-4).map(t=>'Student: '+t.q+'\nTeacher: '+String(t.a).slice(0,1500)).join('\n\n');
  const base=()=>`You are a patient, warm Brazilian Portuguese teacher. Your student is an Arabic speaker at level ${lvText()}. ${o.ctx||''}\nAnswer in simple, easy Modern Standard Arabic (no dialect). Be precise about real Brazilian usage; never invent rules. No greetings or closing pleasantries. ${typeof TEACH_DEEP!=='undefined'?TEACH_DEEP:''} ${PRON_RULE}`;
  const render=()=>{ const L=T[T.length-1];
    out.innerHTML=T.map((t,i)=>(i?`<div class="fuq">🙋 ${esc(t.q)}</div>`:'')+`<div class="fua">${t.a?aiHtml(t.a):'يفكر… 🤔'}</div>`).join('')
      +(o.note?`<div class="small" style="margin-top:6px">${o.note}</div>`:'')
      +`<div class="fuctl">${L.smart?'':'<button class="link aSm">🧠 الرد غير كافٍ؟ إجابة أذكى (أبطأ قليلًا)</button>'}<button class="link aSv">${o.save||'📌 احفظ في درسي'}</button></div>`
      +`<div class="fubox"><div class="inmic"><textarea class="wi ar fuIn" placeholder="💬 عندك استفسار على الإجابة؟ اكتبه هنا…"></textarea><button class="micsm fuMic" title="اسأل بصوتك">🎙️</button></div><button class="btn sec wide fuGo">💬 اسأل المعلم عن الإجابة</button></div>`;
    bindAI(out); const inp=out.querySelector('.fuIn'); try{ micInto(out.querySelector('.fuMic'),inp,'ar-SA'); }catch(e){}
    out.querySelector('.aSv').onclick=()=>{ const t=T[T.length-1]; if(o.onSave) return o.onSave(t,T); noteSave(T.length>1?T[0].q+' ← '+t.q:t.q, t.a, o.n, o.k, t.smart||undefined); };
    const sm=out.querySelector('.aSm'); if(sm) sm.onclick=smart;
    out.querySelector('.fuGo').onclick=()=>follow(inp.value.trim()); };
  const lock=(b,txt)=>{ busy=b; out.querySelectorAll('.fuGo,.aSm,.aSv').forEach(x=>x.disabled=b); if(txt){ const sm=out.querySelector('.aSm'); if(sm) sm.textContent=txt; } };
  async function smart(){ if(busy) return; const sample=await getSample(); if(!sample) return; const t=T[T.length-1]; lock(true,'🧠 يفكر بعمق… قد يستغرق 20 ثانية');
    try{ const prev=T.length>1?'Conversation so far:\n'+hist()+'\n\n':''; const f2=await aiTO(sample(`${base()}\n${prev}Give a richer, more accurate and more natural answer than a quick one to the student's question: ${t.q}`, (typeof IS_APP!=='undefined'&&IS_APP)?{smart:true}:{}),75000);
      t.a=f2||t.a; t.smart=true; busy=false; render(); aiLog('ask','🧠 '+t.q,f2); }
    catch(e){ busy=false; render(); aiErr(out,e&&e.code,smart,true); } }
  async function follow(q){ if(busy||!q) return; const sample=await getSample(); if(!sample){ return; } const prev=hist(); T.push({q,a:'',smart:false}); render(); lock(true); const box=out.querySelectorAll('.fua'); const cur=box[box.length-1];
    try{ let a=''; a=await aiTO(sample(`${base()}\nConversation so far:\n${prev}\n\nThe student now asks a follow-up about your answer. Answer exactly what they still don't understand: explain the reason again in a different, simpler way, with fresh examples and a comparison to Arabic if it helps (up to ~16 short lines). If they show that a previous answer of yours was wrong, admit it plainly and correct it.\nStudent's follow-up: ${q}`,Object.assign({onText:({text})=>{ a=text; if(cur) cur.innerHTML=aiHtml(text); }},(typeof IS_APP!=='undefined'&&IS_APP)?{smart:true}:{})),90000);
      T[T.length-1].a=a||'—'; busy=false; render(); aiLog('ask','↩ '+q,a); }
    catch(e){ T.pop(); busy=false; render(); out.querySelector('.fuIn').value=q; aiErr(out,e&&e.code,()=>follow(q),true); } }
  render();
}
