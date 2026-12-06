/* cloudsync.js — ☁️ حفظ كل التقدم على الحساب، والدخول من أي موبايل.
   يُرفع: الحالة الكاملة (الدروس والنجوم والكلمات والملاحظات والمحادثات والحوارات والعائلة والطفل والإعدادات) + مفتاح Gemini + مفتاح المدير.
   البيانات تُرسل مُعمّاة بمفتاح مشتق من حسابك. الأحدث يكسب، ولا يُكتب فوق نسخة أحدث من جهاز آخر دون سؤالك. */
const CS_KEYS=['ptState','ptDLG','ptWFX','ptGW','ptCorner','ptWrong','ptWQ','ptNick','ptGemKey','ptPrim','ptDone','ptFam','ptNcUid','ptNcT','ptMsgUrl']; /* مفتاح المدير ووضع المعاينة لا يُرفعان مع الحساب أبدًا: الإدارة مرتبطة بجهاز المدير وحسابه فقط */
const CS={busy:false,t:null};
function csGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function csSet(k,v){ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){} }
function csAcc(){ try{ const a=typeof accGet==='function'&&accGet(); return a&&a.e&&a.pk?a:null; }catch(e){ return null; } }
/* مفتاح التعمية مشتق من الإيميل (لا من كلمة السر) حتى لا يضيع التقدم عند «نسيت كلمة السر» أو تغييرها */
function csKeyOf(seed){ const h=sha256(seed); const k=[]; for(let i=0;i<64;i+=2) k.push(parseInt(h.substr(i,2),16)); return k; }
function csKey(a){ return a.legacy?csKeyOf(a.pk+'|pb-sync'):csKeyOf(String(a.e||'').trim().toLowerCase()+'|pb-sync-v2'); }
function csEnc(str,a){ const k=csKey(a), b=new TextEncoder().encode(str); for(let i=0;i<b.length;i++) b[i]^=k[i&31]^((i*131+(i>>5))&255); let s=''; for(let i=0;i<b.length;i+=8192) s+=String.fromCharCode.apply(null,b.subarray(i,i+8192)); return btoa(s); }
function csDec(b64,a){ if(/^v2:/.test(b64)) b64=b64.slice(3); else if(a&&!a.legacy&&a.pk) return csDecRaw(b64,csKeyOf(a.pk+'|pb-sync')); return csDecRaw(b64,csKey(a)); }
function csDecRaw(b64,k){ const s=atob(b64), b=new Uint8Array(s.length); for(let i=0;i<s.length;i++) b[i]=s.charCodeAt(i)^k[i&31]^((i*131+(i>>5))&255); return new TextDecoder().decode(b); }
function csPack(){ const o={v:1,ls:{}}; CS_KEYS.forEach(k=>{ const v=csGet(k); if(v!=null) o.ls[k]=v; }); return JSON.stringify(o); }
function csMod(){ return +(csGet('ptSyncMod')||0); }
function csUp(){ return +(csGet('ptSyncUp')||0); }
/* أي تغيير في البيانات المحفوظة يعلّم «تغيّر» ويجدول الرفع بعد دقيقة ونصف من الهدوء */
{ const SI=Storage.prototype.setItem, RI=Storage.prototype.removeItem, mark=k=>{ if(CS_KEYS.indexOf(k)<0||CS.pulling) return; try{ SI.call(localStorage,'ptSyncMod',String(Date.now())); }catch(e){} if(csAcc()){ clearTimeout(CS.t); CS.t=setTimeout(()=>csPush(false),90e3); } };
  Storage.prototype.setItem=function(k,v){ if(CS.lock&&this===window.localStorage&&CS_KEYS.indexOf(k)>=0) return; SI.call(this,k,v); if(this===window.localStorage) mark(k); };
  Storage.prototype.removeItem=function(k){ RI.call(this,k); if(this===window.localStorage) mark(k); }; }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden'&&csAcc()&&csMod()>csUp()) csPush(false); });
