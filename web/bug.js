/* 🐞 بلّغ عن مشكلة — مؤقت أثناء التجربة. لإزالته: BUGS_ON=false */
const BUGS_ON=true;
/* من يرى الزر: يحدده المدير من «تقرير المتدربين» (الكل / إيميلات محددة / لا أحد). المدير يراه دائمًا */
function bugAllowed(){ try{ if(typeof trOwnerSafe==='function'&&trOwnerSafe()) return true; return localStorage.getItem('ptBugOn')==='1'; }catch(e){ return false; } }
function bugSync(){ const f=document.getElementById('bugFab'); if(f) f.style.display=bugAllowed()?'':'none'; bugHome(); }
function bugList(){ try{ return JSON.parse(localStorage.getItem('ptBugs')||'[]'); }catch(e){ return []; } }
function bugSave(L){ try{ localStorage.setItem('ptBugs',JSON.stringify(L.slice(-50))); }catch(e){} }
function bugCtx(){
  const h=location.hash||'#home', q=document.querySelector('.qq'), t=document.querySelector('.stitle,.tt,h1,h2');
  return {page:h, title:t?t.textContent.trim().slice(0,60):'', q:q?(q.innerText||q.textContent).replace(/\s*\n+\s*/g,' · ').replace(/\s{2,}/g,' ').trim().slice(0,160):'', ver:(typeof APP_VER!=='undefined'?APP_VER:''), app:(typeof IS_APP!=='undefined'&&IS_APP)?'أندرويد':'ويب', w:innerWidth+'×'+innerHeight, time:new Date().toLocaleString('ar-EG')};
}
function bugOpen(){
  const c=bugCtx(), m=document.createElement('div'); m.className='modal';
  m.innerHTML=`<div class="mbox"><b>🐞 بلّغ عن مشكلة</b><div class="small" style="margin:4px 0">الصفحة: ${esc(c.title||c.page)}${c.q?'<br>السؤال: '+esc(c.q):''}</div>
  <textarea class="wi ar" id="bgT" style="height:110px" placeholder="اكتب المشكلة باختصار، مثل: الزر لا يعمل / الترجمة خطأ / الصوت لا يظهر"></textarea>
  <button class="btn wide" id="bgOk" style="margin-top:8px">📤 إرسال</button><button class="btn sec wide" id="bgNo" style="margin-top:6px">إلغاء</button></div>`;
  document.body.appendChild(m); m.querySelector('#bgT').focus();
  m.querySelector('#bgNo').onclick=()=>m.remove();
  m.querySelector('#bgOk').onclick=()=>{ const d=m.querySelector('#bgT').value.trim(); if(d.length<3){ toastMini('اكتب وصفًا قصيرًا'); return; } m.remove(); pbOutboxAdd({kind:'bug',items:[Object.assign({},c,{d})]},true); toastMini(navigator.onLine===false?'📥 حُفظت المشكلة، وستُرسل تلقائيًا عند توفر الإنترنت':'✅ وصلت المشكلة إلى PortuBora. شكرًا لك!'); };
}
function bugText(){ const L=bugList(); return `🐞 مشاكل PortuBora (${L.length})\n`+L.map((b,i)=>`\n${i+1}) ${b.d}\n📍 ${b.title||b.page} (${b.page})${b.q?'\n❓ '+b.q:''}\n📱 ${b.app} ${b.ver} · ${b.w} · ${b.time}`).join('\n'); }
/* ملف نصي: مشاركة (واتساب/الملفات/Drive) أو حفظ — لا حدّ لعدد الكلمات */
function pbShareText(name,text){ try{ const b64=btoa(unescape(encodeURIComponent('﻿'+text)));
    if(window.AndroidApp&&AndroidApp.shareFile&&AndroidApp.shareFile(b64,name,'text/plain')) return true;
    if(window.AndroidApp&&AndroidApp.saveFile&&AndroidApp.saveFile(name,'data:text/plain;base64,'+b64)){ toastMini('✅ حُفظ في Download: '+name); return true; }
    const a=document.createElement('a'); a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(text); a.download=name; document.body.appendChild(a); a.click(); a.remove(); return true; }catch(e){ return false; } }
