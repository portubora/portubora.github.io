/* ui-misc.js — الترحيب والشهادة والنوافذ (جزء من app.js سابقًا) */
/* ================= ONBOARDING ================= */
function welcomePage(step){
  step=step||0;
  shell('','',`<div class="onb" id="onb"></div>`,{full:true});
  const o=$('#onb'), p=curP();
  if(step===0){ o.innerHTML=`<div class="logo"><img src="logo.png" alt="" style="width:120px;height:120px;border-radius:28px;box-shadow:0 8px 20px #0003"></div><h1 dir="ltr">PortuBora 🇧🇷</h1><div class="small">بورتوبورا · <span dir="ltr">AI-Powered Learning</span></div><p class="lead">تعلّم البرتغالية البرازيلية… وتكلّم بثقة!<br>دروس تفاعلية · صوت · مراجعة ذكية</p><button class="btn wide" id="o1">هيا نبدأ</button><button class="btn sec wide" id="pbWelcomeRestore" style="margin-top:10px">🛡️ عندي نسخة سابقة — استعادة تقدمي</button>`; $('#o1').onclick=()=>welcomePage(1); $('#pbWelcomeRestore').onclick=()=>go('backup'); }
  if(step===1){ o.innerHTML=`<div class="logo">👋</div><h2>ما اسمك؟</h2><input class="wi ar" id="oName" placeholder="اسمك" value="${p.name==='أنا'?'':esc(p.name)}"><button class="btn wide" id="o2">التالي</button>`; $('#o2').onclick=()=>{ const v=$('#oName').value.trim(); if(v){ p.name=v.slice(0,30); persist(); } welcomePage(2); }; }
  if(step===2){ o.innerHTML=`<div class="logo">🎯</div><h2>هدفك اليومي</h2><div class="opts">${[[15,'☕ خفيف','5 دقائق — 15 سؤالًا'],[30,'💪 متوسط','10 دقائق — 30 سؤالًا'],[50,'🔥 جاد','20 دقيقة — 50 سؤال']].map(([v,t,d])=>`<button class="opt goalopt" data-g="${v}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>`; o.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ p.goal=+b.dataset.g; persist(); welcomePage(3); }); }
  if(step===3){ const f=(typeof NC_SEX==='function'&&NC_SEX()==='f');
    o.innerHTML=`<div class="logo"><img src="wimg/ui_louro.webp" alt="" style="width:110px;height:110px;border-radius:50%;object-fit:cover"></div><h2>🦜 أهلًا بك في PortuBora!</h2><p style="margin:4px 0 14px">${f?'هل تعرفين':'هل تعرف'} شيئًا من اللغة البرتغالية؟</p>
      <button class="opt goalopt" id="oz" style="border:2px solid var(--g,#0B6B3A)"><b>🌱 لا، ${f?'أنا مبتدئة':'أنا مبتدئ'}</b><small>${f?'ابدئي':'ابدأ'} من الدرس الأول مباشرة</small></button>
      <button class="opt goalopt" id="op"><b>📚 نعم، ${f?'أعرف':'أعرف'} بعض الكلمات</b><small>أسئلة قصيرة لنعرف من أين ${f?'تبدئين':'تبدأ'}</small></button>
      <div id="opInfo" class="card" style="display:none;text-align:start;margin-top:10px"><b>🎯 اختبار تحديد المستوى</b><p class="small" style="line-height:1.8;margin:6px 0">سنطرح عليك أسئلة قصيرة (من 3 إلى 10 دقائق) لنعرف من أين ${f?'تبدئين':'تبدأ'}. <b>هذا ليس درسًا</b>، وبعده ${f?'تبدئين':'تبدأ'} دروسك مباشرة.</p><button class="btn wide" id="opGo">ابدأ الأسئلة</button></div>
      <p class="small" style="margin-top:14px;color:#5E6B62">${f?'لا تقلقي':'لا تقلق'}، يمكنك إجراء اختبار تحديد المستوى في أي وقت من «الأدوات» ← «تحديد المستوى».</p>
      <button class="btn sec" id="oHelp" style="margin-top:6px">📖 Help</button>`;
    $('#oz').onclick=()=>{ STATE.onboarded=true; curP().ncAskPl=0; persist(); go('home'); };
    $('#op').onclick=()=>{ const i=$("#opInfo"); i.style.display="block"; i.scrollIntoView({behavior:'smooth',block:'center'}); };
    $('#opGo').onclick=()=>{ curP().ncAskPl=0; persist(); go('placement'); };
    $('#oHelp').onclick=()=>{ try{ pbGuideOpen(); }catch(e){} }; }
}

/* ================= CERTIFICATE ================= */
/* معلومات الشهادة من المنهج الجديد: متوسط امتحانات الوحدات + اختبار المستوى */
function certInfo(li,p){ p=p||curP(); const [a,b]=LVR[li]; let sum=0,n=0,placed=0, words=new Set();
  try{ const F=ncFlat(), D=ncDone(); F.forEach((l,i)=>{ if(l.ui<a||l.ui>b) return; (l.items||[]).forEach(it=>it.p&&words.add(it.p)); if(l.rev){ const r=D[i]; if(r&&r.pass){ if(r.placed) placed++; else { sum+=r.score||0; n++; } } } }); }catch(e){}
  const ex=(p.exams||{})[examKey('l',li)], lvl=ex?ex.best||0:0, unitAvg=n?Math.round(sum/n):0;
  const score=Math.round(n?(unitAvg*.6+lvl*.4):lvl), grade=score>=95?'ممتاز':score>=88?'جيد جدًا':score>=80?'جيد':'ناجح';
  let h=0; const key=(p.name||'')+'|'+li+'|'+(p.created||''); for(const ch of key) h=(h*31+ch.charCodeAt(0))>>>0;
  return {units:b-a+1, words:words.size, score, grade, unitAvg, lvl, n, placed, no:'PB-'+LVR[li][3].replace('+','P')+'-'+(h%900000+100000)}; }
async function makeCert(li){
  const p=curP(); const out=$('#certOut');
  if(!p.name||p.name==='أنا'){ const nm=await askText('اكتب اسمك كما تريده في الشهادة',''); if(!nm) return; p.name=nm.trim().slice(0,30); persist(); }
  out.innerHTML='<p class="small">جارٍ تجهيز الشهادة… 🎨</p>';
  try{ await document.fonts.load('800 70px Cairo'); await document.fonts.load('700 40px CairoL'); }catch(e){}
  const I=certInfo(li,p), F=(typeof NC_SEX==='function'&&NC_SEX()==='f'), PRV=!(levelComplete(li)&&examPassed('l',li)), when=p.certs&&p.certs[li]||Date.now(); p.certs=p.certs||{}; if(!PRV&&!p.certs[li]){ p.certs[li]=when; persist(); } if(PRV&&p.certs[li]){ delete p.certs[li]; persist(); }
  const W=1754,H=1240,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  x.fillStyle='#fbf8ef'; x.fillRect(0,0,W,H); x.strokeStyle='#0b7a45'; x.lineWidth=18; x.strokeRect(40,40,W-80,H-80); x.strokeStyle='#d4a72c'; x.lineWidth=5; x.strokeRect(78,78,W-156,H-156);
  x.fillStyle='rgba(11,122,69,.05)'; x.beginPath(); x.arc(W/2,H/2+40,330,0,7); x.fill();
  const T=(t,y,f,col,dir,xx,al)=>{ x.font=f+', CairoL, sans-serif'; x.fillStyle=col; x.textAlign=al||'center'; x.direction=dir||'rtl'; x.fillText(t,xx==null?W/2:xx,y); };
  T('PortuBora 🦜',165,'800 50px Cairo','#0b7a45','ltr');
  T('شهادة إتمام مستوى',275,'800 92px Cairo','#0b7a45'); T('Certificado de Conclusão de Nível',340,'700 38px CairoL','#1d3f8f','ltr');
  T(F?'تشهد هذه الشهادة بأن المتعلمة':'تشهد هذه الشهادة بأن المتعلم',430,'600 38px Cairo','#333');
  T(displayName(p),540,'800 86px Cairo','#0b7a45');
  T(F?'أتمّت بنجاح':'أتمّ بنجاح',620,'600 38px Cairo','#333');
  T(`${LVR[li][2]} (${LVR[li][3]}) — ${LVR[li][4]||''}`,705,'800 58px Cairo','#1d3f8f');
  T('في اللغة البرتغالية البرازيلية',770,'600 36px Cairo','#333');
  const box=(cx,lab,val)=>{ x.fillStyle='#fff'; x.strokeStyle='#e3dcc6'; x.lineWidth=3; x.beginPath(); x.roundRect(cx-170,820,340,130,22); x.fill(); x.stroke(); T(val,885,'800 50px Cairo','#0b7a45','rtl',cx); T(lab,930,'600 26px Cairo','#666','rtl',cx); };
  box(W/2+390,'الوحدات',PRV?'—':String(I.units)); box(W/2,'الكلمات والعبارات',PRV?'—':String(I.words)); box(W/2-390,'التقدير',PRV?'—':(I.score?`${I.grade} · ${I.score}%`:I.grade));
  const d=new Date(when); T(d.toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'}),1040,'600 32px Cairo','#555','rtl',W-260); T('التاريخ',1085,'600 24px Cairo','#999','rtl',W-260);
  T(PRV?'—':I.no,1040,'700 30px CairoL','#555','ltr',260); T('رقم الشهادة',1085,'600 24px Cairo','#999','rtl',260);
  x.strokeStyle='#bbb'; x.lineWidth=2; x.beginPath(); x.moveTo(W/2-200,1030); x.lineTo(W/2+200,1030); x.stroke(); T('PortuBora · DOT للبرمجيات التفاعلية',1075,'700 28px Cairo','#333');
  if(PRV){ x.save(); x.translate(W/2,H/2); x.rotate(-0.42); x.font='800 120px Cairo, sans-serif'; x.textAlign='center'; x.direction='rtl'; x.fillStyle='rgba(200,40,40,.22)'; x.fillText('نموذج معاينة',0,-20); x.font='800 64px Cairo, sans-serif'; x.fillText('غير صادرة — المستوى لم يكتمل',0,80); x.restore();
    out.innerHTML=`<img src="${c.toDataURL('image/png')}" class="certimg"><p class="small">🔓 هذا شكل الشهادة فقط (معاينة المدير). لا تُسجَّل ولا تُشارَك؛ تصدر فعليًا بعد إتمام المستوى والنجاح في اختباره.</p>`; return; }
  const lvlName=`${LVR[li][2]} (${LVR[li][3]})`;
  out.innerHTML=`<img src="${c.toDataURL('image/png')}" class="certimg"><div class="row2" style="margin-top:6px"><button class="btn" id="csh">📤 شارك الشهادة</button><button class="btn sec" id="cdl">⬇️ PDF</button></div><div class="small" id="cmsg"></div>`;
  $('#csh').onclick=()=>achSend(c, `🎓 ${displayName(p)} ${F?'أتمّت':'أتمّ'} ${lvlName} في البرتغالية البرازيلية بتقدير ${I.grade} على PortuBora 🇧🇷\n\n${typeof pbPromo==='function'?pbPromo():''}`);
  $('#cdl').onclick=async()=>{ const msg=$('#cmsg'); msg.textContent='يجهّز…';
    try{ if(!window.jspdf) await new Promise((res,rej)=>{ const s=document.createElement('script'); s.src= IS_APP?'jspdf.umd.min.js':'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload=res; s.onerror=rej; document.head.appendChild(s); });
      const pdf=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4'}); pdf.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',0,0,297,210); const name=`PortuBora-Certificado-${LVR[li][3].replace('+','plus')}.pdf`;
      if(IS_APP&&AndroidApp.saveFile){ const ok=AndroidApp.saveFile(name, pdf.output('datauristring').split(',')[1]); msg.textContent=ok?'✅ حُفظت في مجلد Download.':'لم أستطع حفظها، استخدم زر المشاركة.'; return; }
      const dl=window.claude&&claude.use? await claude.use('downloads'):null; if(!dl){ msg.textContent='التنزيل غير متاح هنا. استخدم زر المشاركة.'; return; }
      await dl.save({filename:name, data:pdf.output('blob')}); msg.textContent='✅ نُزّلت.'; }
    catch(e){ msg.textContent= e&&e.code==='declined'?'أُلغي.':'التنزيل غير متاح الآن. استخدم زر المشاركة.'; } };
  out.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ================= MODALS ================= */
function askText(title, def, ph){ return new Promise(res=>{ const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox"><b>${title}</b><input class="wi ar" placeholder="${esc(ph||'')}" value="${esc(def||'')}"><div class="row2"><button class="btn" data-ok>تمام</button><button class="btn sec" data-no>إلغاء</button></div></div>`; document.body.appendChild(m); const i=m.querySelector('input'); i.focus(); const close=v=>{ m.remove(); res(v); }; m.querySelector('[data-ok]').onclick=()=>close(i.value.trim()||null); m.querySelector('[data-no]').onclick=()=>close(null); i.onkeydown=e=>{ if(e.key==='Enter') close(i.value.trim()||null); }; }); }
function confirmBox(t){ return new Promise(res=>{ const m=document.createElement('div'); m.className='modal'; m.innerHTML=`<div class="mbox"><p>${t}</p><div class="row2"><button class="btn" data-ok>نعم</button><button class="btn sec" data-no>لا</button></div></div>`; document.body.appendChild(m); m.querySelector('[data-ok]').onclick=()=>{m.remove();res(true)}; m.querySelector('[data-no]').onclick=()=>{m.remove();res(false)}; }); }
