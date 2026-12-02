/* ui-me.js — حسابي وتحديد المستوى والقاموس (جزء من app.js سابقًا) */
/* ================= ME ================= */
function chart7(){ const p=curP(), t=todayN(); const arr=[...Array(7)].map((_,i)=>{ const k=t-6+i; return (p.days[k]||{a:0}).a; }); const mx=Math.max(p.goal||30,...arr); const dn=['ح','ن','ث','ر','خ','ج','س']; return `<div class="chart">${arr.map((v,i)=>{ const dd=new Date(Date.now()-(6-i)*864e5); return `<div class="cb"><span class="cv">${v||''}</span><i style="height:${Math.max(4,v/mx*100)}%;${v>=(p.goal||30)?'background:var(--green)':''}"></i><span class="cd">${dn[dd.getDay()]}</span></div>`; }).join('')}</div>`; }
function mePage(){
  const p=curP(), s=STATE.settings, bs=badges(), got=bs.filter(b=>b[3]), nP=Object.keys(STATE.profiles).length;
  const bOrd=got.concat(bs.filter(b=>!b[3])), bHtml=([i,t,d,ok])=>`<div class="bdg ${ok?'':'off'}"><span>${i}</span><b>${t}</b><small>${d}</small></div>`;
  const grp=(id,t,body)=>`<details class="setg" ${sessionStorage.getItem('ptSetG')===id?'open':''} data-g="${id}"><summary>${t}</summary>${body}</details>`;
  shell('me','حسابي',`
  <div class="card prof"><div class="av big">${esc(displayName().slice(0,2))}</div><div style="flex:1"><b class="pn">${esc(displayName())}</b><div class="small">${LVR[levelOf(Math.max(0,maxDone()))][2]} · ⭐ ${p.xp||0} نقطة</div></div><button class="pchip" id="ren" title="غيّر الاسم">✏️</button><button class="pchip" id="who" title="من يدرس؟">👥${nP>1?' '+nP:''}</button></div>
  <div class="statg st4"><div class="card st"><b>${wordsLearned()}</b><span>كلمة</span></div><div class="card st"><b>${accOf()}%</b><span>الدقة</span></div><div class="card st"><b>${Math.max(bestStreak(),streakOf())}</b><span>أطول سلسلة 🔥</span></div><div class="card st"><b>${minTxt(weekSec(p))}</b><span>هذا الأسبوع</span></div></div>
  <div class="small center" style="margin:-4px 0 10px;opacity:.75">الإجمالي: ${p.stats.a||0} إجابة · ${minTxt(p.tsec)} مذاكرة</div>
  <div class="card"><b>📊 آخر 7 أيام</b>${chart7()}</div>
  <div class="card"><div class="rowsb"><b>🏅 الأوسمة (${got.length}/${bs.length})</b>${bs.length>6?'<button class="link" id="bAll">عرض الكل</button>':''}</div><div class="badges" id="bBox">${bOrd.slice(0,6).map(bHtml).join('')}</div></div>
  <div class="card"><details class="setg pbcoll"><summary><b>🎓 الشهادات</b></summary>${LVR.map(([a,b,n,c],i)=>{ const dn=Object.keys(p.done).map(Number).filter(x=>x>=a&&x<=b).length; return `<div class="certrow"><span>${n} ${c}</span>${(typeof trOwnerSafe==='function'&&trOwnerSafe()&&!(levelComplete(i)&&examPassed('l',i)))?`<button class="pchip" data-cert="${i}">👁️ شكل الشهادة</button>`:levelComplete(i)?(examPassed('l',i)?`<button class="pchip on" data-cert="${i}">استخرج الشهادة</button>`:`<button class="pchip" onclick="location.hash='exams'">📝 اختبار ${n}</button>`):`<span class="small">${dn}/${b-a+1} وحدة</span>`}</div>`; }).join('')}<div id="certOut"></div></details></div>
  <div class="card"><details class="setg pbcoll"><summary><b>⚙️ الإعدادات</b></summary>
   ${grp('learn','🎯 التعلّم',`<div class="set"><span>الهدف اليومي</span><div class="segs">${[15,30,50].map(v=>`<button class="pchip ${p.goal===v?'on':''}" data-goal="${v}">${v}</button>`).join('')}</div></div>
    ${IS_APP&&AndroidApp.setReminder&&!AndroidApp.setNotifQ?`<div class="set"><span>${AndroidApp.setNotifQ?'🔔 رسائل المعلمين':'⏰ تذكير يومي'}</span><div class="segs"><button class="pchip ${s.remind?'on':''}" id="remOn">${s.remind?(AndroidApp.setNotifQ?'تعمل ✅':('الساعة '+s.remindH+':'+String(s.remindM).padStart(2,'0'))):'مغلق'}</button></div></div>`:''}
    <div class="set"><span>🖼️ صور الكلمات</span><div class="segs"><button class="pchip ${!p.noImg?'on':''}" data-wimg="1">تظهر</button><button class="pchip ${p.noImg?'on':''}" data-wimg="0">مخفية</button></div></div>`)}
   ${grp('sound','🔊 الصوت',`<div class="set"><span>🐢 سرعة الصوت</span><div class="segs"><button class="pchip ${s.rate==='normal'?'on':''}" data-rate="normal">متوسط</button><button class="pchip ${s.rate==='slow'?'on':''}" data-rate="slow">بطيء</button></div></div>
    <div class="set"><span>🎉 الاحتفالات</span><div class="segs">${[['full','كاملة'],['lite','خفيفة'],['off','مقفولة']].map(([k,t])=>`<button class="pchip ${(s.fx||'full')===k?'on':''}" data-fxm="${k}">${t}</button>`).join('')}</div></div>
    <div class="set"><span>🧑‍🏫 المعلمون على الأسئلة</span><div class="segs"><button class="pchip ${s.chars!==false?'on':''}" data-chs="1">تظهر</button><button class="pchip ${s.chars===false?'on':''}" data-chs="0">مخفية</button></div></div>
    <div class="set"><span>🔔 أصوات التشجيع</span><div class="segs"><button class="pchip ${s.sfx?'on':''}" data-sfx="1">تعمل</button><button class="pchip ${!s.sfx?'on':''}" data-sfx="0">مغلقة</button></div></div>
    <div class="set"><span>🎙️ مصدر الصوت</span><span class="small">${voiceSource()==='google'?'صوت جوجل':'صوت مسجّل'}</span></div>`)}
   ${grp('look','🎨 الشكل',`<div class="set"><span>🔤 حجم الخط</span><div class="segs">${[[0.9,'صغير'],[1,'متوسط'],[1.15,'كبير']].map(([v,l])=>`<button class="pchip ${s.font===v?'on':''}" data-font="${v}">${l}</button>`).join('')}</div></div>
    <div class="set"><span>🌙 الوضع</span><div class="segs">${[['auto','تلقائي'],['light','فاتح'],['dark','غامق']].map(([v,l])=>`<button class="pchip ${s.theme===v?'on':''}" data-theme="${v}">${l}</button>`).join('')}</div></div>
    ${IS_APP&&AndroidApp.setIcon?`<div class="set"><span>🦜 أيقونة متفاعلة</span><div class="segs"><button class="pchip ${s.icon!==false?'on':''}" id="icOn">${s.icon!==false?'تعمل':'مغلقة'}</button></div></div>`:''}`)}
   ${IS_APP?grp('ai','🤖 المعلم الذكي',`<div class="set"><span>🔑 مفتاح Gemini الخاص</span><div class="segs"><button class="pchip ${gemUserKey()?'on':''}" id="gemK">${gemUserKey()?'✅ ••••'+esc(gemUserKey().slice(-4)):'➕ أضف'}</button></div></div><div class="small">بمفتاحك تسأل المعلم بلا حد يومي. <a href="#gemkey">📸 الطريقة بالصور</a></div>`):''}
  </details></div>
  <div class="card mlist">
   <button class="rowcard" id="backupShortcut"><span class="rc-i">🛡️</span><span class="rc-t"><b>حفظ التقدّم</b><small>${typeof saveStatus==='function'?saveStatus():'على حسابك أو موبايلك'}</small></span><span class="arr">‹</span></button>
   ${(typeof accGet==='function'&&accGet())?`<button class="rowcard" id="chPw"><span class="rc-i">🔑</span><span class="rc-t"><b>تغيير كلمة السر</b><small class="pb-email" dir="ltr" lang="en">${esc((accGet()||{}).e||'')}</small></span><span class="arr">‹</span></button><button class="rowcard" id="chEm"><span class="rc-i">📧</span><span class="rc-t"><b>نقل حسابي إلى إيميل آخر</b><small>بكل تقدّمك</small></span><span class="arr">‹</span></button>`:''}
   ${(typeof accGet==='function'&&accGet())?`<button class="rowcard" id="logOut"><span class="rc-i">🚪</span><span class="rc-t"><b>تسجيل الخروج</b><small>تقدمك يبقى محفوظًا على هذا الجهاز</small></span><span class="arr">‹</span></button>`:''}
   <button class="rowcard" id="contact"><span class="rc-i">🎧</span><span class="rc-t"><b>الدعم والمساعدة</b><small>اقتراح، تعديل، رأي، أو مشكلة — تصل إلى PortuBora مباشرة</small></span><span class="arr">‹</span></button>
  </div>
  <div class="sig appinfo" id="sigx"><b dir="ltr">PortuBora 🇧🇷</b><div>الإصدار <span dir="ltr">${typeof APP_VER!=='undefined'?APP_VER:''}</span></div><div>برمجة: <b class="dotco" dir="ltr">DOT</b> للبرمجيات التفاعلية</div></div>`);
  document.querySelectorAll('details.setg').forEach(d=>d.addEventListener('toggle',()=>{ if(d.open){ sessionStorage.setItem('ptSetG',d.dataset.g); document.querySelectorAll('details.setg').forEach(x=>{ if(x!==d) x.open=false; }); } }));
  { const ba=$('#bAll'); if(ba) ba.onclick=()=>{ $('#bBox').innerHTML=bOrd.map(bHtml).join(''); ba.remove(); }; }
  $('#who').onclick=()=>whoSheet();
  $('#contact').onclick=()=>contactBox();
  $('#backupShortcut').onclick=()=>go('backup');
  { let tc=0,tt=0; const sg=$('#sigx b'); if(sg) sg.onclick=()=>{ const n=Date.now(); tc=(n-tt<1500)?tc+1:1; tt=n; if(tc>=5){ tc=0; go('admin'); } }; }
  $('#ren').onclick=async()=>{ const n=await askText('اسمك', p.name==='أنا'?'':p.name); if(!n) return; p.name=n.slice(0,30); persist(); mePage(); };
  document.querySelectorAll('[data-goal]').forEach(b=>b.onclick=()=>{ p.goal=+b.dataset.goal; persist(); mePage(); });
  document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{ s.rate=b.dataset.rate; persist(); mePage(); speak('Olá, tudo bem?'); });
  document.querySelectorAll('[data-font]').forEach(b=>b.onclick=()=>{ s.font=+b.dataset.font; persist(); applySettings(); mePage(); });
  document.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{ s.theme=b.dataset.theme; persist(); applySettings(); mePage(); });
  { const gk=$('#gemK'); if(gk) gk.onclick=()=>go('gemkey'); }
  document.querySelectorAll('[data-wimg]').forEach(b=>b.onclick=()=>{ p.noImg=b.dataset.wimg==='0'; persist(); mePage(); });
  { const c=$('#chPw'); if(c) c.onclick=()=>accChangePw(); const ce=$('#chEm'); if(ce) ce.onclick=()=>accChangeEmail(); const lo=$('#logOut'); if(lo) lo.onclick=()=>accLogout(); } try{ csBind(); }catch(e){}
  document.querySelectorAll('[data-sfx]').forEach(b=>b.onclick=()=>{ s.sfx=b.dataset.sfx==='1'; persist(); mePage(); });
  document.querySelectorAll('[data-fxm]').forEach(b=>b.onclick=()=>{ s.fx=b.dataset.fxm; persist(); mePage(); if(s.fx!=='off') try{ fxCorrect(s.fx==='full'?6:2); setTimeout(()=>comboBadge(0),1500); }catch(e){} });
  document.querySelectorAll('[data-chs]').forEach(b=>b.onclick=()=>{ s.chars=b.dataset.chs==='1'; persist(); mePage(); });
  { const ib=$('#icOn'); if(ib) ib.onclick=()=>{ s.icon=s.icon===false; persist(); iconSync(true); mePage(); }; }
  const rb=$('#remOn'); if(rb) rb.onclick=async()=>{ if(s.remind){ s.remind=false; try{AndroidApp.setReminder(-1,0)}catch(e){} persist(); try{ nqSync(); }catch(e){} return mePage(); }
    if(AndroidApp.setNotifQ){ s.remind=true; try{ AndroidApp.setReminder(20,0); }catch(e){} persist(); try{ nqSync(); }catch(e){} toastMini('🔔 سيراسلك المعلمون حسب نشاطك — ولا رسائل من 11 مساءً حتى 9 صباحًا'); return mePage(); } const t=await askText('موعد التذكير اليومي (ساعة:دقيقة)', '20:00', '20:00'); if(!t) return; const m=/^(\d{1,2})[:.](\d{2})$/.exec(t.trim()); if(!m||+m[1]>23||+m[2]>59) return; s.remind=true; s.remindH=+m[1]; s.remindM=+m[2]; try{ AndroidApp.setReminder(s.remindH,s.remindM); }catch(e){} persist(); mePage(); };
  document.querySelectorAll('[data-cert]').forEach(b=>b.onclick=()=>makeCert(+b.dataset.cert));
}
/* 👥 من يدرس على هذا الجهاز: تبديل/إضافة/تسمية/حذف */
function whoSheet(){ const m=document.createElement('div'); m.className='modal'; const nP=Object.keys(STATE.profiles).length;
  m.innerHTML=`<div class="mbox"><b>👥 من يدرس على هذا الجهاز؟</b><div class="small" style="margin:4px 0 8px">لكل شخص تقدمه الخاص. اضغط على الاسم للتبديل.</div>
   <div class="pchips">${Object.entries(STATE.profiles).map(([id,pp])=>`<button class="pchip ${id===STATE.active?'on':''}" data-pid="${id}">${esc(pp.name==='أنا'?'أنا':pp.name)}</button>`).join('')}<button class="pchip" id="addP">➕ شخص جديد</button></div>
   <div class="row2" style="margin-top:10px"><button class="btn sec" id="renP">✏️ غيّر الاسم</button><button class="btn sec" id="delP" ${nP<2?'disabled':''}>🗑️ احذف الشخص</button></div>
   <button class="link" data-x style="display:block;margin:10px auto 0">إغلاق</button></div>`;
  document.body.appendChild(m); const done=()=>{ m.remove(); mePage(); };
  m.querySelector('[data-x]').onclick=()=>m.remove();
  m.querySelectorAll('[data-pid]').forEach(b=>b.onclick=()=>{ useProfile(b.dataset.pid); persist(); done(); });
  m.querySelector('#addP').onclick=async()=>{ const n=await askText('اسم الشخص الجديد',''); if(!n) return; const id='p'+Date.now().toString(36); STATE.profiles[id]=newProfile(n.slice(0,30)); useProfile(id); persist(); done(); };
  m.querySelector('#renP').onclick=async()=>{ const n=await askText('الاسم الجديد', curP().name==='أنا'?'':curP().name); if(!n) return; curP().name=n.slice(0,30); persist(); done(); };
  m.querySelector('#delP').onclick=async()=>{ const ids=Object.keys(STATE.profiles); if(ids.length<2) return; if(!(await confirmBox(`هل أنت متأكد أنك تريد حذف «${esc(displayName())}»؟<br><b>كل تقدمه سيُمسح ولن يعود.</b>`))) return; delete STATE.profiles[STATE.active]; useProfile(Object.keys(STATE.profiles)[0]); persist(); done(); };
}