/* إرسال المشاكل إلى التطبيق نفسه (صفحة المشكلات عند الإدارة) — وإن لم يوجد اتصال: ملف نصي للمشاركة */
function bugSend(){ const L=bugList(); if(!L.length) return; pbOutboxAdd({kind:'bug',items:L},true); bugSave([]); bugHome(); toastMini(navigator.onLine===false?`📥 حُفظت ${L.length} مشكلة، وسنرسلها تلقائيًا عند توفر الإنترنت`:`✅ تم إرسال ${L.length} مشكلة إلى PortuBora. شكرًا لك!`); }
function bugHome(){ const old=document.getElementById('bugCard'); if(old) old.remove(); const L0=bugList(); if(L0.length){ try{ pbOutboxAdd({kind:'bug',items:L0},true); bugSave([]); }catch(e){} } return; const L=bugList(); if(!L.length||!/^#?(home)?$/.test(location.hash)) return;
  const sig=document.querySelector('.sig'); if(!sig) return; const c=document.createElement('button'); c.id='bugCard'; c.className='card rowcard'; c.innerHTML=`<span class="rc-i">🐞</span><span class="rc-t"><b>أرسل ${L.length} مشكلة للإصلاح</b><small>تُرسل إلى PortuBora بكل تفاصيلها</small></span><span class="arr">‹</span>`; c.onclick=bugSend; sig.parentNode.insertBefore(c,sig); }
if(BUGS_ON){
  const b=document.createElement('button'); b.id='bugFab'; b.textContent='🐞'; b.title='بلّغ عن مشكلة'; b.onclick=bugOpen; b.style.display=bugAllowed()?'':'none'; document.body.appendChild(b);
  window.addEventListener('hashchange',()=>setTimeout(bugHome,300)); window.addEventListener('DOMContentLoaded',()=>setTimeout(bugHome,600)); setTimeout(bugHome,900); setTimeout(bugSync,1500);
}


/* عرض منظّم لخانات الرسالة */
const PB_FL={where:{lesson:'📘 في درس',general:'⚙️ في التطبيق عامةً'},field:{word:'كلمة',tr:'ترجمة',pron:'نطق',exp:'شرح',q:'سؤال'},about:{app:'التطبيق عامةً',lessons:'الدروس',qs:'الأسئلة',ai:'المعلم الذكي',look:'الشكل'},area:{lesson:'📘 درس جديد',feature:'✨ ميزة جديدة',improve:'🔧 تحسين موجود'}};
function pbFLine(f){ if(!f) return ''; const a=[]; if(f.where) a.push(PB_FL.where[f.where]||f.where); if(f.lesson) a.push('📍 '+f.lesson); if(f.field) a.push('النوع: '+(PB_FL.field[f.field]||f.field)); if(f.about) a.push('عن: '+(PB_FL.about[f.about]||f.about)); if(f.stars) a.push('⭐'.repeat(f.stars)); if(f.area) a.push(PB_FL.area[f.area]||f.area); if(f.topic) a.push(({act:'🔑 طلب تفعيل أو تجديد',login:'🔑 مشكلة في الدخول',pass:'🔑 نسيت كلمة السر',other:'🔑 أخرى'})[f.topic]||f.topic); if(f.email) a.push('📧 '+f.email); if(f.dev) a.push('📱 رقم الجهاز: '+f.dev); return a.join(' · '); }
function pbItemHtml(b){ const f=b.f; if(!f) return `${esc(b.d)}<div style="color:#5E6B62">📍 ${esc(b.title||b.page)}${b.q?' · ❓ '+esc(b.q.slice(0,80)):''} · ${esc(b.ver)}</div>`;
  return `<div style="font-weight:800;color:#0B6B3A">${esc(pbFLine(f))}</div>${f.title?`<div style="font-weight:800">«${esc(f.title)}»</div>`:''}${f.cur||f.fix?`<div style="margin:4px 0">${f.cur?`<div>الحالي: <b dir="auto">${esc(f.cur)}</b></div>`:''}${f.fix?`<div>المقترح: <b dir="auto" style="color:#0B6B3A">${esc(f.fix)}</b></div>`:''}</div>`:''}${b.d?`<div style="background:#F4F7F5;border-radius:10px;padding:8px 10px;margin:6px 0;white-space:pre-wrap;color:#16241C">${esc(b.d)}</div>`:''}<div style="color:#8A958F;font-size:11px">${esc(b.ver)} · ${esc(b.app)} · ${esc(b.w)} · ${esc(b.time)}</div>`; }
function pbItemText(b){ const f=b.f; if(!f) return `${b.d}\n📍 ${b.title||b.page} (${b.page})${b.q?'\n❓ '+b.q:''}\n📱 ${b.app} ${b.ver} · ${b.w} · ${b.time}`;
  return [pbFLine(f), f.title?'«'+f.title+'»':'', f.cur?'الحالي: '+f.cur:'', f.fix?'المقترح: '+f.fix:'', b.d?'الرسالة: '+b.d:'', `📱 ${b.app} ${b.ver} · ${b.w} · ${b.time}`].filter(Boolean).join('\n'); }
/* 🐞 صفحة المشكلات (للإدارة): ما أرسله المتعلمون — تنزيل/مشاركة كملف نصي، وتعليم كمقروء، وحذف */
function bugsAdminText(list){ return list.map((g,k)=>`════ ${k+1}) ${g.nick}${g.e?' · '+g.e:''} · ${new Date(g.ts).toLocaleString('ar-EG')} (${g.items.length})\n`+g.items.map((b,i)=>`\n${i+1}) `+pbItemText(b)).join('\n')).join('\n\n'); }
const PB_KINDS={bug:'🐞 صفحة المشكلات',edit:'✏️ طلبات تعديل الدروس',sug:'💡 الاقتراحات',op:'👍 الآراء',acc:'🔑 الحساب والتفعيل'};
function bugsPage(kind){ kind=PB_KINDS[kind]?kind:'bug'; const SUP=kind!=='bug'; const box=pbPage(PB_KINDS[kind],'admin'); const draw=async()=>{ box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
    let r=null; try{ r=await adminPost({op:'bugs'}); }catch(e){} if(!r||!r.ok){ box.innerHTML='<div class="card center small">تعذّر التحميل. تأكد من الاتصال ومن تحديث كود الخادم.</div>'; return; }
    const L=(r.list||[]).filter(g=>{ const k=g.kind==='sup'?(/^✏️/.test((g.items[0]||{}).d||'')?'edit':/^👍/.test((g.items[0]||{}).d||'')?'op':/^🐞/.test((g.items[0]||{}).d||'')?'bug':'sug'):(g.kind||'bug'); return k===kind; }).slice().reverse().sort((x,y)=>kind==='edit'?((((x.items[0]||{}).f||{}).li!=null)?((x.items[0]||{}).f||{}).li:1e9)-((((y.items[0]||{}).f||{}).li!=null)?((y.items[0]||{}).f||{}).li:1e9)||y.ts-x.ts:0), all=L.reduce((t,g)=>t+g.items.length,0), nw=L.filter(g=>g.st==='new').length;
    box.innerHTML=`<div class="card"><b>${SUP?`${L.length} رسالة`:`${all} مشكلة من ${L.length} إرسال`}</b>${nw?` · <span style="color:#C2410C">${nw} جديدة</span>`:''}
      <div class="row2" style="margin-top:8px"><button class="btn" id="bgAll" ${L.length?'':'disabled'}>📄 تنزيل/مشاركة الكل (ملف نصي)</button><button class="btn sec" id="bgSeen" ${nw?'':'disabled'}>✓ اعتبر الكل مقروءًا</button></div></div>`+
      (L.length?L.map((g,k)=>`<div class="card" style="${g.st==='new'?'border:2px solid #F6C21C':''}"><b>${g.st==='new'?'🆕 ':''}${esc(g.nick)}</b> <span class="small"><bdi dir="ltr">${esc(g.e||'')}</bdi> · ${new Date(g.ts).toLocaleString('ar-EG')}</span>
        <ol class="small" style="margin:6px 0;padding-inline-start:18px">${g.items.map(b=>`<li style="margin:6px 0">${pbItemHtml(b)}</li>`).join('')}</ol>
        ${pbThread(g)}<div class="small" style="margin-top:8px;font-weight:800">الحالة:${pbRsBadge(g)||' <span style="color:#8A958F">لم تُحدَّد</span>'}</div>
        <div class="ctype" data-rsg="${k}" style="margin:6px 0">${[['rev','🔎 قيد المراجعة'],['fix','✅ تم الإصلاح'],['no','⛔ لن يُنفَّذ']].map(([v,t])=>`<button type="button" class="pchip ${g.rs===v?'on':''}" data-rsv="${v}">${t}</button>`).join('')}</div>
        <input class="wi" data-fv="${k}" placeholder="رقم الإصدار الذي فيه الإصلاح (اختياري)" value="${esc(g.fv||(typeof APP_VER!=='undefined'?APP_VER:''))}" style="${g.rs==='fix'?'':'display:none'}">
        <textarea class="wi" data-rt="${k}" rows="3" placeholder="💬 اكتب ردًّا يصل إلى المتعلم…" style="display:block;width:100%;box-sizing:border-box;margin:6px 0"></textarea>
        ${g.kind==='acc'&&g.e?`<button class="btn sec wide sm" data-uacc="${esc(g.e)}" style="margin-bottom:6px">👥 افتح حسابه وفعّله</button>`:''}<div style="display:flex;gap:6px"><button class="btn sm" data-rsend="${k}" style="flex:1.3">📤 إرسال</button><button class="btn sec sm" data-bgf="${k}" style="flex:1">📄 ملف</button><button class="btn sec sm" data-bgd="${esc(g.id)}" style="flex:1">🗑️ حذف</button></div></div>`).join(''):(SUP?'<div class="card center small">لا توجد رسائل بعد.</div>':'<div class="card center small">لا توجد مشاكل مرسلة 🎉</div>'));
    const name=s=>'PortuBora-'+kind+'-'+s+'-'+new Date().toISOString().slice(0,10)+'.txt';
    const b1=box.querySelector('#bgAll'); if(b1) b1.onclick=()=>pbShareText(name('all'), (SUP?`${PB_KINDS[kind]} — PortuBora (${L.length})`:`🐞 مشاكل PortuBora (${all})`)+'\n\n'+bugsAdminText(L));
    const b2=box.querySelector('#bgSeen'); if(b2) b2.onclick=async()=>{ try{ await Promise.all(L.filter(g=>g.st==='new').map(g=>adminPost({op:'bugseen',id:g.id}))); }catch(e){} draw(); };
    box.querySelectorAll('[data-bgf]').forEach(b=>b.onclick=()=>{ const g=L[+b.dataset.bgf]; pbShareText(name(String(g.nick).replace(/[^\w؀-ۿ]+/g,'_')), bugsAdminText([g])); adminPost({op:'bugseen',id:g.id}).catch(()=>{}); });
    box.querySelectorAll('[data-rsg]').forEach(gr=>gr.querySelectorAll('[data-rsv]').forEach(b=>b.onclick=()=>{ const on=b.classList.contains('on'); gr.querySelectorAll('[data-rsv]').forEach(x=>x.classList.remove('on')); if(!on) b.classList.add('on'); const fv=box.querySelector(`[data-fv="${gr.dataset.rsg}"]`); if(fv) fv.style.display=(!on&&b.dataset.rsv==='fix')?'':'none'; }));
    box.querySelectorAll('[data-rsend]').forEach(b=>b.onclick=async()=>{ const k=b.dataset.rsend, g=L[+k], t=(box.querySelector(`[data-rt="${k}"]`).value||'').trim(), sel=box.querySelector(`[data-rsg="${k}"] .on`), rs=sel?sel.dataset.rsv:'', fv=(box.querySelector(`[data-fv="${k}"]`).value||'').trim();
      if(!t&&rs===(g.rs||'')){ toastMini('اكتب ردًّا أو غيّر الحالة'); return; } b.disabled=true;
      try{ const r=await adminPost({op:'bugreply',id:g.id,t,rs,fv:rs==='fix'?fv:''}); if(!r||!r.ok) throw 0; toastMini('✅ وصل الرد إلى المتعلم'); try{ localStorage.removeItem('ptAdmSum'); }catch(e){} draw(); }catch(e){ b.disabled=false; toastMini('تعذّر الإرسال. هل حدّثت كود الخادم؟'); } });
    box.querySelectorAll('[data-uacc]').forEach(b=>b.onclick=()=>{ try{ sessionStorage.setItem('ptUsrQ',b.dataset.uacc); sessionStorage.setItem('ptAdmSec','users'); }catch(e){} go('admin'); });
    box.querySelectorAll('[data-bgd]').forEach(b=>b.onclick=async()=>{ if(!(await confirmBox('حذف هذه المشاكل من الخادم؟'))) return; try{ await adminPost({op:'bugdel',id:b.dataset.bgd}); }catch(e){} draw(); }); };
  draw(); }
