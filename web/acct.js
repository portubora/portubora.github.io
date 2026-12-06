/* 👥 الحسابات: تسجيل بإيميل وكلمة سر، والتحكم في التفعيل من الإدارة.
   كلمة السر لا تُرسل أبدًا: يُرسل فقط بصمة SHA-256(email|password)، والسكربت يخزّن بصمة البصمة مع ملح. */
function sha256(str){ const b=new TextEncoder().encode(str), K=[],H=[]; let n=2,c=0; const isP=x=>{ for(let i=2;i*i<=x;i++) if(x%i===0) return false; return true; }; while(c<64){ if(isP(n)){ if(c<8) H[c]=(Math.pow(n,1/2)%1)*4294967296|0; K[c]=(Math.pow(n,1/3)%1)*4294967296|0; c++; } n++; }
  const l=b.length, w=new Uint8Array(((l+9+63)>>6)<<6); w.set(b); w[l]=0x80; const bl=l*8, dv=new DataView(w.buffer); dv.setUint32(w.length-4,bl>>>0); dv.setUint32(w.length-8,Math.floor(bl/4294967296));
  const r=(x,s)=>(x>>>s)|(x<<(32-s)); const W=new Uint32Array(64);
  for(let o=0;o<w.length;o+=64){ for(let i=0;i<16;i++) W[i]=dv.getUint32(o+i*4); for(let i=16;i<64;i++){ const s0=r(W[i-15],7)^r(W[i-15],18)^(W[i-15]>>>3), s1=r(W[i-2],17)^r(W[i-2],19)^(W[i-2]>>>10); W[i]=(W[i-16]+s0+W[i-7]+s1)|0; }
    let [a,bb,cc,d,e,f,g,h]=H; for(let i=0;i<64;i++){ const S1=r(e,6)^r(e,11)^r(e,25), ch=(e&f)^(~e&g), t1=(h+S1+ch+K[i]+W[i])|0, S0=r(a,2)^r(a,13)^r(a,22), mj=(a&bb)^(a&cc)^(bb&cc), t2=(S0+mj)|0; h=g; g=f; f=e; e=(d+t1)|0; d=cc; cc=bb; bb=a; a=(t1+t2)|0; }
    H[0]=(H[0]+a)|0; H[1]=(H[1]+bb)|0; H[2]=(H[2]+cc)|0; H[3]=(H[3]+d)|0; H[4]=(H[4]+e)|0; H[5]=(H[5]+f)|0; H[6]=(H[6]+g)|0; H[7]=(H[7]+h)|0; }
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join(''); }
const ACC_GRACE=3*864e5;
function accPK(e,pw){ return sha256(String(e).trim().toLowerCase()+'|'+pw); }
function accGet(){ try{ return JSON.parse(localStorage.getItem('ptAcc')||'null'); }catch(e){ return null; } }
function accSet(a){ try{ localStorage.setItem('ptAcc',JSON.stringify(a)); }catch(e){} }
function accPost(b){ const u=msgUrl(); if(!u) return Promise.reject({code:'network'}); return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(r=>r.json()); }
function accProg(){ try{ const p=curP(); return {d:Object.keys(p.done||{}).length,s:streakOf(p),x:p.xp||0,b:(typeof bugList==='function'?bugList().length:0),n:p.name||''}; }catch(e){ return {}; } }
/* مزامنة الحالة مع السكربت (مرة كل ساعة أو عند الفتح) */
async function accSync(force){ const a=accGet(); if(!a||!a.e) return null; if(!force&&a.chk&&Date.now()-a.chk<36e5) return a;
  try{ const r=await accPost({op:'acct',e:a.e,pk:a.pk,dev:trDev(),ver:(typeof APP_VER!=='undefined'?APP_VER:''),prog:accProg(),reg:a.pend?{n:a.n,wa:a.wa}:null});
    if(r&&r.ok){ Object.assign(a,{st:r.st,until:r.until,chk:Date.now(),srv:1,mc:r.mc,v:r.v===0?0:1}); delete a.pend; accSet(a); }
    else if(r&&r.err==='key'){ a.srv=0; accSet(a); }
    else if(r&&r.err==='gone'){ accWipeLocal(a.e); return; }
    else if(r&&r.err==='auth'){ a.st='auth'; a.chk=Date.now(); accSet(a); }
  }catch(e){} accRun(); return a; }