/* ================= PLACEMENT ================= */
function placementPage(){
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🎯 تحديد المستوى</div></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go(STATE.onboarded?'tools':'welcome');
  const qs=[];LVR.forEach(([a,b],li)=>{
    const candidates=[];const seen=new Set();
    for(let n=a;n<=b;n++)getDay(n).quiz.forEach(q=>{
      if(q.say||q.speak||q.match)return;
      const signature=q.key||JSON.stringify([q.q,q.ans,q.a,q.c]);
      if(!seen.has(signature)){seen.add(signature);candidates.push({...q,lv:li,key:null,noSrs:1});}
    });
    qs.push(...shuffle(candidates).slice(0,6));
  });
  const box=$('#stp');
  if(qs.length!==24){box.innerHTML='<p class="warn">لا تتوفر أسئلة كافية لاختبار تحديد المستوى حاليًا.</p>';return;}
  box.innerHTML=`<div class="center"><div class="bigemo">🎯</div><h2>اختبار تحديد المستوى</h2><p>24 سؤالًا، 6 لكل مستوى من الأربعة. النتيجة تقديرية لتحديد نقطة البداية، ولا تمنح نقاطًا أو تنهي دروسًا.</p><button class="btn wide" id="pgo">ابدأ التقييم</button></div>`;
  $('#pgo').onclick=()=>{
    const sc=[0,0,0,0],answered=[0,0,0,0];
    player(box,qs,{record:false,xp:0,idk:true,onAnswer:(q,ok)=>{answered[q.lv]++;if(ok)sc[q.lv]++;},onDone:()=>{
      let li=sc.findIndex((x,i)=>x<5||answered[i]<6);if(li<0)li=3;
      const start=LVR[li][0],p=curP();
      p.placement={scores:sc.slice(),answered:answered.slice(),start,at:Date.now()};
      STATE.onboarded=true;persist();
      box.innerHTML=`<div class="center"><div class="bigemo">📊</div><h2>نتيجة تحديد المستوى</h2>${LVR.slice(0,sc.length).map(([a,b,n,c],i)=>`<div class="certrow"><span>${n} ${c}</span><b>${sc[i]}/${answered[i]} ${sc[i]>=5&&answered[i]===6?'✅':''}</b></div>`).join('')}<p>نقترح البدء من <b>الدرس ${start}</b> — ${LVR[li][2]}.</p><p class="small">هذه نتيجة تشخيصية وليست شهادة إتقان. لم تُعلَّم أي دروس سابقة كمكتملة، ولم تتغير نقاطك أو مراحل مراجعتك.</p><button class="btn wide" id="ps">ابدأ من الدرس ${start}</button><button class="btn sec wide" id="p0" style="margin-top:8px">ابدأ من أول درس</button></div>`;
      $('#ps').onclick=()=>{ if(typeof ncPlace==='function') ncPlace(start); go('lesson-'+start); };$('#p0').onclick=()=>{ curP().ncAskPl=0; persist(); go('lesson-0'); };
    }});
  };
}

