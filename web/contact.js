/* 🎧 التواصل من داخل التطبيق فقط (لا أرقام هواتف) + 🔒 النسخ الاحتياطي للمشتركين فقط */
/* زرّان ثابتان أسفل أي شاشة تقفل التطبيق: الدعم والمساعدة + رسائلي */
function pbSupBarSync(){ try{ const lk=document.querySelector('#trLock,#acForm,#pbLock'); let b=document.getElementById('pbSupBar');
    document.body&&document.body.classList.toggle('pbsb',!!lk); if(!lk){ if(b) b.remove(); return; } if(b) return;
    b=document.createElement('div'); b.id='pbSupBar'; b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:100003;display:flex;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(244,247,245,.96);box-shadow:0 -2px 10px rgba(0,0,0,.06)';
    b.innerHTML='<button class="btn sec" style="flex:1" id="pbSbS">🎧 الدعم والمساعدة</button><button class="btn sec" style="flex:1" id="pbSbM">📬 رسائلي</button>';
    document.body.appendChild(b); b.querySelector('#pbSbS').onclick=()=>{ try{ contactBox({k:'acc'}); }catch(e){} }; b.querySelector('#pbSbM').onclick=()=>{ try{ pbMyMsgsModal(); }catch(e){} };
  }catch(e){} }
new MutationObserver(()=>pbSupBarSync()).observe(document.documentElement,{childList:true,subtree:false}); setInterval(()=>{ if(!document.hidden) pbSupBarSync(); },1500);
document.addEventListener('DOMContentLoaded',()=>{ try{ new MutationObserver(()=>pbSupBarSync()).observe(document.body,{childList:true}); }catch(e){} pbSupBarSync(); });

/* استبدال أزرار الواتساب برسائل داخل التطبيق */
document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('#acWa,#fgWa,#trWa'); if(!t) return; e.preventDefault(); e.stopImmediatePropagation();
  let a={}; try{ a=accGet()||{}; }catch(x){}
  if(t.id==='acWa') contactBox({k:'acc',topic:'act'});
  else if(t.id==='fgWa'){ const em=(document.getElementById('fgE')||{}).value||''; contactBox({k:'acc',topic:'pass',t:'لم يصلني رابط إعادة تعيين كلمة السر.'+(em?'\nالإيميل: '+em:'')}); }
  else if(t.id==='trWa'){ let dev=''; try{ dev=trState().dev||''; }catch(x){} contactBox({k:'acc',topic:'act',dev,t:'أريد تفعيل PortuBora.'}); }
},true);
(function(){ const fix=()=>{ document.querySelectorAll('#trWa').forEach(b=>{ if(!b.dataset.pbf){ b.dataset.pbf=1; b.textContent='🎧 اطلب التفعيل من PortuBora'; } }); document.querySelectorAll('#acWa').forEach(b=>{ if(!b.dataset.pbf){ b.dataset.pbf=1; b.textContent='🎧 راسل PortuBora'; } }); document.querySelectorAll('#fgWa').forEach(b=>{ if(!b.dataset.pbf){ b.dataset.pbf=1; b.textContent='لم يصلك؟ راسل PortuBora'; } }); };
  setInterval(()=>{ if(!document.hidden) fix(); },700); })();

/* 🔒 النسخ الاحتياطي والاسترجاع للمشتركين فقط (الحساب التجريبي لا يحفظ ولا يسترجع) */
function pbPaid(){ try{ if(typeof trOwnerSafe==='function'&&trOwnerSafe()) return true; const a=accGet(); if(!a||!a.srv) return true; return a.st!=='trial'; }catch(e){ return true; } }
(function(){
  const lockedPage=()=>{ const box=subPage('🛡️ النسخ الاحتياطي والاستعادة','me'); box.innerHTML=`<div class="card center"><div style="font-size:44px">🔒</div><b>النسخ الاحتياطي متاح للمشتركين فقط</b><p class="small" style="line-height:1.8">في الفترة التجريبية لا يمكن حفظ نسخة من تقدّمك أو استرجاع نسخة سابقة. تقدّمك محفوظ في حسابك، ويمكنك طلب تفعيل الاشتراك من PortuBora.</p><button class="btn wide" id="pbBkS">🎧 اطلب التفعيل من PortuBora</button></div>`; box.querySelector('#pbBkS').onclick=()=>contactBox({k:'acc',topic:'act'}); };
  const wrapBk=()=>{ if(window.PortuBoraBackup&&!PortuBoraBackup.__pbw){ const o=PortuBoraBackup.backupPage; PortuBoraBackup.backupPage=function(){ if(!pbPaid()) return lockedPage(); return o.apply(this,arguments); }; PortuBoraBackup.__pbw=1;
      const r=PortuBoraBackup.applyRestore; if(r) PortuBoraBackup.applyRestore=function(){ if(!pbPaid()) throw new Error('الاسترجاع متاح للمشتركين فقط'); return r.apply(this,arguments); }; } };
  wrapBk(); document.addEventListener('DOMContentLoaded',wrapBk);
  if(typeof pxRun==='function'){ const o=pxRun; pxRun=function(){ if(!pbPaid()) return Promise.resolve(null); return o.apply(this,arguments); }; }
  if(typeof pxRestore==='function'){ const o=pxRestore; pxRestore=function(){ if(!pbPaid()) throw new Error('الاسترجاع متاح للمشتركين فقط'); return o.apply(this,arguments); }; }
  if(typeof abkRun==='function'){ const o=abkRun; abkRun=async function(){ if(!pbPaid()) return null; return o.apply(this,arguments); }; }
})();