/* الحالة → مفتوح أم مقفول */
function accState(){ const a=accGet(); if(!a) return {need:true};
  if(!a.srv) return {legacy:true};
  const now=Date.now(); if(a.chk&&now-a.chk>ACC_GRACE) return {lock:'net'};
  if(a.v===0) return {lock:'unv'}; if(a.st==='frozen') return {lock:'frozen'}; if(a.st==='cancel') return {lock:'cancel'}; if(a.st==='auth') return {lock:'auth'};
  if(a.until && a.until<now) return {lock:a.st==='trial'?'trial':'expired'};
  return {ok:true,left:a.until?Math.ceil((a.until-now)/864e5):null,trial:a.st==='trial',mc:a.mc}; }
function accLock(kind){ if(document.getElementById('trLock')) return; const T={net:['اتصل بالإنترنت','يحتاج التطبيق للاتصال بالإنترنت مرة كل 3 أيام للتحقق من حسابك.'],frozen:['الحساب مجمّد','حسابك مجمّد مؤقتًا. تقدمك محفوظ. راسل PortuBora.'],cancel:['الحساب ملغي','تم إلغاء هذا الحساب. راسل PortuBora.'],trial:['انتهت الفترة التجريبية','تقدمك محفوظ. اطلب التفعيل من PortuBora.'],expired:['انتهت مدة التفعيل','تقدمك محفوظ. اطلب التجديد من PortuBora.'],auth:['تعذّر التحقق من الحساب','سجّل الدخول من جديد.'],unv:['📧 أكّد بريدك','أرسلنا رابط تأكيد إلى بريدك. افتح الرسالة واضغط «أكّد بريدي» ثم ارجع هنا؛ سيُفتح التطبيق وحده. لم تجدها؟ افحص مجلد Spam.']}[kind];
  const a=accGet()||{}, o=document.createElement('div'); o.id='trLock';
  o.innerHTML=`<div class="mbox center"><img src="logo.png" alt="" style="width:84px;border-radius:20px"><h2>${T[0]}</h2><p class="small">${T[1]}</p><div class="card pb-email" dir="ltr" lang="en" style="margin:8px 0;direction:ltr;text-align:left;unicode-bidi:isolate">${esc(a.e||'')}</div>
  ${kind==='unv'?'<button class="btn wide" id="acRe">🔄 أكّدت — تحقّق الآن</button><button class="btn sec wide" id="acRs" style="margin-top:6px">📨 أعد إرسال الرابط</button><button class="btn sec wide" id="acOut" style="margin-top:6px">✏️ الإيميل غير صحيح؟ سجّل من جديد</button><div class="small center" id="acRsM" style="margin-top:6px"></div>':kind==='net'?'<button class="btn wide" id="acRe">🔄 تحقّق الآن</button>':kind==='auth'?'<button class="btn wide" id="acOut">🚪 تسجيل الدخول</button>':`<button class="btn wide" id="acWa">🎧 راسل PortuBora</button><button class="btn sec wide" id="acRe" style="margin-top:6px">🔄 تحقّق الآن</button>`}</div>`;
  document.body.appendChild(o);
  const re=o.querySelector('#acRe'); if(re) re.onclick=async()=>{ const t0=re.textContent; re.disabled=true; re.textContent='⏳ جارٍ التحقق…'; await accSync(true); const s=accState();
    if(!s.lock&&!s.need){ o.remove(); accRun(); return; } re.disabled=false; re.textContent=t0; const mm=o.querySelector('#acRsM'), tx=s.lock==='unv'?'لم يُؤكَّد بريدك بعد. افتح الرسالة واضغط «أكّد بريدي»، ثم اضغط هنا مرة أخرى.':'لم يكتمل التحقق. تأكد من الإنترنت وحاول مرة أخرى.'; if(mm) mm.textContent=tx; else toastMini(tx); };
  /* التواصل عبر الدعم داخل التطبيق (contact.js) */
  const out=o.querySelector('#acOut'); if(out) out.onclick=()=>{ localStorage.removeItem('ptAcc'); o.remove(); accRun(); };
  if(kind==='unv'){ const rs=o.querySelector('#acRs'); rs.onclick=async()=>{ rs.disabled=true; let r=null; try{ r=await accPost({op:'uvsend',e:a.e,pk:a.pk}); }catch(x){} o.querySelector('#acRsM').textContent=r&&r.ok?(r.v?'✅ حسابك مؤكَّد':r.sent?'📨 أُرسل رابط جديد':'انتظر دقيقة ثم أعد المحاولة'):capFor('network'); setTimeout(()=>{ rs.disabled=false; },30000); if(r&&r.v){ const x=accGet(); x.v=1; accSet(x); o.remove(); accRun(); } };
    const iv=setInterval(async()=>{ if(!document.body.contains(o)){ clearInterval(iv); return; } const x=accGet(); if(!x){ clearInterval(iv); return; } x.chk=0; accSet(x); await accSync(true); if((accGet()||{}).v!==0){ clearInterval(iv); o.remove(); accRun(); toastMini('✅ تم تأكيد بريدك'); } },6000); }
}
/* شاشة التسجيل / الدخول */
function accForm(mode){
  if(document.getElementById('acForm')) document.getElementById('acForm').remove(); const reg=mode!=='login', o=document.createElement('div'); o.id='acForm'; o.className='trwrap';
  o.innerHTML=`<div class="mbox"><div class="center"><img src="logo.png" alt="" style="width:72px;border-radius:18px"><h2 style="margin:6px 0">${reg?'إنشاء حساب':'تسجيل الدخول'}</h2></div>
  ${reg?'<input class="inp" id="acN" placeholder="الاسم" style="width:100%">':''}
  <input class="inp" id="acE" type="email" dir="ltr" placeholder="الإيميل" style="width:100%;margin-top:6px">
  <input class="inp" id="acP" type="password" dir="ltr" placeholder="كلمة السر (6 أحرف على الأقل)" style="width:100%;margin-top:6px">
  ${reg?'<input class="inp" id="acP2" type="password" dir="ltr" placeholder="أعد كتابة كلمة السر" style="width:100%;margin-top:6px"><div class="small" style="margin-top:6px">🔒 اسمك وإيميلك وملخص تقدمك يُرسل إلى PortuBora لمتابعة النسخة التجريبية. كلمة السر لا تُرسل أبدًا.</div>':''}
  <button class="btn wide" id="acGo" style="margin-top:10px">${reg?'✅ إنشاء الحساب':'🔓 دخول'}</button><button class="link" id="acSw" style="display:block;margin:8px auto 0">${reg?'عندي حساب بالفعل — تسجيل الدخول':'ليس عندي حساب — إنشاء حساب'}</button>${!reg&&!IS_APP?'<button class="link" id="acCd" style="display:block;margin:8px auto 0">📱 دخول بكود من التطبيق</button>':''}${reg?'':'<button class="link" id="acFg" style="display:block;margin:6px auto 0">🔑 نسيت كلمة السر؟</button>'}<div class="small center" id="acM" style="color:var(--red);margin-top:6px"></div></div>`;
  document.body.appendChild(o); const M=t=>o.querySelector('#acM').textContent=t;
  o.querySelector('#acSw').onclick=()=>accForm(reg?'login':'reg');
  const fg=o.querySelector('#acFg'); if(fg) fg.onclick=()=>accForgot(o.querySelector('#acE').value.trim().toLowerCase());
  const cd=o.querySelector('#acCd'); if(cd) cd.onclick=()=>{ const m=document.createElement('div'); m.className='modal accode'; m.style.zIndex=100001; m.innerHTML=`<div class="mbox center"><b>📱 دخول بكود من التطبيق</b><p class="small">في التطبيق على هاتفك: حسابي ← «🌐 افتح نسخة الويب بحسابك» — سيظهر لك كود من 6 أرقام.</p><input class="inp" id="cdIn" inputmode="numeric" dir="ltr" maxlength="6" placeholder="••••••" style="width:100%;font-size:1.6rem;text-align:center;letter-spacing:6px"><input class="inp" id="cdE" type="email" dir="ltr" placeholder="إيميل الحساب" style="width:100%;margin-top:6px"><button class="btn wide" id="cdGo" style="margin-top:8px">✅ دخول</button><button class="btn sec wide" id="cdNo" style="margin-top:6px">إلغاء</button><div class="small" id="cdM" style="color:var(--red);margin-top:6px"></div></div>`; document.body.appendChild(m); try{ m.querySelector('#cdE').value=o.querySelector('#acE').value.trim(); }catch(_){}
    m.querySelector('#cdNo').onclick=()=>m.remove(); const go=m.querySelector('#cdGo'); go.onclick=async()=>{ go.disabled=true; const ok=await accCodeLogin(m.querySelector('#cdIn').value,m.querySelector('#cdM'),m.querySelector('#cdE').value); if(!ok) go.disabled=false; }; };
  o.querySelector('#acGo').onclick=async()=>{ const e=o.querySelector('#acE').value.trim().toLowerCase(), pw=o.querySelector('#acP').value;
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){ M('اكتب إيميلًا صحيحًا'); return; } if(pw.length<6){ M('كلمة السر 6 أحرف على الأقل'); return; }
    const pk=accPK(e,pw), btn=o.querySelector('#acGo'); btn.disabled=true; M('');
    if(reg){ const n=o.querySelector('#acN').value.trim(), wa=''; if(n.length<2){ M('اكتب اسمك'); btn.disabled=false; return; } if(pw!==o.querySelector('#acP2').value){ M('كلمتا السر غير متطابقتين'); btn.disabled=false; return; }
      let r=null; try{ r=await accPost({op:'ureg',e,pk,n,wa,dev:trDev(),ver:(typeof APP_VER!=='undefined'?APP_VER:''),prog:accProg()}); }catch(x){}
      if(r&&!r.ok&&r.err==='exists'){ M('هذا الإيميل مسجّل بالفعل. استخدم «تسجيل الدخول».'); btn.disabled=false; return; }
      if(r&&r.ok){ try{ const el=String(e).toLowerCase(); localStorage.removeItem('ptStash:'+el); if(pbAccOwner()===el){ pbFreeze(); PB_STASH_KEYS.forEach(k=>{ try{ localStorage.removeItem(k); }catch(x){} }); localStorage.removeItem('ptAccOwner'); localStorage.setItem('ptLoggedOut','1'); } }catch(x){} }
      accSet({e,pk,n,wa,v:r&&r.ok?(r.v===0?0:1):0,st:r&&r.ok?r.st:'trial',until:r&&r.ok?r.until:Date.now()+14*864e5,chk:Date.now(),srv:r&&r.ok?1:(r&&r.err==='key'?0:1),pend:!(r&&r.ok)});
      try{ const p=curP(); if(!p.name||p.name==='أنا'){ p.name=n.slice(0,20); persist(); } }catch(x){}
      if(r&&r.ok) try{ localStorage.setItem('ptGemAsk','1'); }catch(x){}
      o.remove(); toastMini(r&&r.ok&&r.v===0?'📧 أرسلنا رابط تأكيد إلى بريدك':'✅ تم إنشاء حسابك'); accRun(); return; }
    let r=null; try{ r=await accPost({op:'ulogin',e,pk,dev:trDev()}); }catch(x){ M(capFor('network')); btn.disabled=false; return; }
    if(!r||!r.ok){ M(r&&r.err==='auth'?'الإيميل أو كلمة السر غير صحيحة.'+(r.left?' باقي '+r.left+' '+(r.left===1?'محاولة':'محاولات')+'.':''):r&&r.err==='wait'?'محاولات كثيرة. انتظر '+Math.max(1,Math.ceil((r.sec||300)/60))+' دقائق ثم حاول مرة أخرى.':r&&r.err==='locked'?'أُوقف الدخول لحماية حسابك بعد محاولات خاطئة كثيرة. أرسلنا إلى بريدك رابطًا لاختيار كلمة سر جديدة (افحص Spam)، أو استخدم «نسيت كلمة السر».':r&&r.err==='key'?'الخدمة غير مفعّلة بعد':capFor('network')); btn.disabled=false; return; }
    accSet({e,pk,n:r.n,wa:r.wa,st:r.st,until:r.until,chk:Date.now(),srv:1,mc:r.mc,v:r.v===0?0:1}); o.remove(); toastMini('✅ أهلًا بعودتك!'); accRun(); try{ if(typeof csCheck==='function') setTimeout(csCheck,800); }catch(x){} };
}
function accChangePw(){ const a=accGet(); if(!a) return; const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100001;
  m.innerHTML=`<div class="mbox"><b>🔑 تغيير كلمة السر</b><div class="small" dir="ltr" style="margin:4px 0">${esc(a.e||'')}</div>
  <input class="inp" id="cpO" type="password" dir="ltr" placeholder="${a.mc?'كلمة السر المؤقتة':'كلمة السر الحالية'}" style="width:100%">
  <input class="inp" id="cpN" type="password" dir="ltr" placeholder="كلمة السر الجديدة (6 أحرف على الأقل)" style="width:100%;margin-top:6px">
  <input class="inp" id="cpN2" type="password" dir="ltr" placeholder="أعد كتابة الجديدة" style="width:100%;margin-top:6px">
  <button class="btn wide" id="cpGo" style="margin-top:8px">💾 حفظ</button><button class="btn sec wide" id="cpNo" style="margin-top:6px">إلغاء</button><div class="small center" id="cpM" style="color:var(--red);margin-top:6px"></div></div>`;
  document.body.appendChild(m); const M=t=>m.querySelector('#cpM').textContent=t; m.querySelector('#cpNo').onclick=()=>m.remove();
  m.querySelector('#cpGo').onclick=async()=>{ const o=m.querySelector('#cpO').value, n=m.querySelector('#cpN').value, n2=m.querySelector('#cpN2').value;
    const opk=accPK(a.e,o); if(!o||opk!==a.pk){ M('كلمة السر الحالية غير صحيحة'); return; } if(n.length<6){ M('الجديدة 6 أحرف على الأقل'); return; } if(n!==n2){ M('كلمتا السر الجديدتان غير متطابقتين'); return; } if(n===o){ M('اختر كلمة سر مختلفة عن الحالية'); return; }
    const b=m.querySelector('#cpGo'); b.disabled=true; M(''); const npk=accPK(a.e,n);
    try{ const r=await accPost({op:'upw',e:a.e,pk:opk,npk}); if(r&&r.ok){ a.pk=npk; a.mc=0; accSet(a); m.remove(); toastMini('✅ تم تغيير كلمة السر'); } else { M(r&&r.err==='auth'?'كلمة السر الحالية غير صحيحة':capFor((r&&r.err)||'network')); b.disabled=false; } }catch(e){ M(capFor('network')); b.disabled=false; } }; }
