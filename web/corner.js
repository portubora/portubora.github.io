/* 💬 ركن المتعلمين — زر صغير بجوار اسم كل درس في صفحة الدروس (لا يدخل في خطوات الدرس ولا نتيجته):
   💡 للجميع: ملاحظات المدير + أسئلة المتعلمين المعتمدة · 📌 ملاحظاتي (شخصية) · ❓ اسأل المعلم · 📝 اختبر نفسك (مستقل، بلا SRS)
   الخادم: cget (عام) · cask (سؤال + إجابة المعلم، ينتظر موافقة المدير) · clist/cqset/cnadd/cndel (المدير) */
const CN_TTL=30*60e3;
function cnCache(){ try{ return JSON.parse(localStorage.getItem('ptCorner')||'null')||{t:0,notes:[],qs:[]}; }catch(e){ return {t:0,notes:[],qs:[]}; } }
function cnPost(body){ const u=msgUrl(); if(!u) return Promise.reject('url'); return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(r=>r.json()); }
function cnFetch(force){ const c=cnCache(); if(!force&&Date.now()-c.t<CN_TTL) return Promise.resolve(c);
  return cnPost({op:'cnget'}).then(r=>{ if(r&&r.ok){ const v={t:Date.now(),notes:r.notes||[],qs:r.qs||[]}; try{ localStorage.setItem('ptCorner',JSON.stringify(v)); }catch(e){} return v; } return c; }).catch(()=>c); }
function cnMine(){ const p=curP(); return p.cq=p.cq||[]; }
/* بنك أسئلة خاص بالمستخدم لملاحظات «للجميع» (يجدده من عنده، ويُخصم من رصيده أو مفتاحه، ولا يغيّر شيئًا عند الآخرين) */
function cnOwn(id){ const p=curP(); p.cnq=p.cnq||{}; return id==null?p.cnq:p.cnq[id]; }
function pubView(x){ const o=cnOwn(x.id), own=!!(o&&o._qt===x.t&&o.qs&&o.qs.length); return Object.assign({},x,{qs:own?o.qs:(x.qs||[]),_own:own}); }
async function pubRenew(x){ const tmp={t:x.t,q:x.q,h:x.h}; const ok=await noteMakeQs(tmp); if(!ok) return false; cnOwn()[x.id]={qs:tmp.qs,_qt:x.t,qn:0}; persist(); return true; }
function cnParts(n,k){ const c=cnCache(), K0=x=>noteK(n,x), K=x=>k===-1?-1:K0(x), my=((curP().notes||{})[n]||[]).filter(x=>K(x)===k), pub=c.notes.filter(x=>x.n===n&&K(x)===k).map(pubView), qs=c.qs.filter(x=>x.n===n&&K(x)===k), mq=cnMine().filter(x=>x.n===n&&K(x)===k);
  const F=x=>qbOnNote(x.t+' '+(x.q||'')+' '+(x.h||''),x.qs||[]);
  return {my,pub,qs,mq,quiz:pub.flatMap(F).concat(my.flatMap(F))}; }
/* 🔒 ركن المتعلمين يُفتح عند الوصول للدرس (المدير يرى الكل) */
function cnOpen(n,k){ try{ if(ownerBypass()) return true; }catch(e){}
  if(k>=100||k===-1){ try{ const p=curP(), md=maxDone(p); return !!(p.done&&p.done[n])||n<=md+1; }catch(e){ return true; } }
  try{ const p=curP(), md=maxDone(p); if(p.done&&p.done[n]) return true; if(n<=md) return true; if(n>md+1) return false;
    /* الدرس الحالي: الجزء مفتوح إن كان الأول أو أنهى الجزء الذي قبله */
    if(!k||k<=1) return true; const pp=(p.parts||{})[n]||{}; return !!pp[k-1]; }catch(e){ return true; } }
function noteChip(n,k){ k=k||0; if(!cnOpen(n,k)) return ''; const P=cnParts(n,k), N=P.my.length+P.pub.length+P.qs.length+P.mq.filter(x=>!P.qs.some(y=>y.id===x.id)).length;
  return true?`<button class="nchip${N?'':' nchip0'}" data-nt="${n}:${k}" title="ركن المتعلمين">💬${N?' '+N:''}</button>`:''; }
function cnIt(key,head,body,hint,tools,del){ return {key,head,body,hint,tools,del}; }
function cnItem(head,body,hint,tools){ return `<div class="cnit">${head?`<div class="cnq">${head}</div>`:''}${body?aiHtml(body):''}${hint?`<div class="nhint">💡 ${esc(hint)}</div>`:''}${tools?`<div class="small">${tools}</div>`:''}</div>`; }

