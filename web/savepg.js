/* 🛡️ صفحة «حفظ التقدّم» الموحّدة: على حسابك (☁️) + على موبايلك (📱) — كلاهما تلقائي وبلا كلمة سر.
   ملف الموبايل: "PBX1:" + بيانات مموّهة بمفتاح ثابت للتطبيق (يُفتح على أي موبايل). لا يحوي مفتاح الإدارة ولا مفاتيح الذكاء الاصطناعي. */
const PX_DAYS=3, PX_SKIP=['ptAdminKey','ptGemKey','ptAcc','ptDev'];
function pxGet(){ try{ return JSON.parse(localStorage.getItem('ptPhoneBk')||'null')||{on:true,last:0}; }catch(e){ return {on:true,last:0}; } }
function pxSet(v){ try{ localStorage.setItem('ptPhoneBk',JSON.stringify(v)); }catch(e){} }
function pxCan(){ return typeof IS_APP!=='undefined'&&IS_APP&&window.AndroidApp&&typeof AndroidApp.saveFile==='function'; }
function pxKey(){ return csKeyOf('portubora|pbx1|phone'); }
function pxPack(){ const o={v:1,t:Date.now(),ls:{}}; CS_KEYS.forEach(k=>{ if(PX_SKIP.indexOf(k)>=0) return; const v=csGet(k); if(v!=null) o.ls[k]=v; }); return JSON.stringify(o); }
function pxEnc(str){ const k=pxKey(), b=new TextEncoder().encode(str); for(let i=0;i<b.length;i++) b[i]^=k[i&31]^((i*131+(i>>5))&255); let s=''; for(let i=0;i<b.length;i+=16384) s+=String.fromCharCode.apply(null,b.subarray(i,i+16384)); return 'PBX1:'+btoa(s); }
function pxDec(txt){ return JSON.parse(csDecRaw(String(txt).trim().slice(5),pxKey())); }
function pxDate(t){ return new Date(t).toLocaleDateString('ar-EG',{day:'numeric',month:'long'}); }
async function pxRun(force){
  const c=pxGet(); if(!force&&(!c.on||!pxCan())) return false;
  if(!force&&c.last&&(Date.now()-c.last<PX_DAYS*864e5||csMod()<=c.last)) return false;
  const txt=pxEnc(pxPack()), fn='pt-PortuBora-'+new Date().toISOString().slice(0,10)+'.txt';
  try{
    if(pxCan()){ const b=new TextEncoder().encode(txt); let s=''; for(let i=0;i<b.length;i+=16384) s+=String.fromCharCode.apply(null,b.subarray(i,i+16384)); if(!AndroidApp.saveFile(fn,btoa(s))) throw Error('save'); }
    else { const a=document.createElement('a'), u=URL.createObjectURL(new Blob([txt],{type:'text/plain'})); a.href=u; a.download=fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),1e4); }
    c.last=Date.now(); c.file=fn; c.err=''; pxSet(c); return fn;
  }catch(e){ c.err='تعذّر الحفظ'; pxSet(c); return false; }
}
function pxRestore(o){
  if(!o||!o.ls||!o.ls.ptState) throw Error('الملف لا يحوي تقدّمًا');
  try{ localStorage.setItem('ptBeforeCS',csPack()); }catch(e){}
  CS_KEYS.forEach(k=>{ if(PX_SKIP.indexOf(k)<0&&(k in o.ls)) csSet(k,o.ls[k]); });
  CS.lock=1;
}
function pxUndo(){ const raw=csGet('ptBeforeCS'); if(!raw) return false; const o=JSON.parse(raw); try{ localStorage.setItem('ptBeforeCS',csPack()); }catch(e){} CS_KEYS.forEach(k=>{ if(k in o.ls) csSet(k,o.ls[k]); }); CS.lock=1; return true; }
/* حالة مختصرة لصف «حسابي» */
function saveStatus(){ const a=csAcc(), c=pxGet();
  const cl=a?('☁️ '+(csGet('ptSyncAt')?csAgo(+csGet('ptSyncAt')):'لم يُحفظ بعد')):'☁️ غير مفعّل';
  const ph=pxCan()?('📱 '+(c.on?(c.last?pxDate(c.last):'تلقائي'):'متوقف')):'';
  return [cl,ph].filter(Boolean).join(' · '); }