/* 🚪 تسجيل الخروج: التقدم يبقى محفوظًا على الجهاز */
/* 🗑️ الحساب حُذف نهائيًا من الإدارة: تُمسح بياناته من هذا الجهاز، ويعود كأنه أول مرة */
function accWipeLocal(e){ e=String(e||'').toLowerCase(); try{ localStorage.removeItem('ptStash:'+e); if(pbAccOwner()===e){ pbFreeze(); PB_STASH_KEYS.forEach(k=>{ try{ localStorage.removeItem(k); }catch(x){} }); localStorage.removeItem('ptAccOwner'); }
    localStorage.removeItem('ptAcc'); localStorage.setItem('ptLoggedOut','1'); }catch(x){} setTimeout(()=>{ location.hash=''; location.reload(); },200); }
async function accLogout(){ if(!(await confirmBox('تسجيل الخروج من الحساب؟ تقدمك يبقى محفوظًا على هذا الجهاز، وستحتاج الإيميل وكلمة السر للدخول مرة أخرى.'))) return; try{ const own=pbAccOwner(); if(own&&!pbStashSave(own)){ toastMini('⚠️ مساحة التخزين ممتلئة؛ لم يتم تسجيل الخروج حتى لا يضيع التقدّم.'); return; }
    pbFreeze(); PB_STASH_KEYS.forEach(k=>{ try{ localStorage.removeItem(k); }catch(x){} }); }catch(e){}
  try{ localStorage.removeItem('ptAcc'); localStorage.removeItem('ptAccOwner'); localStorage.setItem('ptLoggedOut','1'); }catch(e){}
  toastMini('🚪 تم تسجيل الخروج'); setTimeout(()=>{ location.hash=''; location.reload(); },300); }
