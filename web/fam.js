/* fam.js — 👨‍👩‍👧 وضع العائلة: دعوة بلينك أو بالإيميل، والانضمام بموافقة الفرد نفسه */
function famAcc(){ const a=typeof accGet==='function'?accGet():null; return a&&a.e&&a.pk?a:null; }
async function famCall(op,x){ const a=famAcc(); if(!a) throw {code:'noacc'}; const r=await accPost(Object.assign({op,e:a.e,pk:a.pk},x||{})); if(r&&r.ok){ try{ localStorage.setItem('ptFam',JSON.stringify({t:Date.now(),fam:r.fam?{id:r.fam.id,n:r.fam.n}:null,inv:r.invites||[]})); }catch(e){} } return r; }
function famCnt(n){ return n===1?'فرد واحد':n===2?'فردان':n<=10?n+' أفراد':n+' فردًا'; }
function famLink(fid){ return 'https://portubora.github.io/f/?f='+encodeURIComponent(fid); }
function famErr(c){ return ({busy:'هذا الشخص في عائلة أخرى بالفعل.',owner:'هذا متاح لصاحب العائلة فقط.',nofam:'هذه العائلة لم تعد موجودة.',full:'العائلة ممتلئة (12 فردًا).',bad:'الإيميل غير صحيح.',auth:'سجّل الدخول بحسابك أولًا.',noacc:'تحتاج حسابًا في البرنامج أولًا.'})[c]||'تعذّر الاتصال. حاول مرة أخرى.'; }
/* صفحة العائلة الواحدة: تبويب أونلاين (كل واحد بموبايله) وتبويب نفس الجهاز */
function famTabs(box,a){ try{ const b=document.createElement('div'); b.className='seg'; b.innerHTML=`<button data-ft="fam" class="${a==='fam'?'on':''}">📱 كل واحد بموبايله</button><button data-ft="board" class="${a==='board'?'on':''}">👥 على نفس الجهاز</button>`; box.parentNode.insertBefore(b,box); b.querySelectorAll('[data-ft]').forEach(x=>x.onclick=()=>{ if(x.dataset.ft!==a) go(x.dataset.ft); }); }catch(e){} }
async function famPage(){ const box=subPage('👨‍👩‍👧 العائلة','tools'); famTabs(box,'fam');
  if(!famAcc()){ famLoginForm(box,()=>famPage()); return; }
  box.innerHTML='<div class="center small" style="padding:30px">⏳…</div>'; let r; try{ r=await famCall('fget'); }catch(e){ r=null; } if(!r||!r.ok){ box.innerHTML=`<div class="card center">${famErr(r&&r.err)}</div>`; return; }
  const F=r.fam, inv=r.invites||[], me=(famAcc().e||'').toLowerCase();
  const invH=inv.map(i=>`<div class="card"><b>📩 ${esc(i.n)} تدعوك للانضمام</b><div class="row2" style="margin-top:6px"><button class="btn" data-fj="${esc(i.fid)}">✅ انضم</button><button class="btn sec" data-fd="${esc(i.fid)}">لا، شكرًا</button></div></div>`).join('');
  if(!F){ box.innerHTML=`<div class="why">👨‍👩‍👧 تعلّموا البرتغالية معًا: يرى كل فرد تقدّم الآخرين، وترتيبًا أسبوعيًا للعائلة، وتتحدّون بعضكم.</div>${invH}<button class="btn wide" id="fNew">👨‍👩‍👧 أنشئ عائلتي</button>`;
    $('#fNew').onclick=async()=>{ const x=await famCall('fnew').catch(()=>null); if(x&&x.ok) famPage(); else toastMini(famErr(x&&x.err)); }; }
  else { const own=F.o===me, M=F.members.slice().sort((a,b)=>b.w-a.w||b.x-a.x), md=['🥇','🥈','🥉'];
    box.innerHTML=`<div class="card"><div class="rowsb"><b>${esc(F.n)}</b><span class="small">${famCnt(F.members.length)}</span></div><div class="small">🏆 ترتيب هذا الأسبوع (يبدأ من جديد كل أسبوع)</div>
      ${M.map((m,i)=>`<div class="famrow"><span class="famk">${md[i]||(i+1)}</span><span class="famn"><b>${esc(m.n)}${m.e===me?' (أنت)':''}</b><small>${m.d} وحدة · 🔥 ${m.s} يوم · ⭐ ${m.x}</small></span><span class="famw" dir="ltr">+${m.w}</span>${own&&m.e!==me?`<button class="link" data-fk="${esc(m.e)}" title="إزالة">✕</button>`:''}</div>`).join('')}</div>
      ${own?`<div class="row2" style="margin-top:8px"><button class="btn" id="fInv">📤 ادعُ بلينك</button><button class="btn sec" id="fMail">✉️ أضف بالإيميل</button></div>${F.inv.length?`<div class="small" style="margin-top:6px">⏳ بانتظار الموافقة: ${F.inv.map(x=>`<span dir="ltr">${esc(x)}</span> <button class="link" data-fk="${esc(x)}">✕</button>`).join('، ')}</div>`:''}`:''}
      <button class="btn sec wide" id="fDuel" style="margin-top:8px">⚔️ تحدَّ العائلة (نفس الأسئلة للجميع)</button>${invH}
      <button class="link" id="fLeave" style="margin-top:10px">🚪 الخروج من العائلة</button>`;
    const iv=$('#fInv'); if(iv) iv.onclick=()=>openExt('https://wa.me/?text='+encodeURIComponent(`👨‍👩‍👧 انضم إلى ${F.n} في PortuBora، ونتعلّم البرتغالية البرازيلية معًا!\n👇 اضغط الرابط:\n${famLink(F.id)}`));
    const ml=$('#fMail'); if(ml) ml.onclick=async()=>{ const t=await askText('اكتب إيميل الفرد كما سجّل به في البرنامج','','name@gmail.com'); if(!t) return; const x=await famCall('finv',{t}).catch(()=>null); if(x&&x.ok){ toastMini('✅ ستصله الدعوة عندما يفتح البرنامج'); famPage(); } else toastMini(famErr(x&&x.err)); };
    $('#fDuel').onclick=()=>go('duel');
    $('#fLeave').onclick=async()=>{ if(!await confirmBox('تخرج من العائلة؟')) return; await famCall('fleave').catch(()=>null); famPage(); };
    box.querySelectorAll('[data-fk]').forEach(b=>b.onclick=async()=>{ if(!await confirmBox('إزالة هذا الفرد من العائلة؟')) return; const x=await famCall('fkick',{t:b.dataset.fk}).catch(()=>null); if(x&&x.ok) famPage(); else toastMini(famErr(x&&x.err)); }); }
  box.querySelectorAll('[data-fj]').forEach(b=>b.onclick=async()=>{ const x=await famCall('fjoin',{fid:b.dataset.fj}).catch(()=>null); if(x&&x.ok){ toastMini('🎉 انضممت إلى العائلة'); famPage(); } else toastMini(famErr(x&&x.err)); });
  box.querySelectorAll('[data-fd]').forEach(b=>b.onclick=async()=>{ await famCall('fdecl',{fid:b.dataset.fd}).catch(()=>null); famPage(); }); }