/* عناوين وترتيب ملاحظات ركن المتعلمين — خاصة بكل مستخدم (تُحفظ في ملفه وتدخل في النسخة الاحتياطية) */
const CN_OPEN=new Set();
function cnTxt(h){ const d=document.createElement('div'); d.innerHTML=String(h||''); return (d.textContent||'').replace(/^[❓💡🧠\s]+/,'').trim(); }
function cnTitleOf(it){ const p=curP(), T=p.cnTi||{}; if(T[it.key]) return T[it.key]; let t=cnTxt(it.head)||String(it.body||'').split('\n')[0].replace(/[*#>`]/g,'').trim(); t=t.replace(/\s*—\s*.*$/,''); return t.length>70?t.slice(0,68)+'…':(t||'📝 ملاحظة'); }
function cnOrdered(lk,items){ const p=curP(), O=((p.cnOrd||{})[lk])||[]; const idx=k=>{ const i=O.indexOf(k); return i<0?1e6:i; }; return items.map((x,i)=>[x,i]).sort((a,b)=>(idx(a[0].key)-idx(b[0].key))||(a[1]-b[1])).map(x=>x[0]); }
function cnList(lk,items){ items=cnOrdered(lk,items); if(!items.length) return '';
  return (items.length>1?'<div class="small" style="margin-bottom:4px">اضغط على العنوان لتفتح الملاحظة. ↕️ رتّبها بالأسهم كما تحب.</div>':'')+items.map((it,j)=>`<details class="cnit ncnd" data-ck="${esc(it.key)}"${CN_OPEN.has(it.key)?' open':''}><summary class="cnq ncsum"><span class="ncst">${j+1}. ${esc(cnTitleOf(it))}</span><span class="ncsb"><button class="link" data-cti="${esc(it.key)}" title="تعديل العنوان">✏️</button>${it.del?`<button class="link" ${it.del} title="حذف">🗑️</button>`:''}</span></summary>
    <div class="ncren" data-ctb="${esc(it.key)}" hidden><input class="inp" maxlength="80" value="${esc(cnTitleOf(it))}"><div class="row2" style="margin-top:6px"><button class="btn" data-ctok="${esc(it.key)}">💾 احفظ العنوان</button><button class="btn sec" data-ctdef="${esc(it.key)}">↩️ العنوان الأصلي</button></div></div>
    ${it.head&&cnTitleOf(it)!==cnTxt(it.head)?`<div class="cnq" style="font-size:.9rem">${it.head}</div>`:''}${it.body?aiHtml(it.body):''}${it.hint?`<div class="nhint">💡 ${esc(it.hint)}</div>`:''}${it.tools?`<div class="small">${it.tools}</div>`:''}
    ${it.body?`<button class="btn sec wide" data-cask="${esc(it.key)}" style="margin:6px 0">💬 اسأل المعلم عن هذه الملاحظة</button><div class="answer" data-caskout="${esc(it.key)}" hidden></div>`:''}
    ${items.length>1?`<div class="small" style="margin-top:4px">${j>0?`<button class="link" data-cmv="${esc(lk)}|${j}|-1">⬆️</button> `:''}${j<items.length-1?`<button class="link" data-cmv="${esc(lk)}|${j}|1">⬇️</button>`:''}</div>`:''}</details>`).join(''); }
function noteSheet(n,k,tab){
  if(typeof k==='string'){ tab=k; k=undefined; } if(k==null||isNaN(k)) k=noteK(n); const P=cnParts(n,k), owner=trOwnerSafe(); tab=tab||(P.pub.length||P.qs.length?'all':(P.my.length||P.mq.length?'mine':'ask'));
  const T=[['all','💡 للجميع',P.pub.length+P.qs.length],['mine','📌 لي',P.my.length+P.mq.length],['ask','❓ اسأل',0]];
  let body='';
  const qn=x=>qbOnNote(x.t+' '+(x.q||'')+' '+(x.h||''),x.qs||[]).length;
  if(tab==='all') body=cnList(n+':'+k+':all',P.pub.map(x=>{ const c=qn(x); return cnIt('p:'+x.id,x.q?'❓ '+esc(x.q):'💡 ملاحظة المعلم',x.t,x.h,(c?`📝 ${c} سؤالًا${x._own?' (خاصة بك)':''}`:(owner?`<button class="link small" data-cnb="${esc(x.id)}">📝 لا توجد أسئلة — اصنع أسئلتها للجميع</button>`:'⏳ أسئلتها قيد التجهيز'))+` · <button class="link small" data-cnme="${esc(x.id)}">🔄 أسئلة جديدة لي</button>`+(owner&&c?` · <button class="link small" data-cnb="${esc(x.id)}">🔄 جدّد للجميع</button>`:'')+(owner?` · <button class="link" data-cnd="${esc(x.id)}">🗑️ حذف (للجميع)</button>`:'')); })
      .concat(P.qs.map(x=>cnIt('q:'+x.id,`❓ ${esc(x.q)} <span class="small">— ${esc(x.nick||'متعلم')}</span>`,x.a,'',owner?`<button class="link" data-cqd="${esc(x.id)}">🗑️ حذف (للجميع)</button>`:''))))||'<div class="why">لا توجد ملاحظات أو أسئلة لهذا الدرس بعد. كن أول من يسأل من «❓ اسأل».</div>';
  if(tab==='mine') body=cnList(n+':'+k+':mine',P.my.map(x=>cnIt('m:'+x.ts,x.q?'❓ '+esc(String(x.q).replace(/^🧠 /,'')):'',x.t,x.h,`<button class="link small" data-nedit="${n}:${x.ts}">✏️ تعديل السؤال والنص</button>${(x.qs&&x.qs.length)?' · 📝 '+x.qs.length+' سؤالًا':` · <span class="small" data-nqw="${x.ts}">⏳ المعلم يصنع الأسئلة…</span>`}${owner?` · <button class="link small" data-npub="${x.ts}">📢 انشرها للجميع</button>`:''}`,`data-ndel="${n}:${x.ts}"`))
      .concat(P.mq.map(x=>cnIt('mq:'+x.id,'❓ '+esc(x.q),x.a,'',(P.qs.some(y=>y.id===x.id)?'✅ منشور للجميع':'⏳ يظهر للجميع بعد موافقة المدير')+` · <button class="link small" data-cmd="${esc(x.id)}">إخفاء</button>`))))||'<div class="why">لا توجد ملاحظات شخصية. احفظ أي إجابة من المعلم بزر «📌 احفظ في درسي».</div>';
  if(tab==='ask') body=`${typeof charSvg==='function'?`<div class="tchb">${charSvg('karim','teach',58)}<div><b>${CHARS[pbCh('karim')].n}</b> <span class="small">· ${CHARS[pbCh('karim')].r}</span></div></div>`:''}<div class="small">اسأل عن أي شيء في هذا الدرس. يجيبك المعلم الذكي الآن، وبعد موافقة المدير يظهر سؤالك وإجابته لكل المتعلمين لتعم الفائدة. لا تكتب بيانات شخصية.</div>
      <textarea class="wi ar" id="cnQ" style="height:90px;margin-top:6px" placeholder="مثال: ما الفرق بين avô و avó؟"></textarea>
      <input class="wi ar" id="cnNick" placeholder="اسمك المستعار (اختياري)" value="${esc(localStorage.getItem('ptNick')||'')}" style="margin-top:4px">
      <button class="btn wide" id="cnGo" style="margin-top:6px">اسأل المعلم ✨</button><div id="cnA" class="answer"></div>`;
  let m=document.querySelector('.cnmodal'); if(!m){ m=document.createElement('div'); m.className='modal cnmodal'; document.body.appendChild(m); } m.dataset.k=k;
  m.innerHTML=`<div class="mbox" style="max-height:88vh;overflow:auto;text-align:right"><b>💬 ركن المتعلمين</b><div class="small">${esc(lessonLabel(n,k))}</div>
    <div class="seg cnseg">${T.map(([k,t,c])=>`<button class="${k===tab?'on':''}" data-ctab="${k}">${t}${c?` (${c})`:''}</button>`).join('')}</div>${P.quiz.length?`<button class="btn wide cnqz" data-cqz>📝 اختبر نفسك الآن <span class="small">(${Math.min(20,P.quiz.length)} سؤالًا من ملاحظات هذا الجزء)</span></button>`:''}<div id="cnBody">${body}</div><button class="link small" data-cqall style="display:block;margin:8px auto 0">📝 اختبار شامل لكل ملاحظاتك</button>
    <div class="ncnFoot"><button class="btn sec" data-up>⬆️ للأعلى</button>${/^#(lesson|day)-/.test(location.hash)?'':'<button class="btn sec" data-go>📖 الدرس</button>'}<button class="btn sec" data-x>✕ خروج</button></div></div>`;
  try{ bindAI(m); }catch(e){}
  const close=()=>{ m.remove(); if(/^#path/.test(location.hash)) try{ route(); }catch(e){} };
  m.querySelector('[data-x]').onclick=close; { const mb=m.querySelector('.mbox'), up=m.querySelector('[data-up]'); if(up) up.onclick=()=>mb.scrollTo({top:0,behavior:'smooth'}); } const gb=m.querySelector('[data-go]'); if(gb) gb.onclick=()=>{ m.remove(); go('lesson-'+n); };
  m.querySelectorAll('[data-ctab]').forEach(b=>b.onclick=()=>noteSheet(n,k,b.dataset.ctab));
  m.querySelectorAll('details.ncnd').forEach(d=>d.addEventListener('toggle',()=>{ d.open?CN_OPEN.add(d.dataset.ck):CN_OPEN.delete(d.dataset.ck); }));
  m.querySelectorAll('.ncsb button').forEach(b=>b.addEventListener('click',e=>{ e.preventDefault(); }));
  m.querySelectorAll('[data-cti]').forEach(b=>b.addEventListener('click',e=>{ e.stopPropagation(); const key=b.dataset.cti, d=b.closest('details'); if(d&&!d.open){ d.open=true; CN_OPEN.add(key); } const w=[...m.querySelectorAll('[data-ctb]')].find(x=>x.dataset.ctb===key); if(w){ w.hidden=!w.hidden; if(!w.hidden){ const i=w.querySelector('input'); i.focus(); i.select(); } } }));
  m.querySelectorAll('[data-ctok]').forEach(b=>b.onclick=()=>{ const key=b.dataset.ctok, w=[...m.querySelectorAll('[data-ctb]')].find(x=>x.dataset.ctb===key), v=w.querySelector('input').value.trim(), p=curP(); p.cnTi=p.cnTi||{}; if(v) p.cnTi[key]=v; else delete p.cnTi[key]; persist(); CN_OPEN.add(key); noteSheet(n,k,tab); toastMini('✏️ حُفظ العنوان'); });
  m.querySelectorAll('[data-ctdef]').forEach(b=>b.onclick=()=>{ const p=curP(); if(p.cnTi) delete p.cnTi[b.dataset.ctdef]; persist(); CN_OPEN.add(b.dataset.ctdef); noteSheet(n,k,tab); });
  m.querySelectorAll('[data-cask]').forEach(b=>b.onclick=()=>{ const key=b.dataset.cask, out=[...m.querySelectorAll('[data-caskout]')].find(x=>x.dataset.caskout===key); if(!out) return;
    const [kind,id]=key.split(/:(.+)/), p=curP(), N=(p.notes=p.notes||{})[n]=(p.notes[n]||[]);
    const src=kind==='m'?P.my.find(y=>String(y.ts)===id):kind==='p'?P.pub.find(y=>String(y.id)===id):kind==='q'?P.qs.find(y=>String(y.id)===id):P.mq.find(y=>String(y.id)===id); if(!src) return;
    const q0=String(src.q||'').replace(/^🧠 /,'')||'💡 ملاحظة', a0=kind==='m'||kind==='p'?src.t:src.a;
    b.hidden=true; out.hidden=false; CN_OPEN.add(key);
    noteAskConv(out,q0,a0,'The student studies '+lessonLabel(n,k)+'.',T=>ncSaveConv(T,null,null,(qq,v)=>{
      if(kind==='m'){ const x=N.find(y=>String(y.ts)===id); if(x){ x.t=v; x.qs=null; delete x._qt; } }
      else N.push({ts:Date.now(),q:q0,t:v,h:'',k:(k>=100?k:noteK(n,{q:q0,t:v}))});
      persist(); setTimeout(()=>noteSheet(n,k,'mine'),50); })); });
  m.querySelectorAll('[data-cmv]').forEach(b=>b.onclick=()=>{ const [lk,j0,d0]=b.dataset.cmv.split('|'), j=+j0, d=+d0, keys=[...m.querySelectorAll('details.ncnd')].map(x=>x.dataset.ck), t=j+d; if(t<0||t>=keys.length) return; [keys[j],keys[t]]=[keys[t],keys[j]]; const p=curP(); p.cnOrd=p.cnOrd||{}; p.cnOrd[lk]=keys; persist(); noteSheet(n,k,tab); });
  m.querySelectorAll('[data-npub]').forEach(b=>b.onclick=async()=>{ const x=P.my.find(y=>y.ts===+b.dataset.npub); if(!x) return; if(!(await confirmBox('نقل هذه الملاحظة إلى «💡 للجميع» لتظهر لكل المتعلمين؟ (تُحذف من «لي» حتى لا تتكرر)'))) return; b.disabled=true; b.textContent='⏳ ينشر…';
    adminPost({op:'cnadd',n,k,q:String(x.q||'').replace(/^🧠 /,''),t:x.t,h:x.h||''}).then(r=>{ if(!r||!r.ok){ toastMini(r&&r.err==='key'?'حدّث كود الـ Script أولًا':'تعذّر النشر'); b.disabled=false; b.textContent='📢 انشرها للجميع'; return; }
      const p=curP(); p.notes[n]=(p.notes[n]||[]).filter(y=>y.ts!==x.ts); persist(); cnFetch(true).then(()=>noteSheet(n,k,'all')); toastMini('📢 نُشرت للجميع — المعلم يجهّز أسئلتها في الخلفية');
      const id=r.item&&r.item.id; if(id) adminPost({op:'cnbank',id}).then(z=>{ cnFetch(true); if(z&&z.ok) toastMini('📝 جاهزة: '+z.n+' سؤالًا'); }).catch(()=>{}); }).catch(()=>{ toastMini('تعذّر الاتصال'); b.disabled=false; }); });
  { const need=P.my.filter(x=>!(x.qs&&x.qs.length)&&!x._qBusy&&!(x._qTried&&Date.now()-x._qTried<6e5)); if(need.length&&tab==='mine') (async()=>{ for(const x of need){ x._qBusy=1; x._qTried=Date.now(); let ok=false; try{ ok=await noteMakeQs(x); }catch(e){} delete x._qBusy; persist(); const sp=document.querySelector(`.cnmodal [data-nqw="${x.ts}"]`); if(sp) sp.outerHTML=ok?` · 📝 ${x.qs.length} سؤالًا`:` · <button class="link small" data-nqs="${x.ts}">📝 اصنع أسئلة</button>`; } const mm=document.querySelector('.cnmodal'); if(mm&&+mm.dataset.k===k){ const t2=mm.querySelector('[data-ctab="mine"].on'); if(t2) noteSheet(n,k,'mine'); } })(); }
  m.querySelectorAll('[data-nqs]').forEach(b=>b.onclick=async()=>{ const x=P.my.find(y=>y.ts===+b.dataset.nqs); if(!x) return; b.disabled=true; b.textContent='⏳ المعلم يصنع الأسئلة…'; let ok=false; try{ ok=await noteMakeQs(x); }catch(e){ toastMini(capFor(e&&e.code)); } if(!ok) toastMini('تعذّر صنع الأسئلة'); noteSheet(n,k,'mine'); });
  m.querySelector('[data-cqall]').onclick=()=>{ m.remove(); go('cqall'); }; const qz=m.querySelector('[data-cqz]'); if(qz) qz.onclick=()=>{ m.remove(); go('cq-'+n+'-'+k); };
  m.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>{ const p=curP(); p.cq=cnMine().filter(x=>x.id!==b.dataset.cmd); persist(); noteSheet(n,k,'mine'); });
  m.querySelectorAll('[data-cnme]').forEach(b=>b.onclick=async()=>{ const x=P.pub.find(y=>y.id===b.dataset.cnme); if(!x) return; b.disabled=true; b.textContent='⏳ المعلم يصنع أسئلة لك…'; let ok=false; try{ ok=await pubRenew(x); }catch(e){ toastMini(capFor(e&&e.code)); } toastMini(ok?'✅ أسئلة جديدة خاصة بك جاهزة':'تعذّر صنع الأسئلة، جرّب مرة أخرى'); noteSheet(n,k,'all'); });
  m.querySelectorAll('[data-cnb]').forEach(b=>b.onclick=()=>{ b.disabled=true; b.textContent='⏳ المعلم يصنع الأسئلة… (قد يأخذ دقيقة)'; adminPost({op:'cnbank',id:b.dataset.cnb}).then(z=>cnFetch(true).then(()=>{ toastMini(z&&z.ok?'📝 جاهزة: '+z.n+' سؤالًا':(z&&z.err==='key'?'حدّث كود الـ Script أولًا':'تعذّر صنع الأسئلة، جرّب مرة أخرى')); noteSheet(n,k,'all'); })).catch(()=>{ toastMini('تعذّر الاتصال'); b.disabled=false; }); });
  m.querySelectorAll('[data-cnd]').forEach(b=>b.onclick=async()=>{ if(!(await confirmBox('حذف هذه الملاحظة من عند كل المتعلمين؟'))) return; adminPost({op:'cndel',id:b.dataset.cnd}).then(()=>cnFetch(true)).then(()=>noteSheet(n,k,'all')).catch(()=>toastMini('تعذّر')); });
  m.querySelectorAll('[data-cqd]').forEach(b=>b.onclick=async()=>{ if(!(await confirmBox('حذف هذا السؤال من عند كل المتعلمين؟'))) return; adminPost({op:'cqset',id:b.dataset.cqd,del:1}).then(()=>cnFetch(true)).then(()=>noteSheet(n,k,'all')).catch(()=>toastMini('تعذّر')); });
  const go1=m.querySelector('#cnGo'); if(go1) go1.onclick=async()=>{ const q=m.querySelector('#cnQ').value.trim(), nick=m.querySelector('#cnNick').value.trim().slice(0,16), out=m.querySelector('#cnA');
    if(q.length<4){ out.textContent='اكتب سؤالك أولًا.'; return; } try{ localStorage.setItem('ptNick',nick); }catch(e){}
    go1.disabled=true; out.textContent='المعلم يفكر… 🤔';
    try{ const r=await cnPost(aiAcc({op:'cask',ref:(typeof appRef==='function'?appRef(q):''),alt:aiAltTake(),uk:aiUk(),key:aiOwnKey(),n,k:(k<0?noteK(n):k),q,nick,uid:(typeof lgId==='function'?lgId():''),lt:String(getDay(n).t).replace(/<[^>]+>/g,'')}));
      if(!r||!r.ok){ go1.disabled=false; aiErr(out,(r&&r.err)||'network',()=>go1.onclick()); return; }
      const p=curP(); cnMine().push({id:r.id,n,k,q,a:r.a,ts:Date.now()}); persist();
      go1.disabled=false; const d0=getDay(n); aiConv(out,{q,a:r.a,n,k,save:'📌 احفظه في ملاحظاتي',note:'⏳ سؤالك الأول سيظهر للجميع بعد موافقة المدير. تجده في «📌 لي».',ctx:`The question is about lesson ${n}: "${String(d0.t).replace(/<[^>]+>/g,'')}" (goal: ${d0.goal||''}).`});
    }catch(e){ go1.disabled=false; aiErr(out,'network',()=>go1.onclick()); } };
}
function qbToPlayer(x){ const t=x.t||'mcq', sh=()=>{ const o=x.a.map((v,i)=>({v,i})), r=shuffle(o); return {a:r.map(y=>y.v),c:r.findIndex(y=>y.i===x.c)}; };
  if(t==='write') return {write:1,q:'✍️ '+esc(x.q),ans:x.ans,hint:x.hint||'',noSrs:1};
  if(t==='tf') return {q:'✅❌ صح أم خطأ؟<br>'+esc(x.q),a:['صح','خطأ'],c:x.c,noSrs:1};
  if(t==='listen'&&x.say) return Object.assign({q:'🎧 '+esc(x.q||'اسمع واختر المعنى'),say:x.say,noSrs:1},sh());
  return Object.assign({q:esc(x.q),noSrs:1},sh()); }
/* 🔁 تدوير الأسئلة: الخطأ يرجع أولًا حتى يُجاب صح، ثم ما لم يظهر بعد موزعًا على كل الملاحظات (الأقدم اختبارًا أولًا)، وبعد تغطية الكل تبدأ دورة جديدة */
function cqSt(){ const p=curP(); p.cqs=p.cqs||{s:{},w:{}}; p.cqs.s=p.cqs.s||{}; p.cqs.w=p.cqs.w||{}; return p.cqs; }
function cqHash(t){ let h=5381; t=String(t); for(let i=0;i<t.length;i++) h=((h*33)^t.charCodeAt(i))>>>0; return h.toString(36); }
function cqItems(notes){ const out=[]; notes.forEach(({x,nk,n,k})=>{ qbOnNote(x.t+' '+(x.q||'')+' '+(x.h||''),x.qs||[]).forEach(q=>out.push({q,nk,n,k,id:nk+'|'+cqHash((q.q||'')+'|'+(q.ans||q.say||''))})); }); return out; }
function cqPick(items,total){ const S=cqSt(), used=new Set(), pick=[];
  const wr=items.filter(x=>S.w[x.id]).sort((a,b)=>(S.s[a.id]||0)-(S.s[b.id]||0)).slice(0,Math.min(10,total)); wr.forEach(x=>{ pick.push(x); used.add(x.id); });
  const rr=pool=>{ const g={}; pool.forEach(x=>(g[x.nk]=g[x.nk]||[]).push(x)); const last=nk=>Math.max(0,...items.filter(y=>y.nk===nk).map(y=>S.s[y.id]||0));
    const ks=Object.keys(g).sort((a,b)=>last(a)-last(b)); ks.forEach(nk=>g[nk]=shuffle(g[nk]));
    let more=true; while(pick.length<total&&more){ more=false; for(const nk of ks){ if(pick.length>=total) break; const x=g[nk].shift(); if(x){ pick.push(x); used.add(x.id); more=true; } } } };
  rr(items.filter(x=>!used.has(x.id)&&!S.s[x.id]));
  if(pick.length<total){ items.forEach(x=>{ if(!S.w[x.id]) delete S.s[x.id]; }); persist(); rr(items.filter(x=>!used.has(x.id))); }
  return shuffle(pick); }
function cqRun(box,items,again,back,title){ if(!items.length){ box.innerHTML='<div class="why">لا توجد أسئلة بعد. احفظ ملاحظات من المعلم واتركه يصنع أسئلتها.</div>'; return; }
  const S=cqSt(), total=Math.min(20,items.length), pk=cqPick(items,total), qs=pk.map(x=>Object.assign(qbToPlayer(x.q),{_cid:x.id}));
  player(box,qs,{xp:5,record:false,onAnswer:(q,ok)=>{ if(!q._cid) return; S.s[q._cid]=Date.now(); if(ok) delete S.w[q._cid]; else S.w[q._cid]=1; persist(); },
    onDone:r=>{ const cov=items.filter(x=>S.s[x.id]).length, w=items.filter(x=>S.w[x.id]).length;
      box.innerHTML=`<div class="center"><div class="bigemo">⭐</div><h2>${r.right} من ${r.total}</h2><div class="small">${title?esc(title)+'<br>':''}غطّيت ${cov} من ${items.length} سؤالًا${w?` · ${w} سؤالًا أخطأت فيه سيعود لك في الاختبار القادم حتى تجيبه صح`:' · لا أخطاء معلّقة 👏'}.<br>كل اختبار جديد يأتي بأسئلة لم تظهر لك بعد من كل الملاحظات.</div><div class="cqprog"><i style="width:${Math.round(cov*100/items.length)}%"></i></div><button class="btn wide" id="cqA">اختبار جديد ←</button>${again||''}<button class="btn sec wide" id="cqB" style="margin-top:6px">رجوع</button></div>`;
      $('#cqB').onclick=back; box._after&&box._after(); }}); }
function cornerQuiz(n,k){ const box=subPage('📝 اختبر نفسك — ركن المتعلمين','path'), P=cnParts(n,k); if(!cnOpen(n,k)){ box.innerHTML='<div class="why">🔒 هذه ملاحظات درس لم تصل إليه بعد. أسئلتها تظهر تلقائيًا عندما تصل إلى الدرس.</div>'; return; }
  P.my.forEach(x=>{ if(x.qs&&x.qs.length) x.qs=qbOnNote(x.t+' '+(x.q||'')+' '+(x.h||''),x.qs); });
  const items=cqItems(P.pub.map(x=>({x,nk:'p'+x.id,n,k})).concat(P.my.map(x=>({x,nk:'m'+x.ts,n,k}))));
  P.my.forEach(x=>{ if(x.qs&&x.qs.length) x.qn=(x.qn||0)+1; }); P.pub.filter(x=>x._own).forEach(x=>{ const o=cnOwn(x.id); o.qn=(o.qn||0)+1; }); persist();
  const stale=P.my.filter(x=>(x.qn||0)>=3||(x.qs&&x.qs.length<10)), staleP=P.pub.filter(x=>x._own&&(cnOwn(x.id).qn||0)>=3);
  if(stale.length||staleP.length) setTimeout(async()=>{ for(const x of stale){ try{ await noteMakeQs(x); }catch(e){} } for(const x of staleP){ try{ await pubRenew(x); }catch(e){} } },1500);
  box._after=()=>{ $('#cqA').onclick=()=>cornerQuiz(n,k); const R=$('#cqR'); if(R) R.onclick=async()=>{ R.disabled=true; R.textContent='⏳ المعلم يصنع أسئلة جديدة…'; let ok=0; for(const x of P.my){ try{ if(await noteMakeQs(x)) ok++; }catch(e){ toastMini(capFor(e&&e.code)); } } for(const x of P.pub){ try{ if(await pubRenew(x)) ok++; }catch(e){ toastMini(capFor(e&&e.code)); } } toastMini(ok?'✅ بنك أسئلة جديد جاهز':'تعذّر صنع أسئلة جديدة'); cornerQuiz(n,k); }; };
  cqRun(box,items,'<button class="btn sec wide" id="cqR" style="margin-top:6px">🔄 اطلب من المعلم أسئلة جديدة تمامًا (لك أنت)</button>',()=>go('path'),(stale.length||staleP.length)?'المعلم يجهّز لك أسئلة جديدة الآن':''); }
/* 📝 الاختبار الشامل لكل الملاحظات (كل الدروس أو مستوى واحد) */
function cqAllNotes(L){ const c=cnCache(), N=curP().notes||{}, inL=n=>L<0||levelOf(n)===L, out=[], reach=(()=>{ try{ return Math.max(0,maxDone())+1; }catch(e){ return 0; } })();
  /* المبدأ: لا أسئلة من درس لم يصل إليه المتعلم — لا في «للجميع» ولا في ملاحظاته الشخصية. تظهر أسئلتها تلقائيًا عند وصوله للدرس. */
  c.notes.filter(x=>inL(x.n)&&cnOpen(x.n,noteK(x.n,x))).map(pubView).forEach(x=>out.push({x,nk:'p'+x.id,n:x.n,k:noteK(x.n,x)}));
  Object.keys(N).forEach(n=>{ n=+n; if(inL(n)) (N[n]||[]).forEach(x=>{ const k=noteK(n,x); if(cnOpen(n,k)) out.push({x,nk:'m'+x.ts,n,k}); }); }); return out; }
function cqAll(L){ const box=subPage('📝 الاختبار الشامل للملاحظات','notes'), items=cqItems(cqAllNotes(L));
  const lv=LVR.map((r,i)=>[i,r[2]]).filter(([i])=>cqItems(cqAllNotes(i)).length);
  const sel=lv.length>1?`<div class="seg cnseg">${[[-1,'الكل']].concat(lv).map(([i,t])=>`<button class="${i===L?'on':''}" data-cql="${i}">${t}</button>`).join('')}</div>`:'';
  if(!items.length){ box.innerHTML=sel+'<div class="why">لا توجد أسئلة ملاحظات للدروس التي وصلت إليها بعد. ملاحظات الدروس القادمة محفوظة، وتدخل الاختبار عندما تصل إليها.</div>'; }
  const bindL=()=>box.querySelectorAll('[data-cql]').forEach(b=>b.onclick=()=>go('cqall'+(+b.dataset.cql<0?'':'-'+b.dataset.cql)));
  if(items.length){ box._after=()=>{ $('#cqA').onclick=()=>cqAll(L); if(sel){ box.insertAdjacentHTML('afterbegin',sel); bindL(); } }; cqRun(box,items,'',()=>go('notes'),L<0?'كل الملاحظات':LVR[L][2]); } else bindL(); }
{ const _xr=extraRoute; extraRoute=function(h){ const m=/^#cq-(\d+)-(-?\d+)$/.exec(h); if(m){ cornerQuiz(+m[1],+m[2]); return true; } const a=/^#cqall(?:-(\d))?$/.exec(h); if(a){ cqAll(a[1]==null?-1:+a[1]); return true; } return _xr(h); }; }
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>cnFetch(false).then(()=>{ if(/^#path/.test(location.hash)) try{ route(); }catch(e){} }),2500));

/* 🔐 الإدارة: قسم «ركن المتعلمين» */
function cornerAdmin(box){
  box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
  const load=()=>adminPost({op:'clist'}).then(r=>{ if(!r.ok){ box.innerHTML='<div class="warn">حدّث كود الـ Script أولًا.</div>'; return; }
    const N=(r.qs||[]).filter(x=>x.st!=='ok').sort((a,b)=>b.ts-a.ts), A=(r.qs||[]).filter(x=>x.st==='ok').sort((a,b)=>b.ts-a.ts), NO=(r.notes||[]).sort((a,b)=>a.n-b.n);
    const L=(n,k)=>{ try{ return esc(lessonLabel(n,k)); }catch(e){ return 'درس '+n; } };
    box.innerHTML=`<div class="ustats" style="grid-template-columns:repeat(3,1fr)"><div><b>${N.length}</b><span>❓ بانتظارك</span></div><div><b>${A.length}</b><span>✅ منشورة</span></div><div><b>${NO.length}</b><span>💡 ملاحظات</span></div></div>
    <div class="card"><b>❓ أسئلة جديدة</b>${N.map(x=>`<div class="cnit" data-qid="${esc(x.id)}"><div class="small">${L(x.n,x.k)} · ${esc(x.nick||'')}</div><textarea class="wi ar cqq" style="height:56px">${esc(x.q)}</textarea><textarea class="wi ar cqa" style="height:130px">${esc(x.a)}</textarea><div class="row2"><button class="btn sm" data-ok>✅ نشر للجميع</button><button class="btn sec sm" data-del>🗑️ حذف</button></div></div>`).join('')||'<div class="small">لا توجد أسئلة جديدة.</div>'}</div>
    <div class="card"><b>✅ أسئلة منشورة</b>${A.map(x=>`<div class="cnit" data-qid="${esc(x.id)}"><div class="small">${L(x.n,x.k)}</div><b>${esc(x.q)}</b><div class="row2" style="margin-top:4px"><button class="btn sec sm" data-hide>⏸️ إخفاء</button><button class="btn sec sm" data-del>🗑️ حذف</button></div></div>`).join('')||'<div class="small">لا شيء بعد.</div>'}</div>
    <div class="card"><b>💡 ملاحظات للجميع</b><div class="small">تُضاف من «🤖 المعلم ← اسأل ← 📌 احفظ في درسي ← 📢 للجميع».</div>${NO.map(x=>`<div class="cnit"><div class="small">${L(x.n,x.k)} · ${(x.qs||[]).length} أسئلة</div>${x.q?`<b>${esc(x.q)}</b>`:''}<div class="small">${esc(String(x.t).slice(0,160))}…</div><button class="btn sec sm" data-nd="${esc(x.id)}">🗑️ حذف</button></div>`).join('')||'<div class="small">لا توجد ملاحظات.</div>'}</div>`;
    const act=(el,body)=>{ el.querySelectorAll('button').forEach(b=>b.disabled=true); adminPost(body).then(()=>{ cnFetch(true); load(); }).catch(()=>toastMini('تعذّر')); };
    box.querySelectorAll('[data-qid]').forEach(el=>{ const id=el.dataset.qid;
      const ok=el.querySelector('[data-ok]'); if(ok) ok.onclick=()=>act(el,{op:'cqset',id,st:'ok',q:el.querySelector('.cqq').value.trim(),a:el.querySelector('.cqa').value.trim()});
      const hd=el.querySelector('[data-hide]'); if(hd) hd.onclick=()=>act(el,{op:'cqset',id,st:'new'});
      el.querySelector('[data-del]').onclick=async()=>{ if(await confirmBox('حذف السؤال نهائيًا؟')) act(el,{op:'cqset',id,del:1}); }; });
    box.querySelectorAll('[data-nd]').forEach(b=>b.onclick=async()=>{ if(await confirmBox('حذف الملاحظة من عند الجميع؟')) act(b.parentElement,{op:'cndel',id:b.dataset.nd}); });
  }).catch(()=>{ box.innerHTML='<div class="warn">تعذّر الاتصال</div>'; });
  load();
}

document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-nt]'); if(!b) return; e.stopPropagation(); const [n,k]=b.dataset.nt.split(':').map(Number); if(!cnOpen(n,k)){ toastMini('🔒 يُفتح ركن المتعلمين عند وصولك لهذا الدرس'); return; } noteSheet(n,k); },true);