function accRun(){
  if(typeof TRIAL_ON==='undefined'||!TRIAL_ON) return; if(trOwner()) return;
  const out=(()=>{ try{ return localStorage.getItem('ptLoggedOut')==='1'; }catch(e){ return false; } })(), s=accState();
  /* بعد تسجيل الخروج: نموذج الدخول أولًا. وبعد إنشاء حساب: تأكيد البريد قبل أسئلة البداية */
  if(!STATE.onboarded&&!(out&&s.need)&&s.lock!=='unv'){ const l0=document.getElementById('trLock'); if(l0){ l0.remove(); try{ route(); }catch(e){} } return; }
  if(s.need){ if(!document.getElementById('acForm')) accForm(out?'login':'reg'); return; }
  if(s.legacy) return trRunLegacy();
  if(s.lock) return accLock(s.lock);
  const l=document.getElementById('trLock'); if(l){ l.remove(); if(!STATE.onboarded) try{ route(); }catch(e){} }
  accGemAsk();
  if(s.mc && !window.__mcAsked){ window.__mcAsked=1; setTimeout(()=>{ toastMini('🔑 كلمة السر مؤقتة — غيّرها الآن'); accChangePw(); },800); }
}
/* 🤖 بعد إنشاء الحساب: اقتراح مفتاح Gemini الخاص (حتى إضافته يعمل المعلم من رصيد PortuBora المشترك) */
function accGemAsk(){ try{ if(typeof IS_APP!=='undefined'&&!IS_APP) return; if(localStorage.getItem('ptGemAsk')!=='1') return; if(typeof gemUserKey==='function'&&gemUserKey()){ localStorage.removeItem('ptGemAsk'); return; } if(window.__gemAsked||document.querySelector('.modal')) return; window.__gemAsked=1; }catch(e){ return; }
  setTimeout(()=>{ if(document.querySelector('.modal,#acForm,#trLock')){ window.__gemAsked=0; return; } try{ localStorage.removeItem('ptGemAsk'); }catch(e){} const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100002;
    m.innerHTML=`<div class="mbox center"><div style="font-size:40px">🤖</div><b>المعلم الذكي الخاص بك</b><p class="small" style="line-height:1.9;margin:8px 0">المعلم الذكي يعمل الآن من رصيد PortuBora المشترك، وله عدد محدد من الأسئلة كل يوم.<br>أنشئ مفتاحك المجاني من Google في دقيقتين، فيعمل المعلم لك وحدك من غير هذا الحد المشترك.</p><button class="btn wide" id="gaGo">🔑 أنشئ مفتاحي الآن</button><button class="btn sec wide" id="gaNo" style="margin-top:6px">لاحقًا من «حسابي»</button></div>`;
    document.body.appendChild(m); m.querySelector('#gaNo').onclick=()=>m.remove(); m.querySelector('#gaGo').onclick=()=>{ m.remove(); try{ gemKeyPage(); }catch(e){} }; },1500); }
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ accRun(); accSync(); },700));
window.addEventListener('hashchange',()=>{ accRun(); }); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) accSync(); });

