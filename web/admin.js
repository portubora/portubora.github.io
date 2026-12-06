/* 🔐 لوحة الإدارة: قائمة جانبية قابلة للإخفاء + كل قسم في صفحة مستقلة */
const ADM_SECS=[['users','👥','المستخدمون'],['corner','💬','ركن المتعلمين'],['tr','🔤','بلاغات الترجمة'],['msgs','📣','الرسائل'],['dlg','🎭','الحوارات'],['ai','🤖','المعلم الذكي'],['codes','🔑','أكواد التفعيل'],['setup','⚙️','التجهيز'],['notif','🔔','الإشعارات'],['sec','🔐','الأمان'],['other','📦','أخرى']];
function admSecOf(el){ const t=(el.querySelector('b,summary')||el).textContent||'';
  if(/المستخدمون/.test(t)) return 'users'; if(/رسالة|الرسائل/.test(t)) return 'msgs'; if(/حوار/.test(t)) return 'dlg';
  if(/Gemini|المعلم|استهلاك/.test(t)) return 'ai'; if(/كود تفعيل/.test(t)) return 'codes'; if(/التجهيز/.test(t)) return 'setup'; return 'other'; }
function adminLayout(){
  if(!(IS_APP&&pbAdminOpen())) return; const view=$('#view'); if(!view||view.querySelector('.admwrap')) return;
  const kids=[...view.children], groups={}; kids.forEach(el=>{ if(el.matches('button')&&/المستخدمون/.test(el.textContent)){ el.remove(); return; } const s=admSecOf(el); (groups[s]=groups[s]||[]).push(el); });
  const secs=ADM_SECS.filter(([k])=>k==='users'||k==='corner'||k==='tr'||k==='sec'||k==='notif'||groups[k]);
  let cur=sessionStorage.getItem('ptAdmSec')||'users'; if(!secs.find(s=>s[0]===cur)) cur='users';
  const wrap=document.createElement('div'); wrap.className='admwrap';
  wrap.innerHTML=`<div class="admbar"><button class="admham" id="admHam">☰</button><b id="admTitle"></b></div><div class="admpanel" id="admPanel"></div>
  <div class="admdrawer" id="admDrawer"><div class="admdh"><b>🔐 لوحة الإدارة</b><button class="x" id="admClose">✕</button></div>${secs.map(([k,i,t])=>`<button class="admit" data-sec="${k}"><span>${i}</span>${t}</button>`).join('')}</div><div class="admshade" id="admShade"></div>`;
  view.innerHTML=''; view.appendChild(wrap);
  const panel=wrap.querySelector('#admPanel'), keep=document.createElement('div'); keep.style.display='none'; wrap.appendChild(keep);
  Object.values(groups).flat().forEach(el=>keep.appendChild(el));
  const open=v=>{ wrap.classList.toggle('open',v); };
  const show=k=>{ cur=k; sessionStorage.setItem('ptAdmSec',k); const s=secs.find(x=>x[0]===k); wrap.querySelector('#admTitle').textContent=s[1]+' '+s[2];
    wrap.querySelectorAll('.admit').forEach(b=>b.classList.toggle('on',b.dataset.sec===k));
    [...panel.children].forEach(el=>keep.appendChild(el)); panel.innerHTML='';
    if(k==='users'||k==='corner'||k==='tr'||k==='sec'||k==='notif'){ const b=document.createElement('div'); panel.appendChild(b); ({users:usersRender,corner:cornerAdmin,tr:trRender,sec:secRender,notif:nqAdmin})[k](b); } else (groups[k]||[]).forEach(el=>panel.appendChild(el));
    open(false); window.scrollTo(0,0); };
  wrap.querySelector('#admHam').onclick=()=>open(true); wrap.querySelector('#admClose').onclick=()=>open(false); wrap.querySelector('#admShade').onclick=()=>open(false);
  wrap.querySelectorAll('.admit').forEach(b=>b.onclick=()=>show(b.dataset.sec));
  show(cur);
}
/* 👥 المستخدمون — تصميم واضح: أرقام + بطاقة لكل مستخدم + زر «إدارة» يفتح قائمة إجراءات */
function usersPage(){ const box=subPage('👥 المستخدمون','admin'); usersRender(box); }
function usersRender(box){
  box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
  const load=()=>adminPost({op:'users'}).then(r=>{ if(!r.ok){ box.innerHTML='<div class="warn">حدّث كود الـ Script أولًا.</div>'; return; }
    const now=Date.now(), day=864e5, U=(r.list||[]).sort((a,b)=>(b.last||0)-(a.last||0));
    const live=u=>(u.st==='active'||u.st==='trial')&&(!u.until||u.until>now);
    const stat=u=>u.st==='frozen'?['❄️','مجمّد','#0284c7']:u.st==='cancel'?['⛔','ملغي','#c62828']:!live(u)?['⌛','منتهي','#8a8a8a']:u.st==='trial'?['🧪','تجريبي','#b45309']:['✅','مفعّل','#1f9d55'];
    const left=u=>!u.until?'مفتوح':u.until<now?'انتهى':Math.ceil((u.until-now)/day)+' يوم';
    const ago=t=>!t?'—':now-t<36e5?'منذ قليل':now-t<day?'اليوم':Math.floor((now-t)/day)+' يوم';
    const C=[['👥',U.length,'مسجّل'],['✅',U.filter(u=>u.st==='active'&&live(u)).length,'مفعّل'],['🧪',U.filter(u=>u.st==='trial'&&live(u)).length,'تجريبي'],['⏳',U.filter(u=>live(u)&&u.until&&u.until-now<3*day).length,'ينتهي قريبًا'],['🟢',U.filter(u=>now-(u.last||0)<day).length,'نشط اليوم'],['📅',U.filter(u=>now-(u.last||0)<7*day).length,'نشط الأسبوع'],['❄️',U.filter(u=>u.st==='frozen').length,'مجمّد'],['⛔',U.filter(u=>u.st==='cancel').length,'ملغي']];
    const top=U.slice().sort((a,b)=>((b.prog||{}).x||0)-((a.prog||{}).x||0)).slice(0,5).filter(u=>(u.prog||{}).x);
    const PW=(r.pwr||[]).sort((a,b)=>b.ts-a.ts);
    const MS=r.mail||null, mailCard=MS?`<div class="card" style="${MS.err&&Date.now()-MS.errAt<3*864e5?'border:2px solid #C2410C':''}"><b>📧 إيميلات التأكيد</b><div class="small">الباقي اليوم: <b>${MS.left<0?'—':MS.left}</b> إيميل${MS.err&&MS.errAt&&Date.now()-MS.errAt<3*864e5?`<br>آخر خطأ في الإرسال${MS.errAt?' ('+new Date(MS.errAt).toLocaleString('ar-EG')+')':''}: <bdi dir="ltr" style="color:#C2410C">${esc(MS.err.slice(0,160))}</bdi>`:'<br>لا أخطاء في الإرسال ✅'}</div><div class="small" style="margin-top:4px">إن لم يصل الإيميل لمتعلم: افتح حسابه ← «📧 تأكيد البريد يدويًا».</div></div>`:'';
    box.innerHTML=`${mailCard}${PW.length?`<div class="card" style="border:2px solid #f5b400"><b>🔑 طلبات نسيان كلمة السر (${PW.length})</b><div class="small">افتح المستخدم من القائمة ← «كلمة سر مؤقتة»، فتُرسل إلى بريده تلقائيًا.</div>${PW.map(x=>`<div class="rowsb" style="margin-top:6px"><span dir="ltr">${esc(x.e)}</span><span><button class="link" data-pwd="${esc(x.e)}">✅ تم</button></span></div>`).join('')}</div>`:''}<div class="ustats">${C.map(([i,v,t])=>`<div><b>${v}</b><span>${i} ${t}</span></div>`).join('')}</div>
    ${top.length?`<div class="card"><b>🏆 الأكثر تفاعلًا</b>${top.map((u,i)=>`<div class="utop"><span>${['🥇','🥈','🥉','4','5'][i]}</span><b>${esc(u.n||u.e)}</b><small>⭐ ${(u.prog||{}).x||0} · 📚 ${(u.prog||{}).d||0} · 🔥 ${(u.prog||{}).s||0}</small></div>`).join('')}</div>`:''}
    <input class="inp" id="uQ" placeholder="🔍 ابحث بالاسم أو الإيميل" style="width:100%;margin:6px 0">
    <div id="uF" class="ncchips"></div><div id="uL"></div>`;
    const card=(u,i)=>{ const s=stat(u); return `<div class="ucard" data-q="${esc((u.n||'')+' '+u.e).toLowerCase()}"><div class="uh"><b>${esc(u.n||'—')}${u.v===0?' <span style="color:#C2410C;font-size:12px">📧 غير مؤكد</span>':''}${u.lic>Date.now()?' <span style="color:#1D4ED8;font-size:12px">🔑 كان مفعّلًا بكود حتى '+new Date(u.lic).toLocaleDateString('ar-EG')+'</span>':''}</b><span class="upill" style="background:${s[2]}1f;color:${s[2]}">${s[0]} ${s[1]} · ${left(u)}</span></div>
      <div class="ue" dir="ltr">${esc(u.e)}</div><div class="um">📚 ${(u.prog||{}).d||0} درس · 🔥 ${(u.prog||{}).s||0} · ⭐ ${(u.prog||{}).x||0}${(u.prog||{}).b?' · 🐞 '+u.prog.b:''}<br>آخر فتح: ${ago(u.last)} · ${esc(u.ver||'')}</div>
      <button class="btn sec wide" data-um="${i}" style="margin-top:8px">⚙️ إدارة الحساب</button></div>`; };
    const FL=[['all','الكل',()=>1],['wk','نشط هذا الأسبوع',u=>u.last&&now-u.last<7*day],['act','مفعّل',u=>u.st==='active'&&live(u)],['tr','تجريبي',u=>u.st==='trial'&&live(u)],['exp','منتهي',u=>!live(u)],['bug','🐞 الزر مفعّل',u=>BUGL.has(String(u.e).toLowerCase())],['unv','📧 غير مؤكد',u=>u.v===0]];
    let BUGL=new Set(); adminPost({op:'ncrep'}).then(r=>{ const c=(r&&r.cfg)||{}; if(c.m==='list'){ BUGL=new Set((c.l||[]).map(x=>String(x).toLowerCase())); draw(); } }).catch(()=>{});
    let fk='all', lim=30; const draw=()=>{ const q=box.querySelector('#uQ').value.trim().toLowerCase(), f=FL.find(x=>x[0]===fk)[2], L=U.map((u,i)=>[u,i]).filter(([u])=>f(u)&&(!q||((u.n||'')+' '+u.e).toLowerCase().includes(q)));
      box.querySelector('#uF').innerHTML=FL.map(([k,t,fn])=>`<button class="pchip${k===fk?' on':''}" data-f="${k}">${t} (${U.filter(fn).length})</button>`).join('');
      box.querySelector('#uL').innerHTML=(L.slice(0,lim).map(([u,i])=>card(u,i)).join('')||'<div class="center small">لا يوجد مستخدمون هنا.</div>')+(L.length>lim?`<button class="btn sec wide" id="uMore" style="margin-top:8px">عرض ${Math.min(30,L.length-lim)} آخرين (من ${L.length-lim})</button>`:'');
      box.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ fk=b.dataset.f; lim=30; draw(); }); const mo=box.querySelector('#uMore'); if(mo) mo.onclick=()=>{ lim+=30; draw(); };
      box.querySelectorAll('[data-um]').forEach(b=>b.onclick=()=>userSheet(U[+b.dataset.um],load)); };
    box.querySelector('#uQ').oninput=()=>{ lim=30; draw(); }; try{ const q0=sessionStorage.getItem('ptUsrQ'); if(q0){ box.querySelector('#uQ').value=q0; sessionStorage.removeItem('ptUsrQ'); } }catch(e){} draw();
    box.querySelectorAll('[data-pwd]').forEach(b=>b.onclick=()=>adminPost({op:'pwrdel',e:b.dataset.pwd}).then(load));
  }).catch(()=>{ box.innerHTML='<div class="warn">تعذّر الاتصال</div>'; });
  load();
}
function userSheet(u,reload){
  const m=document.createElement('div'); m.className='modal'; const fr=u.st==='frozen';
  const A=[...(u.lic>Date.now()?[['lic','🔑','فعّله حتى '+new Date(u.lic).toLocaleDateString('ar-EG')+' (مدة كوده القديم)']]:[]),...(u.v===0?[['verify','📧','تأكيد البريد يدويًا']]:[]),['days','✅','تفعيل لمدة…'],['extend','➕','تمديد المدة…'],['open','♾️','تفعيل مفتوح'],['freeze',fr?'▶️':'❄️',fr?'فك التجميد':'تجميد'],['cancel','⛔','إلغاء الحساب'],['tmp','🔑','كلمة سر مؤقتة'],...((typeof PB_OWNER_EMAILS!=='undefined'&&PB_OWNER_EMAILS.indexOf(String(u.e).toLowerCase())>=0)?[]:[['del','🗑️','حذف الحساب نهائيًا']])];
  m.innerHTML=`<div class="mbox"><b>${esc(u.n||'')}</b><div class="small" dir="ltr">${esc(u.e)}</div><div class="usheet">${A.map(([k,i,t])=>`<button class="btn ${k==='cancel'?'sec':'sec'} wide" data-a="${k}">${i} ${t}</button>`).join('')}</div><button class="link" data-x style="display:block;margin:8px auto 0">إغلاق</button></div>`;
  document.body.appendChild(m); m.querySelector('[data-x]').onclick=()=>m.remove();
  { const us=m.querySelector('.usheet'), bx=document.createElement('label'); bx.className='ncurow'; bx.innerHTML='<input type="checkbox" id="uBug" disabled> <span>🐞 يظهر له زر «بلّغ عن مشكلة»</span>'; us.prepend(bx);
    adminPost({op:'ncrep'}).then(r=>{ const c=(r&&r.cfg)||{m:'off',l:[]}, L=(c.l||[]).map(x=>String(x).toLowerCase()), cb=bx.querySelector('input'), me=String(u.e).toLowerCase();
      cb.checked=c.m==='all'||(c.m==='list'&&L.includes(me)); cb.disabled=c.m==='all'; if(c.m==='all'){ bx.querySelector('span').textContent+=' (مفعّل للكل)'; }
      cb.onchange=async()=>{ cb.disabled=true; const nl=cb.checked?[...new Set([...L,me])]:L.filter(x=>x!==me), r2=await adminPost({op:'ncset',m:nl.length?'list':'off',l:nl}).catch(()=>({})); cb.disabled=false; toastMini(r2&&r2.ok?'✅ تم':'تعذّر'); }; }).catch(()=>{}); }
  
  m.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{ const a=b.dataset.a; let body={op:'uset',e:u.e,act:a};
    if(a==='days'||a==='extend'){ const v=await askText(a==='days'?'المدة: عدد أيام (مثل 10) أو شهور (مثل 3ش)':'كم تضيف؟ أيام (مثل 7) أو شهور (مثل 2ش)','30'); if(!v) return; const x=/^(\d+)\s*(ش|m)?$/i.exec(v.trim()); if(!x){ toastMini('اكتب رقمًا مثل 10 أو 3ش'); return; } body.days=(+x[1])*(x[2]?30:1); }
    if(a==='freeze'&&fr) body.act='unfreeze';
    if(a==='cancel'){ const ok=await askText('اكتب «نعم» لإلغاء حساب '+u.e,''); if(!ok||!/نعم/.test(ok)) return; }
    if(a==='del'){ const ok=await askText('⚠️ سيُحذف الحساب وتقدّمه في السحابة نهائيًا، ولا يمكن التراجع. وإذا سجّل بالإيميل نفسه بدأ من الصفر.\nاكتب الإيميل للتأكيد: '+u.e,''); if(!ok||String(ok).trim().toLowerCase()!==String(u.e).toLowerCase()){ if(ok!=null) toastMini('لم يُحذف: الإيميل غير مطابق'); return; }
      m.remove(); const r=await adminPost({op:'udel',e:u.e}).catch(()=>null); toastMini(r&&r.ok?'🗑️ حُذف الحساب نهائيًا':'تعذّر الحذف'+(r&&r.err==='owner'?': لا يمكن حذف حساب الإدارة':'')); if(r&&r.ok) try{ reload(); }catch(e){} return; }
    if(a==='tmp'){ const c='abcdefghjkmnpqrstuvwxyz23456789'; let t=''; for(let i=0;i<8;i++) t+=c[Math.floor(Math.random()*c.length)]; const r=await adminPost({op:'utmp',e:u.e,pk:accPK(u.e,t),t}); if(!r.ok){ toastMini('تعذّر'); return; }
      m.querySelector('.usheet').innerHTML=`<div class="center"><div class="small">كلمة السر المؤقتة:</div><div dir="ltr" style="font-size:1.6rem;font-weight:800;margin:6px 0">${t}</div><div class="small">سيُطلب منه تغييرها بعد الدخول.</div><div class="small" style="margin-top:6px">${r.mailed?'📧 أُرسلت إلى بريده.':'⚠️ تعذّر إرسالها بالبريد؛ أرسلها له في رسالة دعم.'}</div></div>`; return; }
    b.disabled=true; b.textContent='⏳…'; const r=await adminPost(body).catch(()=>({})); m.remove(); toastMini(r&&r.ok?'✅ تم':'تعذّر'); reload(); });
}
{ const _ap=adminPage; adminPage=function(){ const r=_ap.apply(this,arguments); try{ adminLayout(); }catch(e){} return r; }; }