/* ================= DICT ================= */
function dictPage(){
  buildDict();
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">📖 القاموس</div></div><div class="stp"><input class="wi" id="dIn" dir="auto" placeholder="ابحث بالعربية أو بالبرتغالية…"><div class="small" style="margin:6px 0">${DICT.length} كلمة وجملة من ${LAST+1} وحدة</div><div id="dOut" class="words"></div></div>`,{full:true});
  $('#lsX').onclick=()=>history.length>1?history.back():go('home');
  const inp=$('#dIn'), out=$('#dOut');
  const run=()=>{ const q=inp.value.trim(); if(q.length<2){ out.innerHTML=''; return; } const qp=normPt(q), qa=normAr(q);
    const res=DICT.filter(e=>e.np.includes(qp)||e.nm.includes(qa)).sort((a,b)=>a.p.length-b.p.length).slice(0,60);
    if(res.length) needAudio(Math.max(...res.map(e=>e.n)));
    out.innerHTML=res.length?res.map(e=>`<div class="w"><button class="say" data-say="${esc(WA(e.p))}">🔊</button>${wimg(e.p)}<div class="txt"><div class="p pt">${esc(WA(e.p))}</div><div class="r">${esc(e.r)}</div><div class="m">${esc(e.m)}</div></div><a class="lk" href="#lesson-${e.n}">د${e.n}</a></div>`).join(''):'<p class="small">لا توجد نتائج.</p>'; };
  let tm; inp.addEventListener('input',()=>{ clearTimeout(tm); tm=setTimeout(run,200); }); inp.focus();
}