/* 👥 الإدارة: المستخدمون */
/* usersPage → admin.js */

/* 🔑 نسيت كلمة السر: رابط على البريد لاختيار كلمة سر جديدة (التقدّم المحفوظ مرتبط بالإيميل فلا يضيع) */
function accForgot(e0){ const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100001;
  m.innerHTML=`<div class="mbox"><b>🔑 نسيت كلمة السر</b><p class="small">نرسل لك رابطًا على بريدك؛ تفتحه وتختار كلمة سر جديدة. تقدّمك يبقى محفوظًا كما هو.</p>
  <input class="inp" id="fgE" type="email" dir="ltr" placeholder="إيميل حسابك" value="${esc(e0||'')}" style="width:100%">
  <button class="btn wide" id="fgGo" style="margin-top:8px">📨 أرسل الرابط</button><button class="btn sec wide" id="fgNo" style="margin-top:6px">إغلاق</button><div class="small center" id="fgM" style="margin-top:6px"></div><button class="link" id="fgWa" style="display:none;margin:6px auto 0">لم يصلك؟ راسل PortuBora</button></div>`;
  document.body.appendChild(m); m.querySelector('#fgNo').onclick=()=>m.remove();
  m.querySelector('#fgGo').onclick=async()=>{ const e=m.querySelector('#fgE').value.trim().toLowerCase(), M=m.querySelector('#fgM'), g=m.querySelector('#fgGo'); if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){ M.textContent='اكتب الإيميل بشكل صحيح'; return; }
    g.disabled=true; M.textContent='⏳…'; let r=null; try{ r=await accPost({op:'ufgt',e}); }catch(x){}
    M.innerHTML=r&&r.mail?'✅ أرسلنا الرابط إلى <b dir="ltr">'+esc(e)+'</b>. افتح بريدك (وافحص Spam)، اختر كلمة سر جديدة، ثم ادخل بها هنا.':r&&r.ok?'إن كان هذا الإيميل مسجّلًا فسيصله الرابط خلال دقيقة. تأكّد من كتابته صحيحًا.':capFor('network');
    setTimeout(()=>{ g.disabled=false; },30000);
    const w=m.querySelector('#fgWa'); w.style.display='block'; /* التواصل عبر الدعم داخل التطبيق (contact.js) */ }; }
