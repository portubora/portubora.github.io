/* 🔁 نسخ احتياطي تلقائي أسبوعي (تطبيق الأندرويد): نسخة مشفّرة تُحفظ في «التنزيلات» مرة كل 7 أيام عند فتح التطبيق.
   كلمة مرور النسخ التلقائي تُحفظ على هذا الهاتف فقط (ptAutoBk) — لا تُرسل لأي مكان، ولا تدخل في النسخة نفسها. */
const ABK_DAYS=7;
function abkGet(){ try{ return JSON.parse(localStorage.getItem('ptAutoBk')||'null'); }catch(e){ return null; } }
function abkSet(v){ try{ v?localStorage.setItem('ptAutoBk',JSON.stringify(v)):localStorage.removeItem('ptAutoBk'); }catch(e){} }
function abkCan(){ return IS_APP && window.AndroidApp && typeof AndroidApp.saveFile==='function'; }
async function abkRun(force){
  const c=abkGet(); if(!c||!c.pw||!abkCan()) return false;
  if(!force && c.last && Date.now()-c.last<ABK_DAYS*864e5) return false;
  try{
    const raw=await PortuBoraBackup.encryptState(c.pw);
    const fn='pt-PortuBora-auto-'+new Date().toISOString().slice(0,10)+'.txt';
    const bytes=new TextEncoder().encode(raw); let s=''; for(let i=0;i<bytes.length;i+=16384) s+=String.fromCharCode.apply(null,bytes.subarray(i,i+16384));
    if(!AndroidApp.saveFile(fn,btoa(s))) throw Error('save');
    c.last=Date.now(); c.file=fn; c.err=''; abkSet(c); return fn;
  }catch(e){ c.err=String(e&&e.message||e); c.tried=Date.now(); abkSet(c); return false; }
}
function abkCard(){
  const c=abkGet(), d=t=>new Date(t).toLocaleDateString('ar-EG',{day:'numeric',month:'long'});
  if(!abkCan()) return `<div class="card"><b>🔁 النسخ التلقائي الأسبوعي</b><p class="small">متاح في تطبيق الأندرويد فقط.</p></div>`;
  if(!c) return `<div class="card" id="abkCard"><b>🔁 النسخ التلقائي الأسبوعي</b><p class="small">مرة كل أسبوع يحفظ التطبيق وحده نسخة مشفّرة من تقدم كل العائلة في مجلد <b>التنزيلات (Download)</b>. اختر كلمة مرور مرة واحدة فقط واحفظها عندك — ستحتاجها لاستعادة النسخة على هاتف جديد.</p>
    <input class="wi" type="password" id="abkP" autocomplete="new-password" placeholder="كلمة مرور — 12 حرفًا على الأقل" style="direction:rtl"><input class="wi" type="password" id="abkP2" autocomplete="new-password" placeholder="كرر كلمة المرور" style="direction:rtl">
    <button class="btn wide" id="abkOn">✅ فعّل النسخ التلقائي</button><p class="small" id="abkMsg"></p></div>`;
  const next=c.last?c.last+ABK_DAYS*864e5:Date.now();
  return `<div class="card" id="abkCard"><b>🔁 النسخ التلقائي الأسبوعي: مفعّل ✅</b><p class="small">${c.last?`آخر نسخة: <b>${d(c.last)}</b> (${esc(c.file||'')}) في مجلد التنزيلات.<br>النسخة التالية: ${d(next)} تقريبًا عند فتح التطبيق.`:'لم تُحفظ أول نسخة بعد.'}${c.err?`<br><span style="color:var(--red)">⚠️ آخر محاولة لم تنجح — جرّب «انسخ الآن».</span>`:''}</p>
    <div class="row2"><button class="btn" id="abkNow">💾 انسخ الآن</button><button class="btn sec" id="abkOff">إيقاف</button></div><p class="small" id="abkMsg"></p></div>`;
}
function abkBind(){
  const M=t=>{ const m=$('#abkMsg'); if(m) m.textContent=t; }, redraw=()=>{ const k=$('#abkCard'); if(k){ k.outerHTML=abkCard(); abkBind(); } };
  const on=$('#abkOn'); if(on) on.onclick=async()=>{ const a=$('#abkP').value, b=$('#abkP2').value; if(a.length<12){ M('كلمة المرور 12 حرفًا على الأقل.'); return; } if(a!==b){ M('كلمتا المرور غير متطابقتين.'); return; }
    abkSet({pw:a,last:0}); M('⏳ جارٍ حفظ أول نسخة…'); const fn=await abkRun(true); redraw(); toastMini(fn?'✅ حُفظت أول نسخة في التنزيلات':'⚠️ فُعّل، لكن تعذّر الحفظ الآن'); };
  const now=$('#abkNow'); if(now) now.onclick=async()=>{ now.disabled=true; M('⏳ جارٍ الحفظ…'); const fn=await abkRun(true); redraw(); toastMini(fn?'✅ حُفظت النسخة: '+fn:'⚠️ تعذّر الحفظ'); };
  const off=$('#abkOff'); if(off) off.onclick=async()=>{ if(!(await confirmBox('إيقاف النسخ التلقائي؟ النسخ المحفوظة في التنزيلات تبقى كما هي.'))) return; abkSet(null); redraw(); };
}
(function(){
  if(window.PortuBoraBackup){ const orig=PortuBoraBackup.backupPage; PortuBoraBackup.backupPage=function(){ const r=orig.apply(this,arguments); try{ const w=document.querySelector('#view .why'); if(w){ w.insertAdjacentHTML('afterend',abkCard()); abkBind(); } }catch(e){} return r; }; }
  window.addEventListener('DOMContentLoaded',()=>setTimeout(async()=>{ const fn=await abkRun(false); if(fn) try{ toastMini('🛡️ حُفظت نسختك الأسبوعية في التنزيلات'); }catch(e){} },9000));
})();
