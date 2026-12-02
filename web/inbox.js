/* 📬 الردود على رسائل المتعلمين + 🔔 إشعارات الإدارة (6.95) */
const PB_RS={rev:['🔎 قيد المراجعة','#1D4ED8','#E8EFFE'],fix:['✅ تم الإصلاح','#0B6B3A','#E7F6EC'],no:['⛔ لن يُنفَّذ','#9A3412','#FDEDE4']};
function pbRsBadge(g){ const r=PB_RS[g.rs]; if(!r) return ''; return `<span style="display:inline-block;font-size:11px;font-weight:800;color:${r[1]};background:${r[2]};border-radius:99px;padding:2px 9px;margin-inline-start:6px">${r[0]}${g.rs==='fix'&&g.fv?' · '+esc(g.fv):''}</span>`; }
function pbThread(g){ const R=g.rp||[]; if(!R.length) return '';
  return `<div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">${R.map(r=>`<div style="max-width:88%;align-self:${r.by==='a'?'flex-start':'flex-end'};background:${r.by==='a'?'#E7F6EC':'#F4F7F5'};border-radius:12px;padding:7px 10px;white-space:pre-wrap"><div style="font-size:11px;font-weight:800;color:${r.by==='a'?'#0B6B3A':'#5E6B62'}">${r.by==='a'?'🦜 PortuBora':'👤 المتعلم'} · ${new Date(r.ts).toLocaleString('ar-EG')}</div>${esc(r.t)}</div>`).join('')}</div>`; }
function pbMsgQ(u){ const q=[]; try{ if(typeof trOwnerSafe==='function'&&trOwnerSafe()){ const ak=adminGet('ptAdminKey',''); if(ak) q.push('a='+encodeURIComponent(ak)); } }catch(e){} try{ if(typeof lgId==='function') q.push('u='+encodeURIComponent(lgId())); }catch(e){} try{ q.push('v='+encodeURIComponent(APP_VER)); }catch(e){} return q.length?u+(u.includes('?')?'&':'?')+q.join('&'):u; }
function pbPost(b){ const u=msgUrl(); if(!u) return Promise.reject('url'); return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(r=>r.json()); }
function pbNotifOk(){ try{ return !(IS_APP&&window.AndroidApp&&AndroidApp.notifOk)||AndroidApp.notifOk(); }catch(e){ return true; } }
function pbNotifCard(){ if(!IS_APP) return ''; const ok=pbNotifOk(); if(ok&&!(typeof trOwnerSafe==='function'&&trOwnerSafe())) return '';
  return `<div class="card" style="${ok?'':'border:2px solid #F6C21C'}"><b>${ok?'🔔 الإشعارات مفعّلة على هذا الجهاز':'🔕 الإشعارات متوقفة على هذا الجهاز'}</b><div class="small">${ok?'يفحص التطبيق الجديد كل ربع ساعة تقريبًا، حتى وهو مغلق.':'لن تصلك الإشعارات حتى تسمح بها للتطبيق.'}</div><div class="row2" style="margin-top:8px">${ok?'':'<button class="btn" id="ntOn">🔔 تفعيل الإشعارات</button>'}${(()=>{ try{ return trOwnerSafe(); }catch(e){ return false; } })()?'<button class="btn sec" id="ntTest">🧪 إشعار تجريبي</button>':''}</div></div>`; }
function pbNotifBind(box,redraw){ const a=box.querySelector('#ntOn'); if(a) a.onclick=()=>{ try{ AndroidApp.notifAsk(); }catch(e){} setTimeout(redraw,4000); };
  const t=box.querySelector('#ntTest'); if(t) t.onclick=()=>{ if(!pbNotifOk()){ toastMini('فعّل الإشعارات أولًا'); return; } try{ AndroidApp.notifTest('✅ الإشعارات تعمل على جهازك'); toastMini('أُرسل إشعار تجريبي'); }catch(e){ toastMini('حدّث التطبيق لاستخدام هذه الميزة'); } }; }