/* 📧 نقل الحساب (بكل تقدّمه) إلى إيميل آخر — يُؤكَّد برابط على الإيميل الجديد */
function accChangeEmail(){ const a=accGet(); if(!a) return; const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100001;
  m.innerHTML=`<div class="mbox"><b>📧 نقل حسابي إلى إيميل آخر</b><p class="small">ينتقل حسابك وكل تقدّمك إلى الإيميل الجديد، وتبقى كلمة السر كما هي.</p><div class="small" dir="ltr">${esc(a.e||'')} ➜</div>
  <input class="inp" id="ceE" type="email" dir="ltr" placeholder="الإيميل الجديد" style="width:100%;margin-top:4px"><input class="inp" id="ceP" type="password" dir="ltr" placeholder="كلمة السر الحالية" style="width:100%;margin-top:6px">
  <button class="btn wide" id="ceGo" style="margin-top:8px">📨 أرسل رابط التأكيد</button><button class="btn sec wide" id="ceNo" style="margin-top:6px">إغلاق</button><div class="small center" id="ceM" style="margin-top:6px"></div></div>`;
  document.body.appendChild(m); let iv=0; const M=t=>m.querySelector('#ceM').innerHTML=t; m.querySelector('#ceNo').onclick=()=>{ clearInterval(iv); m.remove(); };
  m.querySelector('#ceGo').onclick=async()=>{ const ne=m.querySelector('#ceE').value.trim().toLowerCase(), pw=m.querySelector('#ceP').value, g=m.querySelector('#ceGo');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ne)){ M('اكتب الإيميل الجديد بشكل صحيح'); return; } if(ne===a.e){ M('هذا هو إيميلك الحالي'); return; } if(accPK(a.e,pw)!==a.pk){ M('كلمة السر غير صحيحة'); return; }
    const npk=accPK(ne,pw); g.disabled=true; M('⏳…'); let r=null; try{ r=await accPost({op:'umove',e:a.e,pk:a.pk,ne,npk}); }catch(x){}
    if(!(r&&r.ok)){ g.disabled=false; M(r&&r.err==='exists'?'هذا الإيميل مسجّل بحساب آخر':r&&r.err==='key'?'حدّث كود الـ Script أولًا':r&&r.err==='mail'?'تعذّر إرسال البريد — حدّث السكربت وأعطه إذن البريد':capFor((r&&r.err)||'network')); return; }
    M('📨 أرسلنا رابط تأكيد إلى <b dir="ltr">'+esc(ne)+'</b>. افتحه واضغط «أكّد النقل»… ننتظر هنا ⏳');
    iv=setInterval(async()=>{ if(!document.body.contains(m)){ clearInterval(iv); return; } let x=null; try{ x=await accPost({op:'acct',e:ne,pk:npk,dev:trDev()}); }catch(_){} if(!(x&&x.ok)) return; clearInterval(iv);
      const b=accGet()||{}; try{ const ow=localStorage.getItem('ptAccOwner'); if(ow&&ow!==ne){ const st=localStorage.getItem('ptStash:'+ow); if(st!=null){ localStorage.setItem('ptStash:'+ne,st); localStorage.removeItem('ptStash:'+ow); } } localStorage.setItem('ptAccOwner',ne); }catch(_){} accSet(Object.assign(b,{e:ne,pk:npk,pe:a.e,st:x.st,until:x.until,chk:Date.now(),srv:1,v:1,mc:0}));
      try{ localStorage.setItem('ptSyncMod',String(Date.now())); localStorage.setItem('ptSyncBase','0'); if(typeof csPush==='function') await csPush(true); }catch(_){}
      m.remove(); toastMini('✅ صار حسابك على '+ne); try{ route(); }catch(_){} },5000); }; }