/* 🔐 الأمان: تغيير الرقم السري للوحة + قفلها */
function secRender(box){
  box.innerHTML=`<div class="card"><b>🔑 تغيير الرقم السري للوحة الإدارة</b><p class="small">الرقم محفوظ على هذا الموبايل فقط. لو نسيته: من شاشة الدخول اضغط «نسيت الرقم السري؟» واكتب مفتاح الإدارة السري الموجود في كود السكربت.</p>
    <input class="wi" type="password" inputmode="numeric" id="sOld" placeholder="الرقم الحالي" dir="ltr"><input class="wi" type="password" inputmode="numeric" id="sN1" placeholder="الرقم الجديد (4 أرقام أو أكثر)" dir="ltr"><input class="wi" type="password" inputmode="numeric" id="sN2" placeholder="كرر الرقم الجديد" dir="ltr">
    <button class="btn wide" id="sSave" style="margin-top:6px">💾 حفظ الرقم الجديد</button><div class="small" id="sMsg" style="margin-top:6px"></div></div>
    <div class="card"><b>🔒 قفل اللوحة الآن</b><p class="small">يطلب الرقم السري عند الفتح التالي.</p><button class="btn sec wide" id="sLock">🔒 اقفل</button></div>`;
  const M=(t,bad)=>{ const e=$('#sMsg'); e.textContent=t; e.style.color=bad?'var(--red)':'var(--green)'; };
  $('#sSave').onclick=()=>{ const o=$('#sOld').value.trim(), a=$('#sN1').value.trim(), b=$('#sN2').value.trim();
    if(o!==adminGet('ptAdminPin','')){ M('الرقم الحالي غير صحيح',1); return; } if(a.length<4){ M('الرقم الجديد قصير',1); return; } if(a!==b){ M('الرقمان غير متطابقين',1); return; }
    adminSet('ptAdminPin',a); ['sOld','sN1','sN2'].forEach(i=>$('#'+i).value=''); M('✅ تم تغيير الرقم السري'); };
  $('#sLock').onclick=()=>{ pbAdminLock(); location.hash='me'; toastMini('🔒 اللوحة مقفولة'); };
}

