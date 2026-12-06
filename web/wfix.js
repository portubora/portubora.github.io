/* ✏️ تصحيح ترجمة الكلمات: المالك مباشرة، أو المستخدم يبلّغ → رأي المعلم الذكي → قرار الإدارة (بلاغات الترجمة)
   📌 ملاحظاتي: يحفظ المستخدم إجابة المعلم داخل الدرس (شخصي فقط) */
let WFX={};
/* كلمات المنهج الجديد: تُطبَّق عليها التصحيحات المعتمدة، وتعود للأصل إذا حُذف التصحيح */
const NC_WREG=[];
function ncWfxOne(o){ if(!o) return; if(o._m0===undefined){ o._m0=o.m; o._r0=o.r; } const f=WFX[o.p]; o.m=f&&f.m?f.m:o._m0; o.r=f&&f.r?f.r:o._r0; }
function wfxApply(list){ WFX={}; (list||[]).forEach(x=>{ if(x&&x.p) WFX[x.p]=x; }); try{ NC_WREG.forEach(ncWfxOne); }catch(e){} try{ DICT=null; }catch(e){} try{ _UDF=null; }catch(e){} try{ for(const k in POOL) delete POOL[k]; }catch(e){} try{ DMAP=null; }catch(e){} }
try{ const c=JSON.parse(localStorage.getItem('ptWFX')||'null'); if(c) wfxApply(c.list); }catch(e){}
function wfxFix(p,r,m){ const f=WFX[p]; return f?[p,f.r||r,f.m||m]:[p,r,m]; }
function wfxFetch(force){ const u=msgUrl(); if(!u) return Promise.resolve(); let c=null; try{ c=JSON.parse(localStorage.getItem('ptWFX')||'null'); }catch(e){} if(c&&!force&&Date.now()-c.t<3*36e5) return Promise.resolve();
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'wfixes'})}).then(r=>r.json()).then(r=>{ if(r&&r.ok){ localStorage.setItem('ptWFX',JSON.stringify({t:Date.now(),list:r.list||[]})); wfxApply(r.list); } }).catch(()=>{}); }
function wfxSaveLocal(x){ try{ const c=JSON.parse(localStorage.getItem('ptWFX')||'{"t":0,"list":[]}'); c.list=c.list.filter(y=>y.p!==x.p); if(!x.del) c.list.push(x); localStorage.setItem('ptWFX',JSON.stringify(c)); wfxApply(c.list); }catch(e){} }
function wfxBox(p,r,m){
  const own=trOwnerSafe(), box=document.createElement('div'); box.className='modal';
  box.innerHTML=own?`<div class="mbox"><b>🔤 تصحيح الترجمة</b><div class="pt" dir="ltr" style="font-size:1.3rem;margin:6px 0">${esc(p)}</div>
    <label class="small">المعنى بالعربي<input class="inp ar" id="fxM" value="${esc(m)}" style="width:100%"></label><label class="small">النطق بالحروف العربية<input class="inp ar" id="fxR" value="${esc(r)}" style="width:100%"></label>
    <button class="btn wide" id="fxOk" style="margin-top:8px">💾 حفظ للجميع</button>${WFX[p]?'<button class="btn sec wide" id="fxDel" style="margin-top:6px">↩️ رجوع للترجمة الأصلية</button>':''}<button class="btn sec wide" id="fxNo" style="margin-top:6px">إلغاء</button><div class="small center" id="fxMsg"></div></div>`
   :`<div class="mbox"><b>🔤 تصحيح الترجمة</b><div class="pt" dir="ltr" style="font-size:1.3rem;margin:6px 0">${esc(p)}</div><div class="small">الترجمة الحالية: <b>${esc(m)}</b> · ${esc(r)}</div>
    <div class="small" style="background:var(--bg);border-radius:10px;padding:8px;margin-top:6px;line-height:1.8">📨 سيُرسل اقتراحك إلى PortuBora لمراجعته أولًا، ولن تتغيّر الترجمة إلا بعد اعتماده.</div>
    <textarea class="wi ar" id="fxS" style="height:80px;margin-top:6px" placeholder="اكتب الترجمة الصحيحة أو الملاحظة"></textarea>
    <button class="btn wide" id="fxOk" style="margin-top:8px">📤 أرسل</button><button class="btn sec wide" id="fxNo" style="margin-top:6px">إلغاء</button><div class="small center" id="fxMsg"></div></div>`;
  document.body.appendChild(box); const msg=t=>box.querySelector('#fxMsg').textContent=t, post=b=>fetch(msgUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(x=>x.json());
  box.querySelector('#fxNo').onclick=()=>box.remove();
  const del=box.querySelector('#fxDel'); if(del) del.onclick=()=>{ msg('⏳…'); adminPost({op:'wfixdel',p}).then(r=>{ if(!r.ok){ msg('حدّث كود الـ Script أولًا.'); return; } wfxSaveLocal({p,del:1}); box.remove(); toastMini('↩️ عادت الترجمة الأصلية'); refreshView(); }).catch(()=>msg(capFor('network'))); };
  box.querySelector('#fxOk').onclick=()=>{
    if(!msgUrl()){ msg('غير متاح الآن'); return; }
    if(own){ const nm=box.querySelector('#fxM').value.trim(), nr=box.querySelector('#fxR').value.trim(); if(!nm){ msg('اكتب المعنى'); return; } msg('⏳ جارٍ الحفظ…');
      adminPost({op:'wfix',p,m:nm,r:nr}).then(x=>{ if(!x.ok){ msg('حدّث كود الـ Script أولًا.'); return; } wfxSaveLocal({p,m:nm,r:nr,src:'admin'}); box.remove(); toastMini('✅ تم التعديل لكل المستخدمين'); refreshView(); }).catch(()=>msg(capFor('network'))); return; }
    const s=box.querySelector('#fxS').value.trim(); if(s.length<2){ msg('اكتب الخطأ باختصار'); return; } box.querySelector('#fxOk').disabled=true; msg('⏳ جارٍ الإرسال…');
    let nm=''; try{ const a=accGet(); nm=(a&&a.n)||''; }catch(e){}
    post(aiAcc({op:'wrep',uk:aiUk(),key:aiOwnKey(),uid:lgId(),p,m,r,sug:s,n:nm})).then(x=>{ if(!x||!x.ok){ box.querySelector('#fxOk').disabled=false; msg(capFor((x&&x.err)||'network')); return; }
      box.querySelector('.mbox').innerHTML=`<div class="center"><div class="bigemo">✅</div><b>وصل بلاغك إلى PortuBora. شكرًا لك!</b><div class="small" style="margin-top:6px">سنراجع الترجمة، وإذا صُحّحت ستظهر لك تلقائيًا.</div><button class="btn wide" style="margin-top:10px" id="fxNo2">حسنًا</button></div>`; const c=box.querySelector('#fxNo2'); if(c) c.onclick=()=>box.remove(); }).catch(()=>{ box.querySelector('#fxOk').disabled=false; msg(capFor('network')); }); };
}
/* المدير = مفتاح الإدارة على هذا الجهاز + الحساب المسجّل هو نفس حساب المدير الذي فتح اللوحة به (ptAdminFor) */
const PB_OWNER_EMAILS=['portubora@gmail.com','engnooor@gmail.com'];
function pbAccEmail(){ try{ const a=typeof accGet==='function'&&accGet(); return String(a&&a.e||'').trim().toLowerCase(); }catch(e){ return ''; } }
function trOwnerSafe(){ try{ if(typeof adminGet!=='function'||!adminGet('ptAdminKey','')) return false; return PB_OWNER_EMAILS.includes(pbAccEmail()); }catch(e){ return false; } } /* الإدارة لحسابات المدير فقط، حتى لو بقي المفتاح على جهاز آخر */
/* المدير له وضعان: 🎓 متعلم (افتراضي: أقفال وتقدّم حقيقي) و 🔓 معاينة (كل شيء مفتوح) */
function ownerBypass(){ try{ return trOwnerSafe()&&localStorage.getItem('ptPreview')!=='0'; }catch(e){ return false; } }
/* 🔓 وضع المعاينة لا يسجّل تقدّم الدروس فقط: عند الرجوع إلى وضع المتعلم يعود تقدّم الدروس كما كان، ويبقى غيره (الملاحظات، الإعدادات…) كما هو */
const PV_KEYS=['newc2','ncM','ncClock','ncStars','ncSk','ncLog','ncDay','ncDP','ncWK','ncPop','ncSt','ncCyc','ncPlanD','done','wrong','srs','stats','days','xp','perfect'];
function pvSnapEnsure(){ try{ if(ownerBypass()&&!localStorage.getItem('ptStatePv')){ const s=localStorage.getItem('ptState'); if(s) localStorage.setItem('ptStatePv',s); } }catch(e){} }
function ownerModeToggle(){
  if(!ownerBypass()){ try{ persist(); const s=localStorage.getItem('ptState'); if(s) localStorage.setItem('ptStatePv',s); localStorage.setItem('ptPreview','1'); }catch(e){} try{ toast('🔓 وضع المعاينة: كل شيء مفتوح، ولا يُسجَّل فيه تقدّم الدروس'); }catch(e){} refreshView(); return; }
  let s=null; try{ s=localStorage.getItem('ptStatePv'); localStorage.setItem('ptPreview','0'); }catch(e){}
  if(s){ try{ persist(); }catch(e){} try{ persist=function(){}; window.persist=persist; }catch(e){}
    try{ const snap=JSON.parse(s), cur=JSON.parse(localStorage.getItem('ptState')||'null'); if(cur&&cur.profiles&&snap&&snap.profiles){ Object.keys(snap.profiles).forEach(id=>{ const a=snap.profiles[id], b=cur.profiles[id]; if(!a||!b) return; PV_KEYS.forEach(k=>{ if(a[k]===undefined) delete b[k]; else b[k]=a[k]; }); }); localStorage.setItem('ptState',JSON.stringify(cur)); } localStorage.removeItem('ptStatePv'); }catch(e){}
    try{ toast('🎓 وضع المتعلم: عاد تقدّمك الحقيقي في الدروس'); }catch(e){} setTimeout(()=>location.reload(),400); return; }
  try{ toast('🎓 وضع المتعلم: تقدّمك الحقيقي'); }catch(e){} refreshView(); }
window.addEventListener('DOMContentLoaded',()=>setTimeout(pvSnapEnsure,300));
function refreshView(){ try{ window.dispatchEvent(new HashChangeEvent('hashchange')); }catch(e){} }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-fx]'); if(!b) return; e.stopPropagation(); const w=b.closest('.w'); const p=b.dataset.fx; const r=b.dataset.fr!=null?b.dataset.fr:((w&&w.querySelector('.r')||{}).textContent||''), m=b.dataset.fm!=null?b.dataset.fm:((w&&w.querySelector('.m')||{}).textContent||''); wfxAsk(p,r,m); },true);
/* 🔤 سؤال تأكيد قبل فتح شاشة التصحيح */
function wfxAsk(p,r,m){ const q=document.createElement('div'); q.className='modal'; q.style.zIndex=100003;
  q.innerHTML=`<div class="mbox center"><div style="font-size:34px">🔤</div><b>هل ترغب فعلًا في تصحيح ترجمة «<bdi class="pt" dir="ltr">${esc(p)}</bdi>»؟</b>${m?`<div class="small" style="margin:6px 0">الترجمة الحالية: ${esc(m)}</div>`:''}<div class="row2" style="margin-top:10px"><button class="btn" id="fqY">نعم</button><button class="btn sec" id="fqN">لا</button></div></div>`;
  document.body.appendChild(q); q.querySelector('#fqN').onclick=()=>q.remove(); q.onclick=e=>{ if(e.target===q) q.remove(); }; q.querySelector('#fqY').onclick=()=>{ q.remove(); wfxExplain(p,r,m); }; }