/* 🌐 فتح نسخة الويب بنفس الحساب (رابط دخول لمرة واحدة صالح 10 دقائق) */
async function accOpenWeb(){ const a=accGet(); if(!a||!a.e){ openExt(WEB_URL); return; } toastMini('⏳ نجهّز كود الدخول…');
  let r=null; try{ r=await accPost({op:'wtok',e:a.e,pk:a.pk}); }catch(x){}
  if(!(r&&r.ok&&r.code)){ toastMini(r&&r.err==='key'?'حدّث كود الـ Script أولًا':'تعذّر تجهيز الكود — تأكد من الإنترنت'); return; }
  const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox center"><b>🌐 الدخول لنسخة الويب</b><p class="small">في صفحة الويب اضغط «📱 دخول بكود من التطبيق»، واكتب هذا الكود مع إيميل حسابك. صالح 10 دقائق ولمرة واحدة.</p>
    <div dir="ltr" style="font-size:2.2rem;font-weight:800;letter-spacing:6px;margin:8px 0">${r.code}</div><button class="btn wide" id="owGo">🌐 افتح الويب الآن</button><button class="btn sec wide" id="owNo" style="margin-top:6px">إغلاق</button></div>`;
  document.body.appendChild(m); m.querySelector('#owNo').onclick=()=>m.remove(); m.querySelector('#owGo').onclick=()=>openExt(WEB_URL+'#wl-'+r.tok); }
async function accCodeLogin(code,M,em){ code=String(code||'').replace(/[^0-9a-f]/gi,''); const long=code.length>=20; em=String(em||'').trim().toLowerCase();
  if(!long&&!/^[0-9]{6}$/.test(code)){ M&&(M.textContent='اكتب الكود المكوّن من 6 أرقام'); return false; }
  if(!long&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){ M&&(M.textContent='اكتب إيميل الحساب'); return false; }
  let r=null; try{ r=await accPost({op:'wtokuse',tok:code,e:em}); }catch(x){ M&&(M.textContent=capFor('network')); return false; }
  if(!(r&&r.ok)){ const t=r&&r.err==='wait'?'محاولات كثيرة. انتظر '+Math.max(1,Math.ceil((r.sec||300)/60))+' دقائق ثم حاول مرة أخرى.':r&&r.err==='mailed'?'محاولات كثيرة. أرسلنا إلى بريد الحساب رابطًا لتأكيد الدخول واختيار كلمة سر جديدة.':'الكود غير صحيح أو انتهت صلاحيته.'+(r&&r.left?' باقي '+r.left+' '+(r.left===1?'محاولة':'محاولات')+'.':' اطلب كودًا جديدًا من التطبيق.'); M&&(M.textContent=t); return false; }
  accSet({e:r.e,pk:r.pk,n:r.n,wa:r.wa,chk:0,srv:1}); try{ const p=curP(); if(!p.name||p.name==='أنا'){ p.name=String(r.n||'').slice(0,20); persist(); } }catch(x){}
  document.querySelectorAll('#acForm,#trLock,.modal.accode').forEach(x=>x.remove()); toastMini('✅ دخلت بحسابك'); try{ await accSync(true); }catch(x){} try{ route(); }catch(x){} return true; }
async function accWebLogin(){ const m=/^#wl-([a-f0-9]{8,40})$/.exec(location.hash||''); if(!m) return; history.replaceState(null,'',location.pathname+location.search+'#home');
  try{ const r=await accPost({op:'wtokuse',tok:m[1]}); if(r&&r.ok){ accSet({e:r.e,pk:r.pk,n:r.n,wa:r.wa,chk:0,srv:1}); try{ const p=curP(); if(!p.name||p.name==='أنا'){ p.name=String(r.n||'').slice(0,20); persist(); } }catch(x){} document.querySelectorAll('#acForm,#trLock').forEach(x=>x.remove()); toastMini('✅ دخلت بحسابك'); try{ await accSync(true); }catch(x){} try{ route(); }catch(x){} }
    else toastMini('انتهت صلاحية رابط الدخول — افتحه من التطبيق مرة أخرى'); }catch(x){} }
window.addEventListener('DOMContentLoaded',()=>{ if(/^#wl-/.test(location.hash||'')) setTimeout(accWebLogin,50); }); window.addEventListener('hashchange',()=>{ if(/^#wl-/.test(location.hash||'')) accWebLogin(); });