/* صفحة عادية بحجم التطبيق (شريط علوي + شريط سفلي) بدل الصفحة الفرعية */
function pbPage(title,back){ shell(['home','path','review','tutor','me'].includes(back)?back:'home',title,`<div style="display:flex;align-items:center;gap:8px;margin:2px 0 8px"><button class="btn sec sm" id="pbBk">→ رجوع</button></div><div id="pbPg"></div>`); const bk=document.getElementById('pbBk'); if(bk) bk.onclick=()=>go(back||'home'); return document.getElementById('pbPg'); }
/* —— المتعلم: رسائلي —— */
function pbMyCache(){ try{ return JSON.parse(localStorage.getItem('ptMyMsgs')||'null'); }catch(e){ return null; } }
function pbMyFetch(force){ const c=pbMyCache(); if(!force&&c&&Date.now()-c.t<10*60*1000) return Promise.resolve(c.l); if(!msgUrl()||typeof lgId!=='function') return Promise.resolve(c?c.l:[]);
  return pbPost({op:'mymsgs',uid:lgId()}).then(r=>{ const l=(r&&r.ok&&r.list)||[]; try{ localStorage.setItem('ptMyMsgs',JSON.stringify({t:Date.now(),l})); }catch(e){} return l; }).catch(()=>c?c.l:[]); }
function myMsgsPage(){ pbMyMsgsRender(pbPage('📬 رسائلي','home')); }
function pbMyMsgsModal(){ const m=document.createElement('div'); m.className='modal'; m.style.zIndex=100004; m.innerHTML='<div class="mbox" style="max-height:90vh;overflow:auto;text-align:start"><div style="display:flex;justify-content:space-between;align-items:center"><b>📬 رسائلي</b><button class="x" id="mmX">✕</button></div><div id="mmBox" style="margin-top:8px"></div></div>'; document.body.appendChild(m); m.querySelector('#mmX').onclick=()=>m.remove(); pbMyMsgsRender(m.querySelector('#mmBox')); }
function pbMyMsgsRender(box){ const draw=async(force)=>{ box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
    const L=(await pbMyFetch(force)).slice().sort((a,b)=>((b.rp||[]).slice(-1)[0]||b).ts-((a.rp||[]).slice(-1)[0]||a).ts); const ob=(typeof pbOutbox==='function')?pbOutbox():[];
    const nm={bug:'🐞 مشكلة',edit:'✏️ تعديل في درس',sug:'💡 اقتراح',op:'👍 رأي',acc:'🔑 الحساب والتفعيل',sup:'🎧 رسالة'};
    box.innerHTML=pbNotifCard()+(ob.length?`<div class="card note small">📥 ${ob.length} رسالة بانتظار الإنترنت، وستُرسل تلقائيًا.</div>`:'')+
      (L.length>1?`<div style="text-align:end;margin:0 0 6px"><button class="btn sec sm" id="mmClr">🗑️ مسح الكل</button></div>`:'')+
      (L.length?L.map(g=>`<div class="card" style="${g.un?'border:2px solid #0B6B3A':''}"><div style="display:flex;justify-content:space-between;align-items:start;gap:6px"><div><b>${g.un?'🆕 ':''}${nm[g.kind]||nm.sup}</b>${pbRsBadge(g)}</div><button class="btn sec sm" data-mdel="${esc(g.id)}" aria-label="حذف" style="padding:4px 10px">🗑️</button></div><div class="small" style="color:#8A958F">${new Date(g.ts).toLocaleString('ar-EG')}</div>
        <ol class="small" style="margin:6px 0;padding-inline-start:18px">${(g.items||[]).map(b=>`<li style="margin:4px 0">${pbItemHtml(b)}</li>`).join('')}</ol>${pbThread(g)}
        ${(g.rp||[]).some(r=>r.by==='a')?`<button class="btn sec wide" data-mr="${esc(g.id)}" style="margin-top:8px">↩️ رد</button><div data-mbox="${esc(g.id)}" hidden><textarea class="wi" data-mt="${esc(g.id)}" rows="3" placeholder="اكتب ردّك لـ PortuBora…" style="display:block;width:100%;box-sizing:border-box;margin-top:8px"></textarea><button class="btn wide" data-ms="${esc(g.id)}" style="margin-top:6px">📤 إرسال</button></div>`:''}</div>`).join('')
      :'<div class="card center small">لم ترسل أي رسالة بعد. يمكنك مراسلة PortuBora من «🎧 الدعم والمساعدة».</div>')+
      `<div class="row2"><button class="btn sec" id="mmNew">🎧 رسالة جديدة</button><button class="btn sec" id="mmRe">🔄 تحديث</button></div>`;
    pbNotifBind(box,()=>draw(false)); box.querySelector('#mmRe').onclick=()=>draw(true); box.querySelector('#mmNew').onclick=()=>{ try{ contactBox(); }catch(e){} };
    box.querySelectorAll('[data-mr]').forEach(b=>b.onclick=()=>{ const w=box.querySelector(`[data-mbox="${b.dataset.mr}"]`); w.hidden=false; b.style.display='none'; const t=w.querySelector('textarea'); if(t) t.focus(); });
    const hide=async id=>{ try{ const r=await pbPost(Object.assign({op:'myhide',uid:lgId()},id?{id}:{})); if(!r||!r.ok) throw 0; try{ localStorage.removeItem('ptMyMsgs'); }catch(e){} toastMini('🗑️ تم الحذف'); draw(true); }catch(e){ toastMini('تعذّر الحذف، تحقق من الإنترنت'); } };
    box.querySelectorAll('[data-mdel]').forEach(b=>b.onclick=async()=>{ if(await confirmBox('حذف هذه الرسالة من عندك؟')) hide(b.dataset.mdel); });
    { const c=box.querySelector('#mmClr'); if(c) c.onclick=async()=>{ if(await confirmBox('حذف كل رسائلك وإشعاراتها من عندك؟')) hide(''); }; }
    box.querySelectorAll('[data-ms]').forEach(b=>b.onclick=async()=>{ const ta=box.querySelector(`[data-mt="${b.dataset.ms}"]`), t=(ta.value||'').trim(); if(!t) return; b.disabled=true;
      try{ const r=await pbPost({op:'mymore',uid:lgId(),id:b.dataset.ms,t}); if(!r||!r.ok) throw 0; toastMini((typeof NC_SEX==='function'&&NC_SEX()==='f')?'✅ وصل ردّكِ، وسيعود إليكِ PortuBora قريبًا':'✅ وصل ردّك، وسيعود إليك PortuBora قريبًا'); draw(true); }catch(e){ b.disabled=false; toastMini('تعذّر الإرسال، تحقق من الإنترنت'); } });
    if(L.some(g=>g.un)){ pbPost({op:'myseen',uid:lgId()}).catch(()=>{}); try{ const c=pbMyCache(); if(c){ c.l.forEach(g=>g.un=0); localStorage.setItem('ptMyMsgs',JSON.stringify(c)); } }catch(e){} } };
  draw(true); }