/* 🤖 قبل الإرسال: يشرح المعلم الذكي الكلمة أولًا؛ إن لم يقتنع المتعلم يرسل التصحيح. الإدارة تعدّل مباشرة */
function wfxExplain(p,r,m){ let own=false; try{ own=trOwnerSafe(); }catch(e){} let ai=null; try{ ai=own?null:gemSample(); }catch(e){}
  if(!ai) return wfxBox(p,r,m);
  const q=document.createElement('div'); q.className='modal'; q.style.zIndex=100003;
  q.innerHTML=`<div class="mbox"><b>🤖 قبل الإرسال: رأي المعلم الذكي</b><div class="pt" dir="ltr" style="font-size:1.3rem;margin:6px 0">${esc(p)}</div>${m?`<div class="small">ترجمة التطبيق: <b>${esc(m)}</b>${r?' · '+esc(r):''}</div>`:''}<div class="card" id="fxAi" style="margin:8px 0;line-height:1.9">⏳ المعلم يراجع الكلمة…</div><button class="btn wide" id="fxAy" disabled>✅ فهمت، الترجمة صحيحة</button><button class="btn sec wide" id="fxAn" style="margin-top:6px">✏️ ما زلت أرى خطأ — أرسل التصحيح</button></div>`;
  document.body.appendChild(q); const go2=()=>{ q.remove(); wfxBox(p,r,m); }; q.querySelector('#fxAn').onclick=go2; q.querySelector('#fxAy').onclick=()=>{ q.remove(); try{ toastMini('👍 شكرًا لك'); }catch(e){} };
  const pr='A learner of Brazilian Portuguese (Arabic speaker) thinks this app translation may be wrong. Explain to the learner in simple Modern Standard Arabic, in at most 6 short lines: the meaning(s) of the Portuguese item, one short example sentence with its Arabic translation for each common meaning, and then honestly say whether the app translation is correct. If the app translation is wrong or incomplete, say so clearly and give the better translation.\nPortuguese: "'+p+'"\nApp Arabic meaning: "'+m+'"\nApp pronunciation in Arabic letters: "'+r+'"\nPlain text only, no markdown, no asterisks.';
  Promise.resolve(ai(pr)).then(t=>{ if(!document.body.contains(q)) return; t=String(t||'').replace(/\*\*?/g,'').trim(); if(!t) return go2(); q.querySelector('#fxAi').innerHTML=esc(t).replace(/\n+/g,'<br>'); q.querySelector('#fxAy').disabled=false; })
    .catch(()=>{ if(document.body.contains(q)) go2(); }); }