/* 🔔 الإدارة: إعدادات الإشعارات ومكتبة الرسائل والإشعارات المجدولة (تصل لكل المستخدمين) */
const NQ_CATN={h12:'⏰ بعد 12 ساعة',h12c:'🟢 12 ساعة — ملتزم',d1:'😟 بعد يوم',d1s:'🔥 يوم — السلسلة في خطر',d1_5:'🥶 يوم ونصف',d2:'😠 يومان',d2_5:'😤 يومان ونصف',d3:'😢 3 أيام',d4:'4 أيام',d5:'5 أيام',d6:'6 أيام',d7:'🙄 أسبوع',d10:'10 أيام',d14:'🏳️ أسبوعان',d21:'3 أسابيع',d30:'شهر',grat:'💚 امتنان',level:'🎓 إنهاء مستوى',unit:'📘 إنهاء وحدة',exam:'📝 نجاح في اختبار',league:'🏆 صعود في الدوري',badge:'🏅 وسام جديد',lessons:'🎉 عدد الدروس (5، 10، 20…)',comeback:'💚 العودة بعد غياب',improve:'📈 تحسّن الدقة',review:'✍️ مراجعة متراكمة',lesson:'🎉 بعد إنهاء الدرس (داخل التطبيق)'};
const NQ_MOODS={louro:'base happy party proud grateful fire think worried frozen angry sad sleep giveup'.split(' '),_:'teach happy think worried oops sad party'.split(' ')};
function nqAdmin(box){
  box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
  nqCfgFetch(true).then(()=>{ let c=nqCfg(); c.extra=c.extra||{}; c.off=c.off||{}; c.bc=c.bc||[]; let cat='h12';
    const H=n=>Array.from({length:24},(_,i)=>`<option value="${i}" ${+n===i?'selected':''}>${String(i).padStart(2,'0')}:00</option>`).join('');
    const chSel=(id,v)=>`<select class="wi" id="${id}">${Object.keys(CHARS).map(k=>`<option value="${k}" ${v===k?'selected':''}>${CHARS[k].n}</option>`).join('')}</select>`;
    const mdSel=(id,ch,v)=>`<select class="wi" id="${id}">${(NQ_MOODS[ch]||NQ_MOODS._).map(m=>`<option ${v===m?'selected':''}>${m}</option>`).join('')}</select>`;
    const card=m=>`<div class="nqcard">${charSvg(m[0],m[1],44)}<div><b>${esc(m[2]||CHARS[m[0]].n)}</b><div class="small">${esc(m[3])}</div></div></div>`;
    const save=(msg)=>adminPost({op:'nqset',cfg:c}).then(r=>{ toastMini(r&&r.ok?(msg||'✅ حُفظت — تصل للمستخدمين خلال ساعات'):(r&&r.err==='key'?'حدّث كود الـ Script أولًا':'تعذّر الحفظ')); if(r&&r.ok){ try{ localStorage.setItem('ptNqCfg',JSON.stringify({t:Date.now(),cfg:c})); nqSync(); }catch(e){} } }).catch(()=>toastMini('تعذّر الاتصال'));
    const draw=()=>{ const built=(NQ_MSG[cat]||[]), off=new Set(c.off[cat]||[]), ex=c.extra[cat]||[];
      box.innerHTML=`<div class="card"><b>⚙️ الإعدادات العامة</b>
        <div class="set"><span>الإشعارات</span><div class="segs"><button class="pchip ${c.on!==false?'on':''}" data-on="1">تعمل</button><button class="pchip ${c.on===false?'on':''}" data-on="0">متوقفة</button></div></div>
        <div class="set"><span>🌙 ساعات الهدوء</span><div class="row2"><label class="small">من<select class="wi" id="nqQs">${H(c.qs)}</select></label><label class="small">إلى<select class="wi" id="nqQe">${H(c.qe)}</select></label></div></div>
        <div class="set"><span>⏱️ التكرار</span><div class="segs">${[['12h','كل 12 ساعة'],['daily','مرة يوميًا'],['light','خفيف (بعد يومين)']].map(([k,t])=>`<button class="pchip ${c.freq===k?'on':''}" data-fq="${k}">${t}</button>`).join('')}</div></div>
        <div class="set"><span>🎭 أسلوب الرسائل</span><div class="segs">${[['all','كوميدي كامل'],['calm','هادئ بلا دراما'],['cheer','تشجيع فقط']].map(([k,t])=>`<button class="pchip ${c.tone===k?'on':''}" data-tn="${k}">${t}</button>`).join('')}</div></div>
        <div class="set"><span>الأنواع</span><div class="segs">${[['absence','تذكير الغياب'],['grat','الامتنان'],['success','النجاح والإنجازات'],['streak','تحذير السلسلة']].map(([k,t])=>`<button class="pchip ${c.types[k]?'on':''}" data-ty="${k}">${c.types[k]?'✅':'⬜'} ${t}</button>`).join('')}</div></div>
        <button class="btn wide" id="nqSave">💾 حفظ الإعدادات</button></div>
      <div class="card"><b>📚 مكتبة الرسائل</b><select class="wi" id="nqCat" style="margin:6px 0">${Object.keys(NQ_CATN).map(k=>`<option value="${k}" ${k===cat?'selected':''}>${NQ_CATN[k]} (${(NQ_MSG[k]||[]).length-(c.off[k]||[]).length+(c.extra[k]||[]).length})</option>`).join('')}</select>
        <div class="small">المتغيرات: {n} الاسم · {s} السلسلة · {d} أسئلة المراجعة · {l} الدرس التالي · {w} عدد الكلمات</div>
        ${built.map((m,i)=>`<div class="nqrow ${off.has(i)?'nqoff':''}">${card(m)}<button class="pchip ${off.has(i)?'':'on'}" data-tg="${i}">${off.has(i)?'⬜ متوقفة':'✅ تعمل'}</button></div>`).join('')}
        ${ex.map((m,i)=>`<div class="nqrow">${card(m)}<button class="link" data-dx="${i}">🗑️</button></div>`).join('')}
        <div class="card" style="background:#f6faf7;margin-top:8px"><b>➕ رسالة جديدة في هذا القسم</b><div class="row2">${chSel('nqCh','louro')}<span id="nqMdW">${mdSel('nqMd','louro','happy')}</span></div>
          <input class="wi ar" id="nqT" placeholder="العنوان" style="margin-top:6px"><textarea class="wi ar" id="nqB" placeholder="نص الرسالة" style="height:70px;margin-top:6px"></textarea><button class="btn wide" id="nqAdd" style="margin-top:6px">➕ أضف واحفظ</button></div></div>
      <div class="card"><b>📅 إشعار مجدول لكل المستخدمين</b><div class="small">مثل: «رمضان كريم 🌙» أو «درس جديد». يصل لمن يفتح التطبيق قبل موعده (التطبيق يحدّث الإعدادات كل 6 ساعات).</div>
        <input class="wi" type="datetime-local" id="bcAt" style="margin-top:6px"><div class="row2" style="margin-top:6px">${chSel('bcCh','louro')}<span id="bcMdW">${mdSel('bcMd','louro','happy')}</span></div>
        <input class="wi ar" id="bcT" placeholder="العنوان" style="margin-top:6px"><textarea class="wi ar" id="bcB" placeholder="النص" style="height:60px;margin-top:6px"></textarea><button class="btn wide" id="bcAdd" style="margin-top:6px">📅 جدوِل واحفظ</button>
        ${c.bc.filter(x=>x.at>Date.now()).sort((a,b)=>a.at-b.at).map(x=>`<div class="nqrow">${card([x.ch,x.mood,x.t,x.b])}<div class="small">${new Date(x.at).toLocaleString('ar-EG',{dateStyle:'short',timeStyle:'short'})}</div><button class="link" data-bd="${x.id}">🗑️</button></div>`).join('')}</div>`;
      const $$=q=>box.querySelector(q);
      box.querySelectorAll('[data-on]').forEach(b=>b.onclick=()=>{ c.on=b.dataset.on==='1'; draw(); });
      box.querySelectorAll('[data-fq]').forEach(b=>b.onclick=()=>{ c.freq=b.dataset.fq; draw(); });
      box.querySelectorAll('[data-tn]').forEach(b=>b.onclick=()=>{ c.tone=b.dataset.tn; draw(); });
      box.querySelectorAll('[data-ty]').forEach(b=>b.onclick=()=>{ c.types[b.dataset.ty]=c.types[b.dataset.ty]?0:1; draw(); });
      $$('#nqQs').onchange=e=>{ c.qs=+e.target.value; }; $$('#nqQe').onchange=e=>{ c.qe=+e.target.value; };
      $$('#nqSave').onclick=()=>save();
      $$('#nqCat').onchange=e=>{ cat=e.target.value; draw(); };
      box.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.tg, a=new Set(c.off[cat]||[]); a.has(i)?a.delete(i):a.add(i); c.off[cat]=[...a]; draw(); save('✅ حُفظ'); });
      box.querySelectorAll('[data-dx]').forEach(b=>b.onclick=()=>{ (c.extra[cat]||[]).splice(+b.dataset.dx,1); draw(); save('🗑️ حُذفت'); });
      $$('#nqCh').onchange=e=>{ $$('#nqMdW').innerHTML=mdSel('nqMd',e.target.value,''); };
      $$('#bcCh').onchange=e=>{ $$('#bcMdW').innerHTML=mdSel('bcMd',e.target.value,''); };
      $$('#nqAdd').onclick=()=>{ const t=$$('#nqT').value.trim(), b=$$('#nqB').value.trim(); if(!b){ toastMini('اكتب نص الرسالة'); return; } (c.extra[cat]=c.extra[cat]||[]).push([$$('#nqCh').value,$$('#nqMd').value,t,b]); draw(); save('✅ أضيفت'); };
      $$('#bcAdd').onclick=()=>{ const at=new Date($$('#bcAt').value).getTime(), t=$$('#bcT').value.trim(), b=$$('#bcB').value.trim(); if(!(at>Date.now())){ toastMini('اختر موعدًا قادمًا'); return; } if(!b){ toastMini('اكتب النص'); return; } c.bc=c.bc.filter(x=>x.at>Date.now()); c.bc.push({id:'b'+Date.now(),at,ch:$$('#bcCh').value,mood:$$('#bcMd').value,t,b}); draw(); save('📅 جُدول'); };
      box.querySelectorAll('[data-bd]').forEach(b=>b.onclick=()=>{ c.bc=c.bc.filter(x=>x.id!==b.dataset.bd); draw(); save('🗑️ أُلغي'); });
    };
    draw(); });
}

