/* ⏳ النسخة التجريبية: 14 يومًا من أول فتح، ثم قفل حتى إدخال كود مرتبط بالجهاز. لإلغائها: TRIAL_ON=false */
const TRIAL_ON=true, TRIAL_DAYS=14;
function trH(s){ let h1=0xdeadbeef,h2=0x41c6ce57; for(let i=0;i<s.length;i++){ const c=s.charCodeAt(i); h1=Math.imul(h1^c,2654435761); h2=Math.imul(h2^c,1597334677); } h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909); return (4294967296*(2097151&h2)+(h1>>>0)).toString(36).toUpperCase().slice(0,6); }
function trGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function trSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function trDev(){ let d=trGet('ptDev'); if(!d){ const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; d=''; for(let i=0;i<8;i++) d+=c[Math.floor(Math.random()*c.length)]; trSet('ptDev',d); } return d; }
function trDay(){ return Math.floor(Date.now()/864e5); }
/* الكود: يومالانتهاء(base36)-بصمة ، 99999 = مفتوح */
/* أكواد التفعيل تصدر من السيرفر فقط */
function trCheckCode(){ return 0; }
function trState(){
  const now=Date.now(), dev=trDev(); let t0=+trGet('ptT0')||0, mx=+trGet('ptTmax')||0;
  if(!t0){ t0=now; trSet('ptT0',String(now)); }
  const back=mx && now<mx-36e5; if(now>mx) trSet('ptTmax',String(now));
  const exp=trCheckCode(trGet('ptLic'),dev), today=Math.floor(Math.max(now,mx)/864e5);
  if(exp && exp>=today) return {ok:true,lic:true,left:exp===99999?null:exp-today,dev};
  const left=TRIAL_DAYS-Math.floor((Math.max(now,mx)-t0)/864e5);
  return {ok:!back&&left>0,left,dev,back,expired:!!exp};
}
function trOwner(){ try{ return typeof trOwnerSafe==='function'?trOwnerSafe():false; }catch(e){ return false; } }
function trLock(st){
  if(document.getElementById('trLock')) return; const o=document.createElement('div'); o.id='trLock';
  o.innerHTML=`<div class="mbox center"><img src="logo.png" alt="" style="width:84px;border-radius:20px"><h2>${st.back?'تاريخ الجهاز غير صحيح':st.expired?'انتهت مدة التفعيل':'انتهت الفترة التجريبية'}</h2>
  <p class="small">${st.back?'اضبط تاريخ ووقت الموبايل على التلقائي ثم افتح التطبيق مرة أخرى.':'تقدمك محفوظ كما هو. اطلب التفعيل من PortuBora عبر «الدعم والمساعدة».'}</p>
  <div class="card" style="margin:8px 0">رقم جهازك: <b dir="ltr" style="font-size:1.2rem;letter-spacing:2px">${st.dev}</b></div>
  
  <input class="inp" id="trIn" dir="ltr" placeholder="الكود" style="width:100%;margin-top:10px;text-align:center;font-size:1.2rem"><button class="btn sec wide" id="trOk" style="margin-top:6px">🔓 تفعيل</button><div class="small" id="trM" style="margin-top:6px;color:var(--red)"></div></div>`;
  document.body.appendChild(o);
  /* التواصل عبر الدعم داخل التطبيق (contact.js) */
  o.querySelector('#trOk').onclick=()=>{ const v=o.querySelector('#trIn').value.trim().toUpperCase(); const exp=trCheckCode(v,st.dev); if(!exp||exp<trDay()){ o.querySelector('#trM').textContent='الكود غير صحيح لهذا الجهاز أو منتهي.'; return; } trSet('ptLic',v); o.remove(); toastMini('✅ تم التفعيل، شكرًا لك'); };
}
function trRun(){ if(typeof accRun==='function') return accRun(); return trRunLegacy(); }
function trRunLegacy(){ if(!TRIAL_ON||trOwner()) return; if(typeof accForm==='function'&&!document.getElementById('acForm')) accForm('reg'); }
/* لوحة الإدارة: توليد كود */
function trAdminCard(){ return ''; }
function trAdminBind(){}
if(TRIAL_ON){ window.addEventListener('DOMContentLoaded',()=>setTimeout(trRun,400)); window.addEventListener('hashchange',trRun); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) trRun(); }); }