/* —— الإدارة: ملخص الجديد —— */
function pbAdmSumCache(){ try{ return JSON.parse(localStorage.getItem('ptAdmSum')||'null'); }catch(e){ return null; } }
function pbAdmSum(force){ const c=pbAdmSumCache(); if(!force&&c&&Date.now()-c.t<60*1000) return Promise.resolve(c.c); if(!trOwnerSafe()||!msgUrl()) return Promise.resolve(c?c.c:null);
  return adminPost({op:'admsum'}).then(r=>{ if(!r||!r.ok) return c?c.c:null; try{ localStorage.setItem('ptAdmSum',JSON.stringify({t:Date.now(),c:r.c,upd:r.upd||{}})); }catch(e){} return r.c; }).catch(()=>c?c.c:null); }
const PB_ANR=[['bug','🐞 مشكلات جديدة','bugs'],['edit','✏️ طلبات تعديل الدروس','sup-edit'],['sug','💡 اقتراحات','sup-sug'],['op','👍 آراء','sup-op'],['acc','🔑 الحساب والتفعيل','sup-acc'],['cq','❓ أسئلة ركن المتعلمين','admin@corner'],['dlg','🎭 حوارات مقترحة','admin@dlg'],['unv','📧 حسابات لم تؤكد بريدها','admin@users']];
function pbAdmTotal(c){ return c?PB_ANR.reduce((t,[k])=>t+(+c[k]||0),0):0; }
function admNotifPage(){ if(!trOwnerSafe()){ go('home'); return; } const box=pbPage('🔔 إشعارات الإدارة','home'); const draw=async(force)=>{ box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
    const c=await pbAdmSum(force); const tot=pbAdmTotal(c);
    box.innerHTML=pbNotifCard()+(c?`<div class="card"><b>${tot?`🆕 العناصر الجديدة: ${tot}`:'لا جديد الآن 🎉'}</b></div>`+PB_ANR.map(([k,t,h])=>`<button class="card" data-an="${h}" style="display:flex;justify-content:space-between;align-items:center;width:100%;text-align:start;${+c[k]?'border:2px solid #F6C21C':''}"><b>${t}</b><span style="min-width:28px;text-align:center;font-weight:800;border-radius:99px;padding:2px 9px;background:${+c[k]?'#C2410C':'#E5E9E7'};color:${+c[k]?'#fff':'#5E6B62'}">${+c[k]||0}</span></button>`).join('')
      :'<div class="card center small">تعذّر التحميل. تأكد من الاتصال ومن تحديث كود الخادم.</div>')+`<button class="btn sec wide" id="anRe">🔄 تحديث</button>`;
    pbNotifBind(box,()=>draw(false)); box.querySelector('#anRe').onclick=()=>draw(true); box.querySelectorAll('[data-an]').forEach(b=>b.onclick=()=>{ const [h,sec]=b.dataset.an.split('@'); if(sec){ try{ sessionStorage.setItem('ptAdmSec',sec); }catch(e){} } go(h); }); };
  draw(true); }

