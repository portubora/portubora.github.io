/* 🔐 حماية محتوى الدروس التي لم يُنهِها المتعلم:
   في التطبيق: منع لقطة الشاشة وتسجيلها (FLAG_SECURE) ومنع تحديد النص ونسخه داخل الدرس.
   في الويب: لا يمكن منع لقطة الشاشة، فلا تُعرض «صفحة الدرس كاملة» لدرس لم يكتمل.
   الإدارة مستثناة في «وضع المعاينة» فقط. */
(function(){
  const own=()=>{ try{ return (typeof ownerBypass==='function'&&ownerBypass()); }catch(e){ return false; } }; /* الإدارة في «وضع المعاينة» فقط؛ «وضع المتعلم» مثل أي متعلم */
  const done=i=>{ try{ return !!ncDone()[i]; }catch(e){ return false; } };
  window.pbSecure=function(on){ on=!!on&&!own(); if(window.__pbSec===on) return; window.__pbSec=on;
    try{ if(window.AndroidApp&&typeof AndroidApp.setSecure==='function') AndroidApp.setSecure(on); }catch(e){}
    try{ document.documentElement.classList.toggle('pbnocopy',on); }catch(e){} };
  const check=()=>{ const h=location.hash||'', m=/^#newc-(\d+)$/.exec(h); pbSecure((!!m&&!done(+m[1]))||(/^#tutor/.test(h)&&!!window.__pbSecWords)); };
  window.addEventListener('hashchange',()=>{ if(!/^#tutor/.test(location.hash||'')) window.__pbSecWords=false; });
  window.addEventListener('hashchange',()=>setTimeout(check,0)); window.addEventListener('DOMContentLoaded',()=>setTimeout(check,500));
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) check(); });
  ['copy','cut'].forEach(ev=>document.addEventListener(ev,e=>{ if(window.__pbSec){ const t=e.target; if(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName)) return; e.preventDefault(); } },true));
  document.addEventListener('contextmenu',e=>{ if(window.__pbSec){ const t=e.target; if(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName)) return; e.preventDefault(); } },true);
  const css=document.createElement('style'); css.textContent='html.pbnocopy body,html.pbnocopy body *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}html.pbnocopy input,html.pbnocopy textarea{-webkit-user-select:text!important;user-select:text!important}'; (document.head||document.documentElement).appendChild(css);
  /* الويب: «صفحة الدرس كاملة» متاحة للدروس المكتملة فقط */
  if(typeof ncReadPage==='function'){ const RP=ncReadPage; window.ncReadPage=ncReadPage=function(i){ if(!IS_APP&&!own()&&!done(i)){ try{ toastMini('🔒 أكمل الدرس أولًا لترى صفحته كاملة.'); }catch(e){} return; } check(); return RP.apply(this,arguments); }; }
})();