function wfxBtn(p,r,m){ return `<button class="fxb" data-fx="${esc(p)}"${r!=null?` data-fr="${esc(r)}"`:''}${m!=null?` data-fm="${esc(m)}"`:''} title="تصحيح الترجمة" aria-label="تصحيح الترجمة">🔤</button>`; }

/* 📌 ملاحظاتي داخل الدروس (شخصية) */
function lessonLabel(n,k){ try{ if(k>=100){ const l=(ncUnits()[n]||{ls:[]}).ls[k-100]; if(l) return `الوحدة ${n+1} · ${String(l.t).replace(/<[^>]+>/g,'')}`; } return `الوحدة ${n+1} · ${String(getDay(n).t).replace(/<[^>]+>/g,'')}`; }catch(e){ return 'الوحدة · '+getDay(n).t; } }
/* ملاحظات ركن المتعلمين مربوطة بدرس المنهج الجديد نفسه: k = 100 + رقم الدرس داخل الوحدة.
   الملاحظات القديمة (k = 0..3 أجزاء المنهج القديم) تُنسب للدرس الأقرب لمحتواها داخل نفس الوحدة. */
function ncULs(n){ try{ const U=ncUnits()[n]; return U?U.ls.map((l,li)=>({l,li})).filter(o=>!o.l.rev&&!o.l.all):[]; }catch(e){ return []; } }
function ncLsGuess(n,text){ const L=ncULs(n); if(!L.length) return 100; const t=String(text||'').toLowerCase(); let best=L[0].li, sc=-1;
  L.forEach(({l,li})=>{ let s=0; (l.items||[]).forEach(x=>{ const k=String(x.p||'').toLowerCase().replace(/^(o|a|os|as) /,''); if(k.length>1&&t.includes(k)) s+=k.length; }); if(String(l.t)&&t.includes(String(l.t).toLowerCase())) s+=5; if(s>sc){ sc=s; best=li; } }); return 100+best; }