async function csPush(force){ const a=csAcc(); if(!a||CS.busy) return null; try{ if(typeof ownerBypass==='function'&&ownerBypass()) return {ok:true,same:1}; }catch(e){} /* وضع المعاينة لا يُرفع إلى السحابة */ if(!force&&csMod()<=csUp()) return {ok:true,same:1};
  CS.busy=true; try{ const r=await accPost({op:'csave',e:a.e,pk:a.pk,dev:trDev(),base:+(csGet('ptSyncBase')||0),force:!!force,data:'v2:'+csEnc(csPack(),a)});
    if(r&&r.ok){ csSet('ptSyncUp',String(Date.now())); csSet('ptSyncBase',String(r.ts)); csSet('ptSyncAt',String(r.ts)); }
    else if(r&&r.err==='newer') csOffer(r,true);
    return r; }catch(e){ return null; } finally{ CS.busy=false; } }
async function csPull(){ const a=csAcc(); if(!a) return false; const r=await accPost({op:'cget',e:a.e,pk:a.pk}); if(!r||!r.ok||!r.data) return false;
  let o; try{ o=JSON.parse(csDec(r.data,a)); }catch(e){ try{ o=JSON.parse(csDecRaw(String(r.data).replace(/^v2:/,''),csKeyOf(String(a.pe||'').toLowerCase()+'|pb-sync-v2'))); }catch(e2){ toastMini('تعذّر فتح البيانات المحفوظة'); return false; } }
  try{ localStorage.setItem('ptBeforeCS',csPack()); }catch(e){}
  CS.pulling=1; const keep={ptAcc:csGet('ptAcc'),ptDev:csGet('ptDev')};
  CS_KEYS.forEach(k=>{ if(k in o.ls) csSet(k,o.ls[k]); });
  Object.keys(keep).forEach(k=>keep[k]!=null&&csSet(k,keep[k]));
  csSet('ptSyncBase',String(r.ts)); csSet('ptSyncUp',String(Date.now())); csSet('ptSyncMod',String(r.ts)); csSet('ptSyncAt',String(r.ts)); CS.pulling=0; CS.lock=1; /* حتى إعادة التشغيل: لا يكتب ما في الذاكرة فوق ما استُرجع */
  return true; }
function csAgo(ts){ if(!ts) return '—'; const m=Math.round((Date.now()-ts)/6e4); return m<1?'الآن':m<60?'منذ '+m+' دقيقة':m<1440?'منذ '+Math.round(m/60)+' ساعة':'منذ '+Math.round(m/1440)+' يوم'; }
/* عرض الاسترجاع: نسخة أحدث على الحساب من جهاز آخر */
function csOffer(r,fromPush){ if(document.getElementById('csOff')) return; const m=document.createElement('div'); m.className='modal'; m.id='csOff'; m.style.zIndex=100002;
  m.innerHTML=`<div class="mbox" style="text-align:center"><div style="font-size:2.4rem">☁️</div><b>وجدنا تقدّمك محفوظًا على حسابك</b><p class="small">آخر حفظ ${csAgo(r.ts)} من جهاز آخر. هل تسترجعه على هذا الموبايل؟</p><button class="btn wide" id="csY">⬇️ استرجع تقدّمي</button><button class="btn sec wide" id="csN" style="margin-top:6px">لا، احتفظ بما على هذا الموبايل</button><div class="small" style="margin-top:6px">«لا» تجعل هذا الموبايل هو النسخة المحفوظة على الحساب.</div></div>`;
  document.body.appendChild(m);
  m.querySelector('#csY').onclick=async()=>{ const b=m.querySelector('#csY'); b.disabled=true; b.textContent='⏳ نسترجع…'; const ok=await csPull(); if(ok){ toastMini('✅ رجع تقدّمك'); setTimeout(()=>location.reload(),600); } else { b.disabled=false; b.textContent='⬇️ استرجع تقدّمي'; toastMini('تعذّر الاسترجاع — تأكد من الإنترنت'); } };
  m.querySelector('#csN').onclick=async()=>{ m.remove(); csSet('ptSyncMod',String(Date.now())); const r2=await csPush(true); toastMini(r2&&r2.ok?'☁️ صار هذا الموبايل هو النسخة المحفوظة':'تعذّر الحفظ الآن'); }; }