/* —— زر الجرس في شريط الصفحة الرئيسية —— */
function pbUpdInfo(){ try{ return remoteList().find(m=>m&&/^up_/.test(m.id)&&m.v&&pbCmpV(APP_VER,m.v)<0)||null; }catch(e){ return null; } }
function pbCmpV(a,b){ const x=String(a).split('.'), y=String(b).split('.'); for(let i=0;i<Math.max(x.length,y.length);i++){ const p=parseInt(x[i]||0,10)||0, q=parseInt(y[i]||0,10)||0; if(p!==q) return p<q?-1:1; } return 0; }
function pbBellCount(){ let n=0; try{ if(trOwnerSafe()) n+=pbAdmTotal((pbAdmSumCache()||{}).c); else { const c=pbMyCache(); if(c&&c.l) n+=c.l.filter(g=>g.un).length; } }catch(e){} return n; }
function pbBellChip(){ try{ if(!/^#?(home)?$/.test(location.hash)) return; const tb=document.querySelector('#top .tb'); if(!tb) return; const old=document.getElementById('pbBell'); if(old) old.remove();
    const own=(()=>{ try{ return trOwnerSafe(); }catch(e){ return false; } })(), n=pbBellCount();
    const b=document.createElement('button'); b.id='pbBell'; b.setAttribute('aria-label',own?'إشعارات الإدارة':'الإشعارات والرسائل');
    b.style.cssText='position:relative;flex:0 0 auto;width:46px;height:46px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:24px;line-height:1;margin-inline-start:6px;'+(n?'background:#FFF4CC;box-shadow:0 0 0 2px #F6C21C inset,var(--sh)':'background:var(--card);box-shadow:var(--sh)');
    b.innerHTML='🔔'+(n?`<span style="position:absolute;top:1px;left:1px;min-width:19px;height:19px;border-radius:10px;background:#C2410C;color:#fff;font-size:11px;font-weight:800;line-height:19px;text-align:center;padding:0 4px;box-sizing:border-box;border:2px solid #fff">${n>99?'99+':n}</span>`:'');
    b.onclick=()=>go(own?'anotif':'mymsgs'); const ch=tb.querySelector('.chips'); if(ch) tb.insertBefore(b,ch); else tb.appendChild(b); }catch(e){} }
function pbBellRefresh(){ const own=(()=>{ try{ return trOwnerSafe(); }catch(e){ return false; } })(); (own?pbAdmSum(false):pbMyFetch(false)).then(()=>{ pbBellChip(); pbUpdCard(); }).catch(()=>{}); }
/* 🔒 التحديث الإجباري: بعد 24 ساعة من نشر إصدار أحدث يتوقف الإصدار القديم ويظهر للمتعلم شاشة التحديث فقط (الإدارة مستثناة) */
function pbUpdCard(){ pbUpdLock(); }
function pbUpdLock(){ try{ const U=pbUpdInfo(); let el=document.getElementById('pbLock');
    if(U){ try{ localStorage.setItem('ptUpdNote',JSON.stringify({v:U.v,n:U.n||''})); }catch(e){} }
    let own=false; try{ own=trOwnerSafe(); }catch(e){}
    const due=U&&U.force!==false&&U.ts&&Date.now()>(+U.ts)+24*3600*1000;
    if(!due||own){ if(el) el.remove(); return; }
    let rd=''; try{ rd=(window.AndroidApp&&AndroidApp.updReady)?AndroidApp.updReady():''; }catch(e){}
    if(!el){ el=document.createElement('div'); el.id='pbLock'; el.style.cssText='position:fixed;inset:0;z-index:99999;background:#F4F7F5;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center'; document.body.appendChild(el); }
    el.innerHTML=`<div style="max-width:380px;width:100%"><img src="wimg/ui_louro.webp" alt="" style="width:110px;height:110px;border-radius:50%;object-fit:cover"><h2 style="margin:12px 0 6px">🔒 يجب تحديث التطبيق للمتابعة</h2><p style="color:#5E6B62;line-height:1.8;margin:0 0 6px">صدر إصدار جديد من PortuBora (<bdi dir="ltr">${esc(U.v)}</bdi>). حمّل التحديث وثبّته لتكمل التعلّم، وتقدّمك محفوظ.</p>
      ${rd===U.v?'<button class="btn wide" id="pbLkI">📲 تثبيت التحديث</button>':'<button class="btn wide" id="pbLkD">⬇️ تحميل التحديث</button>'}<p class="small" id="pbLkS" style="margin-top:10px;color:#8A958F"></p></div>`;
    const d=el.querySelector('#pbLkD'); if(d) d.onclick=()=>{ let ok=false; try{ ok=AndroidApp.updStart(U.dl,U.v); }catch(e){} if(ok){ d.disabled=true; d.textContent='⏳ جارٍ التنزيل…'; el.querySelector('#pbLkS').textContent='يمكنك متابعة التنزيل من شريط الإشعارات.'; pbUpdPoll(U.v); } else { try{ window.open(U.dl,'_blank'); }catch(e){ location.href=U.dl; } } };
    const i=el.querySelector('#pbLkI'); if(i) i.onclick=()=>{ let ok=false; try{ ok=AndroidApp.updInstall(); }catch(e){} if(!ok) el.querySelector('#pbLkS').textContent='تعذّر فتح التثبيت. حمّل التحديث مرة أخرى.'; };
  }catch(e){} }
const PB_APK_URL='https://portubora.github.io/app/PortuBora.apk', PB_SHORT='https://portubora.github.io/app';
let PB_UPT=0; function pbUpdPoll(v){ clearInterval(PB_UPT); let k=0; PB_UPT=setInterval(()=>{ k++; let r=''; try{ r=AndroidApp.updReady(); }catch(e){} if(r===v||k>200){ clearInterval(PB_UPT); pbUpdCard(); } },3000); }
(function(){ const S=shell; shell=function(){ const r=S.apply(this,arguments); try{ pbBellChip(); pbUpdLock(); if(arguments[0]==='home'&&/^#?(home)?$/.test(location.hash)) setTimeout(pbBellRefresh,600); }catch(e){} return r; }; })();
setInterval(()=>{ if(document.visibilityState==='visible'&&/^#?(home)?$/.test(location.hash)) pbBellRefresh(); },2*60*1000);

/* 🎉 رسالة «ما الجديد» عند أول فتح بعد التحديث */
function pbWhatsNew(){ try{ const last=localStorage.getItem('ptLastVer'); localStorage.setItem('ptLastVer',APP_VER); if(!last||last===APP_VER||pbCmpV(last,APP_VER)>0) return;
    let N=null; try{ N=JSON.parse(localStorage.getItem('ptUpdNote')||'null'); }catch(e){} const n=N&&N.v===APP_VER?N.n:'';
    const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox" style="text-align:center"><div style="font-size:42px">🎉</div><b>تم التحديث إلى الإصدار ${esc(APP_VER)}</b>${n?`<div style="text-align:start;background:#F1FAF4;border-radius:12px;padding:10px 12px;margin:10px 0;white-space:pre-wrap"><b>✨ ما الجديد:</b>\n${esc(n)}</div>`:'<p class="small">استمتع بالتحسينات الجديدة في PortuBora.</p>'}<button class="btn wide" data-ok>رائع، لنكمل!</button></div>`;
    document.body.appendChild(m); m.querySelector('[data-ok]').onclick=()=>m.remove(); }catch(e){} }
setTimeout(pbWhatsNew,2500);

setInterval(()=>{ if(document.visibilityState==='visible') pbUpdLock(); },60*1000); document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'){ try{ MSG_FETCHED=false; fetchRemoteMsg(true); }catch(e){} setTimeout(pbUpdLock,1500); } });