/* فتح لينك الدعوة: سؤال «انضم إلى عائلة …؟» */
async function famJoinPage(fid){ const box=subPage('👨‍👩‍👧 دعوة عائلة','home'); box.innerHTML='<div class="center small" style="padding:30px">⏳…</div>';
  let info=null; try{ info=await accPost({op:'finfo',fid}); }catch(e){}
  if(!info||!info.ok){ box.innerHTML=`<div class="card center">${famErr(info&&info.err)}</div>`; return; }
  if(!famAcc()){ famLoginForm(box,()=>famJoinPage(fid),esc(info.n)); return; }
  box.innerHTML=`<div class="card center"><div class="bigemo">👨‍👩‍👧</div><h2>انضم إلى ${esc(info.n)}؟</h2><p class="small">${famCnt(info.c)} ${info.c>1?'يتعلّمون':'يتعلّم'} البرتغالية معًا. سيرون تقدّمك وترى تقدّمهم.</p><div class="row2"><button class="btn" id="fY">✅ نعم، انضم</button><button class="btn sec" id="fN">لا</button></div></div>`;
  $('#fY').onclick=async()=>{ const x=await famCall('fjoin',{fid}).catch(()=>null); if(x&&x.ok){ toastMini('🎉 انضممت إلى العائلة'); go('fam'); } else toastMini(famErr(x&&x.err)); };
  $('#fN').onclick=()=>go('home'); }