function noteK(n,x){ if(x&&+x.k>=100) return +x.k; if(x) return ncLsGuess(n,(x.q||'')+' '+(x.t||'')+' '+(x.h||'')); return 100+((ncULs(n)[0]||{li:0}).li); }
function noteGuess(text){ const t=String(text).toLowerCase(); let best=-1,sc=0; for(let n=0;n<=LAST;n++){ let s=0; wordsOf(n).forEach(w=>{ const k=w.p.toLowerCase(); if(k.length>2&&t.includes(k)) s+=k.length; }); if(s>sc){ sc=s; best=n; } } return best<0?Math.max(0,maxDone()):best; }
async function noteSave(q,a,nFix,kFix,full){
  const sum=a;
  const n0=(nFix!=null&&nFix>=0)?nFix:noteGuess(q+' '+a), m=document.createElement('div'); m.className='modal';
  const k0=(kFix!=null&&kFix>=100)?kFix:ncLsGuess(n0,q+' '+a), opts=[]; for(let n=0;n<=LAST;n++){ for(const {li} of ncULs(n)){ const k=100+li; opts.push(`<option value="${n}:${k}" ${n===n0&&k===k0?'selected':''}>${(typeof cnOpen==='function'&&!cnOpen(n,k))?'🔒 ':''}${esc(lessonLabel(n,k))}</option>`); } }
  m.innerHTML=`<div class="mbox"><b>📌 احفظ في درسي</b><div class="small">تظهر لك أنت فقط داخل الدرس.</div><label class="small" style="display:block;margin-top:6px">الدرس<select class="inp" id="nL" style="width:100%">${opts.join('')}</select></label><div class="small" id="nLk" style="color:#b26a00;margin-top:2px"></div><div class="segs" style="margin-top:8px"><button class="pchip" data-nm="full">📄 الإجابة كاملة</button><button class="pchip" data-nm="sum">✂️ ملخص قصير</button></div><div class="small" id="nSt" style="margin-top:6px">✏️ عدّل النص كما تحب: احذف أو أضف كلمة أو مثالًا.</div><textarea class="wi ar" id="nT" style="height:150px;margin-top:4px">${esc(sum)}</textarea><label class="small" style="display:block;margin-top:6px">💡 تلميح للتذكر (اختياري)<input class="wi ar" id="nH" placeholder="مثال: bato تشبه «باب» أطرقه" style="margin-top:4px"></label>${trOwnerSafe()?'<label class="small" style="display:block;margin-top:8px;background:#e8f5ee;padding:8px;border-radius:10px"><input type="checkbox" id="nAll"> 📢 للجميع — تظهر لكل المتعلمين في «💬 ركن المتعلمين» لهذا الدرس، ويصنع المعلم منها أسئلة «اختبر نفسك»</label>':''}<button class="btn wide" id="nOk" style="margin-top:8px">💾 حفظ</button><button class="btn sec wide" id="nNo" style="margin-top:6px">إلغاء</button></div>`;
  document.body.appendChild(m); m.querySelector('#nNo').onclick=()=>m.remove();
  { const sel=m.querySelector('#nL'), hk=m.querySelector('#nLk'), upd=()=>{ const [n,k]=String(sel.value).split(':').map(Number); hk.textContent=(typeof cnOpen==='function'&&!cnOpen(n,k))?'🔒 درس لم تصل إليه بعد: ستجدها الآن في «📌 ملاحظاتي»، وتظهر داخل الدرس عند وصولك.':''; }; sel.addEventListener('change',upd); upd(); }
  { const ta=m.querySelector('#nT'), st=m.querySelector('#nSt'), btn=k=>m.querySelectorAll('[data-nm]').forEach(b=>b.classList.toggle('on',b.dataset.nm===k)); let short='', busy=false;
    const doSum=async(alt)=>{ if(short){ ta.value=short; btn('sum'); st.textContent='✂️ ملخص المعلم — عدّله كما تحب.'; return; } if(busy) return; busy=true; btn('sum'); st.innerHTML='⏳ المعلم يلخّص…'; ta.disabled=true;
      try{ const sample=await getSample(); if(!sample) throw {code:'ai_err'}; if(alt) window.__aiAlt=1;
        const r=await sample(`Summarize this Brazilian Portuguese teacher's answer as a short study note for an Arabic-speaking learner: at most 5 short lines, simple Modern Standard Arabic (no dialect), keep the key Portuguese examples with their pronunciation in square brackets. No markdown, no greetings.\nQuestion: ${q}\nAnswer: ${String(a).slice(0,4000)}`);
        if(!String(r||'').trim()) throw {code:'ai_err'}; short=String(r).trim(); ta.value=short; st.textContent='✂️ ملخص المعلم — عدّله كما تحب.'; }
      catch(e){ ta.value=a; btn('full'); st.innerHTML='<span style="color:var(--red)">⚠️ تعذّر التلخيص — هذه الإجابة كاملة.</span> <button class="link" id="nRe">🔄 لخّص مرة أخرى</button>'; const re=m.querySelector('#nRe'); if(re) re.onclick=()=>doSum(true); }
      finally{ busy=false; ta.disabled=false; } };
    m.querySelectorAll('[data-nm]').forEach(b=>b.onclick=()=>{ if(b.dataset.nm==='full'){ ta.value=a; btn('full'); st.textContent='📄 الإجابة كاملة — عدّلها كما تحب.'; } else doSum(false); });
    if(full){ btn('full'); st.textContent='📄 الإجابة كاملة (شرح المعلم الأذكى مفيد كما هو) — أو اضغط «✂️ ملخص قصير».'; } else doSum(false); }
  m.querySelector('#nOk').onclick=()=>{ const p=curP(), [n,k]=m.querySelector('#nL').value.split(':').map(Number), t=m.querySelector('#nT').value.trim(), h=m.querySelector('#nH').value.trim(); if(!t) return;
    const all=m.querySelector('#nAll'); if(all&&all.checked){ const b=m.querySelector('#nOk'); b.disabled=true; b.textContent='⏳ ينشر…'; adminPost({op:'cnadd',n,k,q:String(q||'').replace(/^🧠 /,''),t,h}).then(r=>{ if(!r||!r.ok){ b.disabled=false; b.textContent='💾 حفظ'; toastMini(r&&r.err==='key'?'حدّث كود الـ Script أولًا':'تعذّر النشر'); return; } m.remove(); try{ cnFetch(true); }catch(e){} toastMini('📢 نُشرت للجميع — المعلم يجهّز أسئلة «اختبر نفسك» في الخلفية'); const id=r.item&&r.item.id; if(id) adminPost({op:'cnbank',id}).then(x=>{ try{ cnFetch(true); }catch(e){} if(x&&x.ok) toastMini('📝 جاهزة: '+x.n+' سؤالًا لملاحظة «'+lessonLabel(n,k)+'»'); }).catch(()=>{}); }).catch(()=>{ b.disabled=false; b.textContent='💾 حفظ'; toastMini('تعذّر الاتصال'); }); return; } p.notes=p.notes||{}; const nt={t,h,q,k,ts:Date.now()}; (p.notes[n]=p.notes[n]||[]).push(nt); persist(); m.remove(); ((typeof cnOpen==='function'&&!cnOpen(n,k))?alertBox('📌 حُفظت في «'+lessonLabel(n,k)+'».\n\n🔒 ستجدها الآن في «📌 ملاحظاتي»، وتظهر داخل الدرس عند وصولك إليه. أسئلتها تدخل «الاختبار الشامل» من الآن.'):toastMini('📌 حُفظت في «'+lessonLabel(n,k)+'» — تجدها في زر 💬 بجوار اسم الدرس')); try{ noteMakeQs(nt); }catch(e){} };
}
function notesHtml(n){ const L=(curP().notes||{})[n]||[]; if(!L.length) return ''; return `<div class="card" style="text-align:right;background:#fffbeb"><b>📌 ملاحظاتي (${L.length})</b>${L.map((x,i)=>`<div style="border-top:1px solid #0001;margin-top:6px;padding-top:6px">${aiHtml(x.t)}${x.h?`<div class="nhint">💡 ${esc(x.h)}</div>`:''}<div><button class="link small" data-nedit="${n}:${x.ts}">✏️ تعديل</button> · <button class="link small" data-ndel="${n}:${x.ts}">🗑️ حذف</button></div></div>`).join('')}</div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-ndel]'); if(!b) return; const [n,ts]=b.dataset.ndel.split(':').map(Number), p=curP(); if(p.notes&&p.notes[n]){ const i=p.notes[n].findIndex(x=>x.ts===ts); if(i>=0){ p.notes[n].splice(i,1); persist(); const cm=b.closest('.cnmodal'); if(cm){ noteSheet(n,+cm.dataset.k,'mine'); return; } b.closest('div[style]').remove(); } } });
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-nedit]'); if(!b) return; const [n,ts]=b.dataset.nedit.split(':').map(Number), p=curP(), x=((p.notes||{})[n]||[]).find(y=>y.ts===ts); if(!x) return; const cm0=b.closest('.cnmodal'), inSheet=!!cm0, kk=cm0?+cm0.dataset.k:0, wrap=inSheet?null:b.closest('div[style]');
  const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox"><b>✏️ تعديل الملاحظة</b><label class="small" style="display:block;margin-top:6px">❓ السؤال<textarea class="wi ar" id="eQ" style="height:60px;margin-top:4px" placeholder="(بدون سؤال)">${esc(String(x.q||'').replace(/^🧠 /,''))}</textarea></label><label class="small" style="display:block;margin-top:6px">📝 النص</label><textarea class="wi ar" id="eT" style="height:150px;margin-top:6px">${esc(x.t)}</textarea><label class="small" style="display:block;margin-top:6px">💡 تلميح للتذكر<input class="wi ar" id="eH" value="${esc(x.h||'')}" style="margin-top:4px"></label><button class="btn wide" id="eOk" style="margin-top:8px">💾 حفظ</button><button class="btn sec wide" id="eNo" style="margin-top:6px">إلغاء</button></div>`;
  document.body.appendChild(m); m.querySelector('#eNo').onclick=()=>m.remove();
  m.querySelector('#eOk').onclick=()=>{ const t=m.querySelector('#eT').value.trim(); if(!t) return; x.t=t; x.h=m.querySelector('#eH').value.trim(); x.q=m.querySelector('#eQ').value.trim(); persist(); m.remove(); toastMini('✅ عُدّلت الملاحظة'); if(inSheet){ if(x.t!==x._qt) x.qs=null; persist(); noteSheet(n,kk,'mine'); return; } if(wrap){ wrap.innerHTML=`${aiHtml(x.t)}${x.h?`<div class="nhint">💡 ${esc(x.h)}</div>`:''}<div><button class="link small" data-nedit="${n}:${x.ts}">✏️ تعديل</button> · <button class="link small" data-ndel="${n}:${x.ts}">🗑️ حذف</button></div>`; try{ bindAI(wrap); }catch(_){} } };
});
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>wfxFetch(),1500));

