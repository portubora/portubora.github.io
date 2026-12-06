/* 👥 تقدّم كل حساب منفصل على الجهاز نفسه:
   عند الدخول بإيميل مختلف عن صاحب البيانات الحالية تُحفظ بيانات الحساب السابق جانبًا،
   وتُسترجع بيانات الحساب الجديد إن كانت على الجهاز، وإلا يبدأ ملفًا جديدًا (ثم تُعرض عليه نسخته السحابية إن وُجدت). */
const PB_STASH_KEYS=(typeof CS_KEYS!=='undefined'?CS_KEYS.filter(k=>k!=='ptMsgUrl'):['ptState']).concat(['ptSyncBase','ptSyncMod','ptSyncUp','ptMyMsgs','ptAutoBk','ptPhoneBk','ptBeforeCS','ptBeforeRestore','ptOutbox','ptBugs','ptStatePv']);
function pbFreeze(){ window.__pbSwitching=1; try{ window.persist=function(){}; persist=function(){}; }catch(e){} try{ if(!Storage.prototype.__pbsw){ const SI=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(window.__pbSwitching&&this===window.localStorage&&PB_STASH_KEYS.indexOf(k)>=0) return; return SI.call(this,k,v); }; Storage.prototype.__pbsw=1; } }catch(e){} }
function pbAccOwner(){ try{ return localStorage.getItem('ptAccOwner')||''; }catch(e){ return ''; } }
function pbStashSave(tag){ const o={}; PB_STASH_KEYS.forEach(k=>{ const v=localStorage.getItem(k); if(v!=null) o[k]=v; }); const j=JSON.stringify(o), K='ptStash:'+tag;
  for(let t=0;t<2;t++){ try{ localStorage.setItem(K,j); if(localStorage.getItem(K)===j) return true; }catch(e){} ['ptWFX','ptCorner'].forEach(k=>{ try{ localStorage.removeItem(k); }catch(e){} }); } return false; }
function pbStashFail(oldAcc){ try{ if(oldAcc!=null) localStorage.setItem('ptAcc',oldAcc); else localStorage.removeItem('ptAcc'); }catch(e){} try{ CS.busy=0; }catch(e){} try{ toastMini('⚠️ مساحة التخزين ممتلئة؛ لم يُبدَّل الحساب حتى لا يضيع التقدّم. وفّر مساحة على الجهاز ثم حاول مرة أخرى.'); }catch(e){} }
function pbStashLoad(tag){ let o=null; try{ o=JSON.parse(localStorage.getItem('ptStash:'+tag)||'null'); }catch(e){} PB_STASH_KEYS.forEach(k=>{ try{ localStorage.removeItem(k); }catch(e){} }); if(o) Object.keys(o).forEach(k=>{ try{ localStorage.setItem(k,o[k]); }catch(e){} }); try{ if(o) localStorage.removeItem('ptStash:'+tag); }catch(e){} return !!o; }
function pbStateName(){ try{ const s=JSON.parse(localStorage.getItem('ptState')||'null'); const P=s&&s.profiles&&s.profiles[s.active]; return P?{n:P.name||'',d:Object.keys(P.done||{}).length+(P.xp||0)}:null; }catch(e){ return null; } }
function pbAccSwitch(a,oldAcc){ try{ CS.busy=1; }catch(x){} const e=String(a.e).toLowerCase(), own=pbAccOwner();
  if(own&&own!==e&&!pbStashSave(own)) return pbStashFail(oldAcc);
  let had=pbStashLoad(e);
  if(!had){ /* بيانات قديمة بلا صاحب ومحفوظة باسم شخص يطابق اسم هذا الحساب */ const pend=localStorage.getItem('ptStash:?'); if(pend){ try{ const o=JSON.parse(pend), s=JSON.parse(o.ptState||'null'), P=s&&s.profiles&&s.profiles[s.active]; if(P&&a.n&&String(P.name).trim()===String(a.n).trim()){ localStorage.setItem('ptStash:'+e,pend); localStorage.removeItem('ptStash:?'); pbStashLoad(e); had=true; } }catch(x){} } }
  localStorage.setItem('ptAccOwner',e); if(!had&&a.n) localStorage.setItem('ptAccNewName',String(a.n).slice(0,20));
  pbFreeze(); try{ toastMini(had?'✅ رجع تقدّمك':'👋 أهلًا بك'); }catch(x){} setTimeout(()=>location.reload(),250); }