/* تسجيل دخول سريع داخل صفحة العائلة (مفيد لحساب الإدارة الذي يتجاوز شاشة الحساب) */
function famLoginForm(box,done,title){
  box.innerHTML=`<div class="card"><div class="center"><div class="bigemo">👨‍👩‍👧</div>${title?`<b>${title}</b>`:''}<p class="small">وضع العائلة يعمل بحسابك في البرنامج. سجّل دخولك مرة واحدة:</p></div>
    <input class="wi" id="fE" dir="ltr" placeholder="الإيميل" autocomplete="email"><input class="wi" id="fP" type="password" dir="ltr" placeholder="كلمة السر" style="margin-top:6px">
    <div class="row2" style="margin-top:8px"><button class="btn" id="fLg">دخول</button><button class="btn sec" id="fRg">حساب جديد</button></div><div class="small center" id="fM" style="margin-top:6px"></div></div>`;
  const M=t=>$('#fM').textContent=t, val=()=>{ const e=$('#fE').value.trim().toLowerCase(), pw=$('#fP').value; if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){ M('اكتب إيميلًا صحيحًا'); return null; } if(pw.length<6){ M('كلمة السر 6 أحرف على الأقل'); return null; } return {e,pk:accPK(e,pw)}; };
  $('#fLg').onclick=async()=>{ const v=val(); if(!v) return; M('⏳…'); let r=null; try{ r=await accPost({op:'ulogin',e:v.e,pk:v.pk,dev:trDev()}); }catch(x){}
    if(!r||!r.ok){ M(r&&r.err==='auth'?'الإيميل أو كلمة السر غير صحيحة. إن لم يكن لك حساب اضغط «حساب جديد».':'تعذّر الاتصال. حاول مرة أخرى.'); return; }
    accSet({e:v.e,pk:v.pk,n:r.n,wa:r.wa,st:r.st,until:r.until,chk:Date.now(),srv:1,mc:r.mc}); done(); };
  $('#fRg').onclick=async()=>{ const v=val(); if(!v) return; const n=(curP().name&&curP().name!=='أنا')?curP().name:await askText('اكتب اسمك',''); if(!n) return; M('⏳…'); let r=null; try{ r=await accPost({op:'ureg',e:v.e,pk:v.pk,n,wa:'',dev:trDev(),ver:(typeof APP_VER!=='undefined'?APP_VER:''),prog:accProg()}); }catch(x){}
    if(!r||!r.ok){ M(r&&r.err==='exists'?'هذا الإيميل مسجّل بالفعل. اضغط «دخول».':'تعذّر الاتصال. حاول مرة أخرى.'); return; }
    accSet({e:v.e,pk:v.pk,n,wa:'',st:r.st,until:r.until,chk:Date.now(),srv:1}); done(); };
}
function famFromLink(s){ const m=/\/f\/\?f=([0-9a-f]{6,20})|fam\/([0-9a-f]{6,20})/i.exec(String(s||'')); return m?(m[1]||m[2]).toLowerCase():''; }
/* دعوة بالإيميل: نسأل السيرفر مرة كل 6 ساعات، ونعرض كارت في الرئيسية */
function famHomeCard(){ try{ const c=JSON.parse(localStorage.getItem('ptFam')||'null'); if(!c||!c.inv||!c.inv.length) return ''; const i=c.inv[0];
  return `<div class="card ncnew" id="faHome"><b>📩 ${esc(i.n)} أضافتك إلى العائلة</b><div class="small">انضم لتتعلّموا البرتغالية معًا وتروا تقدّم بعضكم.</div><div class="row2" style="margin-top:6px"><button class="btn" onclick="location.hash='fam'">عرض الدعوة</button></div></div>`; }catch(e){ return ''; } }
setTimeout(()=>{ try{ const c=JSON.parse(localStorage.getItem('ptFam')||'null'); if(famAcc()&&(!c||Date.now()-c.t>6*36e5)) famCall('fget').catch(()=>{}); }catch(e){} },6000);