/* عند فتح التطبيق: هل على الحساب نسخة أحدث من جهاز آخر؟ */
async function csCheck(){ const a=csAcc(); if(!a) return; try{ const r=await accPost({op:'cget',e:a.e,pk:a.pk,meta:1}); if(!r||!r.ok) return;
  if(!r.ts){ if(csMod()) csPush(true); return; }
  const base=+(csGet('ptSyncBase')||0);
  if(r.ts>base&&r.dev!==trDev()) csOffer(r,false);
  else if(csMod()>csUp()) csPush(false); }catch(e){} }
window.addEventListener('DOMContentLoaded',()=>setTimeout(csCheck,5000));
/* بعد تسجيل الدخول مباشرة */
{ const _as=typeof accSet==='function'?accSet:null; if(_as){ accSet=function(a){ const had=csAcc(); _as(a); if(!had&&a&&a.e&&a.pk) setTimeout(csCheck,800); }; } }
/* بطاقة في «حسابي» */
function csCard(){ const a=csAcc(); if(!a) return `<button class="rowcard" id="csLogin"><span class="rc-i">☁️</span><span class="rc-t"><b>احفظ تقدّمك أونلاين</b><small>ادخل بحسابك لتكمل من أي موبايل</small></span><span class="arr">‹</span></button>`;
  return `<div class="card" style="text-align:right"><b>☁️ تقدّمك محفوظ على حسابك</b><div class="small">${esc(a.e)} · آخر حفظ: ${csAgo(+(csGet('ptSyncAt')||0))}</div><div class="row2" style="margin-top:8px"><button class="btn sec" id="csNow">☁️ احفظ الآن</button><button class="btn sec" id="csGet">⬇️ استرجع من الحساب</button></div></div>`; }
function csBind(){ const L=document.getElementById('csLogin'); if(L) L.onclick=()=>{ try{ accForm('login'); const f=document.getElementById('acForm'), mb=f&&f.querySelector('.mbox'); if(mb&&!mb.querySelector('#acCx')){ const x=document.createElement('button'); x.className='btn sec wide'; x.id='acCx'; x.style.marginTop='8px'; x.textContent='إلغاء'; x.onclick=()=>f.remove(); mb.appendChild(x); } }catch(e){} };
  const n=document.getElementById('csNow'); if(n) n.onclick=async()=>{ n.disabled=true; n.textContent='⏳'; csSet('ptSyncMod',String(Date.now())); const r=await csPush(false); n.disabled=false; n.textContent='☁️ احفظ الآن'; if(r&&r.ok){ toastMini('☁️ حُفظ تقدّمك على الحساب'); refreshView&&refreshView(); } else if(!(r&&r.err==='newer')) toastMini('تعذّر الحفظ — تأكد من الإنترنت'); };
  const g=document.getElementById('csGet'); if(g) g.onclick=async()=>{ if(!(await confirmBox('استرجاع تقدّمك المحفوظ على الحساب؟ ما على هذا الموبايل يُستبدل.'))) return; g.disabled=true; g.textContent='⏳'; const ok=await csPull(); if(ok){ toastMini('✅ رجع تقدّمك'); setTimeout(()=>location.reload(),600); } else { g.disabled=false; g.textContent='⬇️ استرجع من الحساب'; toastMini('لا توجد نسخة محفوظة بعد، أو لا يوجد إنترنت'); } }; }