(function(){ if(typeof accSet!=='function') return; const prev=accSet;
  accSet=function(a){ let oldAcc=null; try{ oldAcc=localStorage.getItem('ptAcc'); }catch(x){} const r=prev.apply(this,arguments); try{ if(!a||!a.e) return r; const e=String(a.e).toLowerCase(), own=pbAccOwner();
      if(own===e) return r;
      if(own){ pbAccSwitch(a,oldAcc); return r; }
      if(localStorage.getItem('ptLoggedOut')==='1'){ localStorage.removeItem('ptLoggedOut'); pbAccSwitch(a,oldAcc); return r; } /* بعد تسجيل الخروج: نُرجع تقدّم هذا الحساب إن كان محفوظًا، وإلا ملف جديد */
      /* أول مرة بعد التحديث: لمن البيانات الحالية؟ */
      const cur=pbStateName(), never=!localStorage.getItem('ptSyncUp')&&!localStorage.getItem('ptSyncBase')&&!Object.keys(localStorage).some(k=>/^ptStash:/.test(k));
      if(never||!cur||!cur.d||!cur.n||cur.n==='أنا'||!a.n||String(cur.n).trim()===String(a.n).trim()){ localStorage.setItem('ptAccOwner',e); return r; }
      try{ CS.busy=1; }catch(x){}
      setTimeout(async()=>{ const yes=await confirmBox(`التقدّم الموجود على هذا الجهاز باسم «${esc(cur.n)}». هل هو تقدّمك؟`); if(yes){ localStorage.setItem('ptAccOwner',e); try{ CS.busy=0; csCheck(); }catch(x){} return; }
        if(!pbStashSave('?')) return pbStashFail(oldAcc); pbFreeze(); PB_STASH_KEYS.forEach(k=>{ try{ localStorage.removeItem(k); }catch(x){} }); localStorage.setItem('ptAccOwner',e); localStorage.setItem('ptAccNewName',String(a.n).slice(0,20)); toastMini('👋 بدأنا لك ملفًا جديدًا، وتقدّم «'+cur.n+'» محفوظ على الجهاز'); setTimeout(()=>location.reload(),250); },600);
    }catch(x){} return r; }; })();
/* اسم صاحب الملف الجديد */
document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ try{ const n=localStorage.getItem('ptAccNewName'); if(!n) return; localStorage.removeItem('ptAccNewName'); const p=curP(); if(p&&(!p.name||p.name==='أنا')){ p.name=n; persist(); if(/^#?(home)?$/.test(location.hash)) homePage(); } }catch(e){} },400));
/* زرّا الدعم أسفل الشاشات المقفلة لا يغطيان محتواها */
(function(){ const c=document.createElement('style'); c.textContent='body.pbsb #acForm,body.pbsb #trLock,body.pbsb #pbLock{padding-bottom:110px!important;overflow-y:auto!important;box-sizing:border-box}'; (document.head||document.documentElement).appendChild(c); })();

/* إصلاح الأجهزة التي تأثرت بالخلل السابق: بيانات «?» محفوظة جانبًا لكن الحالية ما زالت لنفس الشخص بينما الحساب لشخص آخر */
setTimeout(()=>{ try{ const pend=localStorage.getItem('ptStash:?'), a=(typeof accGet==='function'&&accGet())||null; if(!pend||!a||!a.e) return; if(pbAccOwner()!==String(a.e).toLowerCase()) return;
    const o=JSON.parse(pend), s0=JSON.parse(o.ptState||'null'), P0=s0&&s0.profiles&&s0.profiles[s0.active], cur=pbStateName(); if(!P0||!cur) return;
    if(String(P0.name).trim()!==String(cur.n).trim()||(a.n&&String(a.n).trim()===String(cur.n).trim())) return;
    pbFreeze(); PB_STASH_KEYS.forEach(k=>{ try{ localStorage.removeItem(k); }catch(x){} }); if(a.n) localStorage.setItem('ptAccNewName',String(a.n).slice(0,20)); setTimeout(()=>location.reload(),200); }catch(e){} },1200);