function savePage(){
  const box=subPage('🛡️ حفظ التقدّم','me'), a=csAcc(), c=pxGet();
  const undo=csGet('ptBeforeCS')||csGet('ptBeforeRestore');
  box.innerHTML=`<div class="why">🛡️ تقدّمك يُحفظ <b>تلقائيًا</b> في مكانين، ولا تحتاج أي كلمة سر للنسخ.</div>
  <div class="card" style="text-align:right"><b>☁️ على حسابك</b>${a?`
    <div class="small"><div class="pb-email-standalone" dir="ltr" lang="en"><b class="pb-email">${esc(String(a.e).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,''))}</b></div>آخر حفظ: <b>${csAgo(+(csGet('ptSyncAt')||0))}</b><br>✅ يُحفظ وحده بعد كل تغيير، وتكمل من أي موبايل بالدخول بنفس الإيميل.<br>🔑 الحفظ مرتبط بإيميلك؛ لو نسيت كلمة سر الحساب وغيّرتها يبقى تقدّمك كما هو.</div>
    <div class="row2" style="margin-top:8px"><button class="btn" id="svCNow">☁️ احفظ الآن</button><button class="btn sec" id="svCGet">⬇️ استرجع</button></div>`:`
    <div class="small">ادخل بحسابك ليُحفظ تقدّمك وحده وتكمل من أي موبايل.</div><button class="btn wide" id="csLogin" style="margin-top:8px">🔑 ادخل بحسابك</button>`}</div>
  <div class="card" style="text-align:right"><b>📱 على موبايلك</b>
    <div class="small">${pxCan()?(c.on?`✅ تلقائي: ملف جديد في مجلد <b>التنزيلات (Download)</b> كل ${PX_DAYS} أيام إذا تغيّر تقدّمك.`:'⏸️ الحفظ التلقائي متوقف.')+(c.last?`<br>آخر ملف: <b>${pxDate(c.last)}</b> ${esc(c.file||'')}`:''):'على المتصفح: «احفظ الآن» ينزّل ملفًا على جهازك.'}${c.err?`<br>⚠️ ${esc(c.err)}`:''}<br>الملف يُفتح على أي موبايل بلا كلمة سر؛ احتفظ بأحدث ملف فقط إن أردت.</div>
    <div class="row2" style="margin-top:8px"><button class="btn" id="svPNow">💾 احفظ الآن</button><button class="btn sec" id="svPGet">📂 استرجع من ملف</button></div>
    ${pxCan()?`<button class="btn sec wide" id="svPTog" style="margin-top:6px">${c.on?'⏸️ أوقف الحفظ التلقائي':'▶️ شغّل الحفظ التلقائي'}</button>`:''}
    <input type="file" id="svFile" accept=".txt,.json,text/plain,application/json" style="display:none">
    <div id="svOld" style="display:none;margin-top:8px"><div class="small">🔒 هذا ملف قديم محمي بكلمة مرور. اكتب كلمة مرور الملف نفسه:</div><input class="wi" type="password" id="svOldPw" autocomplete="off" style="direction:rtl"><button class="btn wide" id="svOldGo">افتح الملف</button></div>
    <p class="small" id="svMsg" role="status"></p></div>
  ${undo?`<div class="card" style="text-align:right"><b>↩️ تراجع عن آخر استرجاع</b><div class="small">يرجع الموبايل كما كان قبل آخر استرجاع.</div><button class="btn sec wide" id="svUndo" style="margin-top:6px">↩️ تراجع</button></div>`:''}`;
  const M=t=>{ const m=document.getElementById('svMsg'); if(m) m.textContent=t; }, $$=id=>document.getElementById(id);
  try{ csBind(); }catch(e){}
  if($$('svCNow')) $$('svCNow').onclick=async()=>{ const b=$$('svCNow'); b.disabled=true; b.textContent='⏳'; csSet('ptSyncMod',String(Date.now())); const r=await csPush(false); b.disabled=false; b.textContent='☁️ احفظ الآن'; if(r&&r.ok){ toastMini('☁️ حُفظ تقدّمك على الحساب'); savePage(); } else if(!(r&&r.err==='newer')) toastMini('تعذّر الحفظ — تأكد من الإنترنت'); };
  if($$('svCGet')) $$('svCGet').onclick=async()=>{ if(!(await confirmBox('استرجاع تقدّمك المحفوظ على الحساب؟ ما على هذا الموبايل يُستبدل (ويمكنك التراجع).'))) return; const b=$$('svCGet'); b.disabled=true; b.textContent='⏳'; const ok=await csPull(); if(ok){ toastMini('✅ رجع تقدّمك'); setTimeout(()=>location.reload(),600); } else { b.disabled=false; b.textContent='⬇️ استرجع'; toastMini('لا توجد نسخة محفوظة بعد، أو لا يوجد إنترنت'); } };
  $$('svPNow').onclick=async()=>{ M('⏳ نحفظ…'); const fn=await pxRun(true); if(fn){ toastMini('💾 حُفظ: '+fn); savePage(); } else M('⚠️ تعذّر الحفظ على الموبايل'); };
  if($$('svPTog')) $$('svPTog').onclick=()=>{ const v=pxGet(); v.on=!v.on; pxSet(v); savePage(); };
  let legacyRaw='';
  $$('svPGet').onclick=()=>$$('svFile').click();
  $$('svFile').onchange=async ev=>{ const f=ev.target.files&&ev.target.files[0]; ev.target.value=''; if(!f) return; if(f.size>4e6){ M('الملف أكبر من المسموح'); return; }
    const t=(await f.text()).trim();
    if(/^PBX1:/.test(t)){ let o; try{ o=pxDec(t); }catch(e){ M('⚠️ الملف تالف أو ليس ملف PortuBora'); return; }
      if(!(await confirmBox(`استرجاع التقدّم من ملف ${pxDate(o.t||Date.now())}؟ ما على هذا الموبايل يُستبدل (ويمكنك التراجع).`))) return;
      try{ pxRestore(o); toastMini('✅ رجع تقدّمك'); setTimeout(()=>location.reload(),600); }catch(e){ M('⚠️ '+e.message); } return; }
    if(/^\{/.test(t)&&/portubora-encrypted-backup/.test(t)){ legacyRaw=t; $$('svOld').style.display=''; M(''); $$('svOldPw').focus(); return; }
    M('⚠️ هذا ليس ملف حفظ PortuBora'); };
  $$('svOldGo').onclick=async()=>{ const pw=$$('svOldPw').value; if(!pw||!legacyRaw) return; M('⏳ نفتح الملف…');
    try{ const imp=await PortuBoraBackup.decryptState(legacyRaw,pw); if(!(await confirmBox('استرجاع التقدّم من هذا الملف؟ ما على هذا الموبايل يُستبدل (ويمكنك التراجع).'))){ M(''); return; }
      PortuBoraBackup.applyRestore(imp,'replace'); toastMini('✅ رجع تقدّمك'); setTimeout(()=>location.reload(),600); }catch(e){ M('⚠️ '+(e.message||'تعذّر فتح الملف')); } };
  if($$('svUndo')) $$('svUndo').onclick=async()=>{ if(!(await confirmBox('الرجوع لحالة الموبايل قبل آخر استرجاع؟'))) return;
    try{ if(csGet('ptBeforeCS')) pxUndo(); else PortuBoraBackup.undoRestore(); toastMini('↩️ تم التراجع'); setTimeout(()=>location.reload(),600); }catch(e){ M('⚠️ '+(e.message||'تعذّر التراجع')); } };
}
/* استبدال الصفحة القديمة والنسخ الأسبوعي بكلمة مرور */
if(window.PortuBoraBackup) PortuBoraBackup.backupPage=savePage;
abkRun=async function(){ return false; };
window.addEventListener('DOMContentLoaded',()=>setTimeout(async()=>{ const fn=await pxRun(false); if(fn) try{ toastMini('📱 حُفظ تقدّمك على الموبايل'); }catch(e){} },12000));