function notesPage(){ const box=subPage('📌 ملاحظاتي','tools'), N=curP().notes||{}; const ks=Object.keys(N).map(Number).filter(n=>(N[n]||[]).length).sort((a,b)=>a-b);
  box.innerHTML=`<button class="btn wide" onclick="go('cqall')" style="margin-bottom:10px">📝 اختبار شامل لكل الملاحظات</button>`+(ks.length?ks.map(n=>`<div class="card" style="text-align:right"><div class="rowsb"><b>${esc(lessonLabel(n))}</b><a class="link small" href="#lesson-${n}">افتح الدرس ←</a></div>${notesHtml(n).replace(/^<div class="card"[^>]*><b>[^<]*<\/b>/,'').replace(/<\/div>$/,'')}</div>`).join(''):'<div class="why">لا توجد ملاحظات بعد. في «🤖 المعلم ← اسأل» اضغط «📌 احفظ في درسي» تحت أي إجابة، واختر الدرس.</div>');
  try{ bindAI(box); }catch(e){} }



/* 📝 بنك أسئلة «اختبر نفسك» لكل ملاحظة: 5 أسئلة على الأقل لكل معلومة، أنواع متنوعة، ويتجدد بعد كل 3 جلسات */
const QB_PROMPT_C='You write practice questions for an Arabic-speaking learner of Brazilian Portuguese. STRICT RULE: every question must test something that is written in the study note below. Use ONLY Portuguese words and phrases that appear in the note itself; never add new Portuguese words, new expressions, new example sentences or extra facts that are not in the note (no related expressions, no general knowledge). Wrong options may be other words from the note or wrong Arabic meanings. Step 1: list every distinct piece of information in the note (each Portuguese word or phrase with its meaning, each rule, pronunciation tip or usage difference). Step 2: for EACH piece write 5 different questions with varied types and angles (about 5 times the number of pieces, maximum 60; if the note is short, write fewer rather than inventing). Types: mcq (meaning or usage, 3-4 options), tf (true/false statement about the note), write (learner types a Portuguese word or phrase from the note; ans = the exact Portuguese), listen (say = Portuguese from the note, options = Arabic meanings), and fill-in-the-blank as mcq using a sentence from the note. Mix directions (Portuguese to Arabic and Arabic to Portuguese). Questions in simple Modern Standard Arabic (no dialect), Portuguese words in Latin letters. Return ONLY JSON: {"questions":[{"t":"mcq","q":"...","a":["...","...","..."],"c":0},{"t":"tf","q":"...","c":0},{"t":"write","q":"...","ans":"..."},{"t":"listen","q":"اسمع واختر المعنى","say":"...","a":["...","..."],"c":0}]} where c is the index of the correct option (for tf: 0 = true, 1 = false). Note: ';
function qbCleanC(L){ return (L||[]).map(x=>{ if(!x||!x.q) return null; const t=String(x.t||'mcq'), o={t,q:String(x.q).slice(0,220)};
  if(t==='write'){ if(!x.ans||String(x.ans).length>60) return null; o.ans=String(x.ans); if(x.hint) o.hint=String(x.hint).slice(0,120); return o; }
  if(t==='tf'){ o.c=(x.c===1||x.c===false||x.c==='false')?1:0; return o; }
  if(!Array.isArray(x.a)||x.a.length<2||!(x.c>=0&&x.c<x.a.length)) return null; o.a=x.a.slice(0,4).map(v=>String(v).slice(0,140)); o.c=+x.c; if(t==='listen'&&x.say) o.say=String(x.say).slice(0,120); return o; }).filter(Boolean).slice(0,80); }