/* 🔤 بلاغات الترجمة: منفصلة عن مشكلات التطبيق — رأي المعلم الذكي اقتراح فقط، والقرار للإدارة */
function trRender(box){ box.innerHTML='<div class="center small">⏳ جارٍ التحميل…</div>';
  Promise.all([adminPost({op:'trlist'}).catch(()=>null),adminPost({op:'wfixes'}).catch(()=>null)]).then(([R,W])=>{
    if(!(R&&R.ok)){ box.innerHTML='<div class="card center small">حدّث كود السيرفر إلى الإصدار 7.0.7 أولًا.</div>'; return; }
    const P=(R.list||[]).filter(x=>x.st==='new').reverse(), A=((W&&W.list)||[]).filter(x=>x.src==='ai'), V={yes:'✅ المتعلّم محق',part:'🟡 محق جزئيًا',no:'❌ الترجمة الحالية صحيحة'};
    box.innerHTML=`<div class="why">بلاغات المتعلمين عن ترجمة الكلمات. لا يتغيّر شيء عند المستخدمين إلا بعد قرارك، ويصلهم التصحيح خلال ساعات دون تحديث التطبيق.</div>`
    +(P.length?P.map(x=>`<div class="card" data-tr="${esc(x.id)}"><div class="rowsb"><b class="pt" dir="ltr" style="font-size:1.15rem">${esc(x.p)}</b><span class="small">${new Date(x.ts).toLocaleDateString('ar-EG')}</span></div>
      <div class="small">الترجمة الحالية: <b>${esc(x.m)}</b>${x.r?' · '+esc(x.r):''}</div>
      <div style="margin:6px 0">👤 <b>${esc(x.n||x.e||'متعلم')}:</b> «${esc(x.sug)}»</div>
      ${x.ai?`<div class="small" style="background:var(--bg);border-radius:10px;padding:8px;line-height:1.8">🤖 <b>${V[x.ai.v]||''}</b><br>${esc(x.ai.why||'')}${x.ai.m?`<br>💡 المقترح: <b>${esc(x.ai.m)}</b>${x.ai.r?' · '+esc(x.ai.r):''}`:''}</div>`:'<div class="small">🤖 لم يتوفر رأي المعلم الذكي لهذا البلاغ.</div>'}
      <div class="row2" style="margin-top:8px">${x.ai&&x.ai.m?'<button class="btn" data-ta="ok">✅ اعتمد</button>':''}<button class="btn sec" data-ta="edit">✏️ عدّل</button><button class="btn sec" data-ta="no">❌ ارفض</button></div></div>`).join(''):'<div class="card center small">لا توجد بلاغات جديدة.</div>')
    +(A.length?`<div class="card"><b>🤖 تصحيحات طبّقها المعلم الذكي تلقائيًا في الإصدارات السابقة (${A.length})</b><div class="small">راجعها، وأعد غير الصحيح منها إلى الترجمة الأصلية.</div>${A.map(x=>`<div class="rowsb" style="margin-top:6px;border-top:1px solid var(--line);padding-top:6px"><span><b class="pt" dir="ltr">${esc(x.p)}</b> = ${esc(x.m)}</span><button class="link" data-wd="${esc(x.p)}">↩️ أعدها</button></div>`).join('')}</div>`:'');
    box.querySelectorAll('[data-ta]').forEach(b=>b.onclick=async()=>{ const c=b.closest('[data-tr]'), id=c.dataset.tr, x=P.find(y=>y.id===id), act=b.dataset.ta; let body={op:'trset',id,act};
      if(act==='edit'){ const m=await askText('المعنى الصحيح بالعربي',(x.ai&&x.ai.m)||x.m); if(!m) return; const r=await askText('النطق بالحروف العربية',(x.ai&&x.ai.r)||x.r||''); body.m=m; body.r=r||''; }
      c.querySelectorAll('button').forEach(z=>z.disabled=true); const r=await adminPost(body).catch(()=>null);
      if(!(r&&r.ok)){ toastMini('تعذّر'); c.querySelectorAll('button').forEach(z=>z.disabled=false); return; }
      if(r.m) try{ wfxSaveLocal({p:r.p,m:r.m,r:r.r,src:'admin'}); }catch(e){}
      toastMini(act==='no'?'❌ رُفض البلاغ':'✅ صُحّحت الترجمة لكل المستخدمين'); trRender(box); });
    box.querySelectorAll('[data-wd]').forEach(b=>b.onclick=async()=>{ b.disabled=true; const r=await adminPost({op:'wfixdel',p:b.dataset.wd}).catch(()=>null); if(!(r&&r.ok)){ toastMini('تعذّر'); b.disabled=false; return; } try{ wfxSaveLocal({p:b.dataset.wd,del:1}); }catch(e){} toastMini('↩️ عادت الترجمة الأصلية'); trRender(box); });
  }); }
