/* ⏳ النسخة التجريبية: 14 يومًا من أول فتح، ثم قفل حتى إدخال كود مرتبط بالجهاز. لإلغائها: TRIAL_ON=false */
const TRIAL_ON=true, TRIAL_DAYS=14, TRIAL_SECRET='PB-7q2X-islam-2026';
function trH(s){ let h1=0xdeadbeef,h2=0x41c6ce57; for(let i=0;i<s.length;i++){ const c=s.charCodeAt(i); h1=Math.imul(h1^c,2654435761); h2=Math.imul(h2^c,1597334677); } h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909); return (4294967296*(2097151&h2)+(h1>>>0)).toString(36).toUpperCase().slice(0,6); }
function trGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function trSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function trDev(){ let d=trGet('ptDev'); if(!d){ const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; d=''; for(let i=0;i<8;i++) d+=c[Math.floor(Math.random()*c.length)]; trSet('ptDev',d); } return d; }
function trDay(){ return Math.floor(Date.now()/864e5); }
/* الكود: يومالانتهاء(base36)-بصمة ، 99999 = مفتوح */
function trMake(dev,days){ const exp=days>=9999?99999:trDay()+days; return exp.toString(36).toUpperCase()+'-'+trH(dev.toUpperCase()+'|'+exp+'|'+TRIAL_SECRET); }
function trCheckCode(code,dev){ const m=/^([0-9A-Z]+)-([0-9A-Z]{6})$/.exec(String(code||'').trim().toUpperCase()); if(!m) return 0; const exp=parseInt(m[1],36); return trH(dev+'|'+exp+'|'+TRIAL_SECRET)===m[2]?exp:0; }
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
  <p class="small">${st.back?'اضبط تاريخ ووقت الموبايل على التلقائي ثم افتح التطبيق مرة أخرى.':'تقدمك محفوظ كما هو. اطلب كود التفعيل من صاحب التطبيق وأدخله هنا.'}</p>
  <div class="card" style="margin:8px 0">رقم جهازك: <b dir="ltr" style="font-size:1.2rem;letter-spacing:2px">${st.dev}</b></div>
  <button class="btn wide" id="trWa">💬 اطلب كود التفعيل على واتساب</button>
  <input class="inp" id="trIn" dir="ltr" placeholder="الكود" style="width:100%;margin-top:10px;text-align:center;font-size:1.2rem"><button class="btn sec wide" id="trOk" style="margin-top:6px">🔓 تفعيل</button><div class="small" id="trM" style="margin-top:6px;color:var(--red)"></div></div>`;
  document.body.appendChild(o);
  /* التواصل عبر الدعم داخل التطبيق (contact.js) */
  o.querySelector('#trOk').onclick=()=>{ const v=o.querySelector('#trIn').value.trim().toUpperCase(); const exp=trCheckCode(v,st.dev); if(!exp||exp<trDay()){ o.querySelector('#trM').textContent='الكود غير صحيح لهذا الجهاز أو منتهي.'; return; } trSet('ptLic',v); o.remove(); toastMini('✅ تم التفعيل، شكرًا لك'); };
}
function trRun(){ if(typeof accRun==='function') return accRun(); return trRunLegacy(); }
function trRunLegacy(){ if(!TRIAL_ON||trOwner()) return; const st=trState(); if(!st.ok) return trLock(st);
  if(st.left!=null&&st.left<=3&&trGet('ptTwarn')!==String(trDay())){ trSet('ptTwarn',String(trDay())); setTimeout(()=>toastMini(`⏳ باقي ${st.left} ${st.left===1?'يوم':'أيام'} على نهاية ${st.lic?'التفعيل':'الفترة التجريبية'}`),1200); } }
/* لوحة الإدارة: توليد كود */
function trAdminCard(){ return `<div class="card"><b>🔑 كود تفعيل لمستخدم</b><input class="inp" id="taDev" dir="ltr" placeholder="رقم الجهاز (8 حروف)" style="width:100%;margin-top:6px;text-transform:uppercase"><div class="segs" style="margin:6px 0">${[[30,'شهر'],[90,'3 شهور'],[365,'سنة'],[99999,'مفتوح']].map(([d,t],i)=>`<button class="pchip ${i?'':'on'}" data-tad="${d}">${t}</button>`).join('')}</div><button class="btn wide" id="taGo">✨ أنشئ الكود</button><div id="taOut" class="center" style="margin-top:8px"></div></div>`; }
function trAdminBind(){ const g=$('#taGo'); if(!g) return; let days=30; document.querySelectorAll('[data-tad]').forEach(b=>b.onclick=()=>{ days=+b.dataset.tad; document.querySelectorAll('[data-tad]').forEach(x=>x.classList.toggle('on',x===b)); });
  g.onclick=()=>{ const dev=$('#taDev').value.trim().toUpperCase(); if(!/^[A-Z0-9]{8}$/.test(dev)){ $('#taOut').textContent='اكتب رقم الجهاز صحيحًا (8 حروف)'; return; } const code=trMake(dev,days);
    $('#taOut').innerHTML=`<div style="font-size:1.5rem;font-weight:800;letter-spacing:2px" dir="ltr">${code}</div><button class="btn sec" id="taWa" style="margin-top:6px">📤 أرسله على واتساب</button>`; $('#taWa').onclick=()=>openExt('https://wa.me/?text='+encodeURIComponent(`كود تفعيل PortuBora 🇧🇷 لجهازك (${dev}):\n${code}`)); }; }
if(TRIAL_ON){ window.addEventListener('DOMContentLoaded',()=>setTimeout(trRun,400)); window.addEventListener('hashchange',trRun); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) trRun(); }); }