/* يمنع الأسئلة الخارجة عن الملاحظة: كل كلمة برتغالية في السؤال/الإجابة الصحيحة يجب أن تكون مكتوبة في الملاحظة */
function qbWords(t){ const o=[]; let w=''; const s=String(t||'').toLowerCase().normalize('NFD');
  for(const ch of s+' '){ const c=ch.charCodeAt(0); if(c>=0x300&&c<=0x36f) continue; if((c>=97&&c<=122)) w+=ch; else { if(w.length>=3) o.push(w); w=''; } } return o; }
function qbOnNote(note,L){ const set=new Set(qbWords(note)); if(!set.size) return L||[]; const ok=t=>{ const u=qbWords(t).filter(w=>!set.has(w)); return !u.length||(u.length===1&&u[0].length<=4); };
  return (L||[]).filter(x=>x&&ok(x.q)&&ok(x.ans)&&ok(x.say)&&(!Array.isArray(x.a)||x.t==='listen'||ok(x.a[x.c]))); }
async function noteMakeQs(nt){ const sample=await getSample(); if(!sample||!sample.json) return false;
  const j=await sample.json(QB_PROMPT_C+String(nt.t).slice(0,2500)+(nt.h?'\nLearner memory hint: '+nt.h:''),true);
  const L=qbOnNote(nt.t+' '+(nt.q||'')+' '+(nt.h||''),qbCleanC((j&&(j.questions||j.qs))||(Array.isArray(j)?j:[]))); if(!L.length) return false;
  nt.qs=L; nt._qt=nt.t; nt.qn=0; persist(); return true; }

/* 🔐 مدة فتح لوحة الإدارة: يحددها المدير (بالدقائق)، وتبقى مفتوحة طوال المدة حتى بعد إغلاق التطبيق — على هذا الجهاز فقط */
function pbAdminTTL(){ try{ return Math.max(1,+(localStorage.getItem('ptAdminTTL')||10)); }catch(e){ return 10; } }
function pbAdminOpen(){ try{ if(!trOwnerSafe()) return false; return Date.now()<+(localStorage.getItem('ptAdminUntil')||0); }catch(e){ return false; } }
function pbAdminUnlock(){ try{ sessionStorage.setItem('ptAdminOk','1'); localStorage.setItem('ptAdminUntil',String(Date.now()+pbAdminTTL()*60000)); }catch(e){} }
function pbAdminLock(){ try{ sessionStorage.removeItem('ptAdminOk'); localStorage.removeItem('ptAdminUntil'); }catch(e){} }
