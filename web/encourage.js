/* ===== التشجيع: وقت المذاكرة، التقدم، الأوسمة، ملخص الأسبوع ===== */
let ACT_T=Date.now();
['pointerdown','keydown','touchstart'].forEach(e=>document.addEventListener(e,()=>{ ACT_T=Date.now(); },{passive:true,capture:true}));
setInterval(()=>{
  if(document.hidden || Date.now()-ACT_T>90000) return;   // يُحسب فقط وقت التفاعل الفعلي
  try{ const p=curP(), t=todayN(); const d=p.days[t]=p.days[t]||{a:0,c:0}; d.s=(d.s||0)+15; p.tsec=(p.tsec||0)+15;
    if(typeof LS!=='undefined' && LS && /^#lesson-/.test(location.hash)) LS.sec=(LS.sec||0)+15;
    persist(); const m=document.getElementById('todayMin'); if(m) m.textContent=minTxt(d.s); }catch(e){}
},15000);
function minTxt(s){ s=s||0; const m=Math.round(s/60); if(m<60) return m+' د'; const h=Math.floor(m/60); return h+' س'+(m%60?' '+(m%60)+' د':''); }
function weekSec(p,off){ p=p||curP(); const t=todayN()-(off||0); let s=0; for(let i=0;i<7;i++){ const d=p.days[t-i]; if(d) s+=d.s||0; } return s; }
function weekAcc(p,off){ p=p||curP(); const t=todayN()-(off||0); let a=0,c=0; for(let i=0;i<7;i++){ const d=p.days[t-i]; if(d){ a+=d.a||0; c+=d.c||0; } } return a>=20?Math.round(c/a*100):null; }
function levelProg(){
  const TOT=LVR[LVR.length-1][1]+1, p=curP(), n=Math.min(nextLesson(),TOT-1), li=levelOf(n), [a,b,name,code,sub,col]=LVR[li];
  let done=0; for(let i=a;i<=b;i++) if(p.done[i]) done++;
  const tot=b-a+1, all=Object.keys(p.done).length;
  return {li,name,code,sub,col,done,tot,pct:Math.round(done/tot*100),all,allPct:Math.min(100,Math.round(all/TOT*100))};
}
function praiseLine(){
  const p=curP(), now=weekAcc(p,0), prev=weekAcc(p,7), ws=wordsLearned(), st=streakOf();
  if(now!==null && prev!==null && now-prev>=5) return `📈 دقتك هذا الأسبوع ${now}% — أعلى بـ ${now-prev}% من الأسبوع الماضي. ممتاز!`;
  if(st>=3) return `🔥 ${st} أيام متتالية! لا تقطع السلسلة اليوم.`;
  const nx=[50,100,200,300,500,750,1000,1500,2000].find(x=>x>ws); if(nx && nx-ws<=20) return `💬 باقي ${nx-ws} كلمة فقط وتصل إلى ${nx} كلمة!`;
  if(now!==null && now>=85) return `🎯 دقتك ${now}% هذا الأسبوع — مستوى رائع.`;
  return '';
}
function progCard(){
  const p=curP(), L=levelProg(), d=p.days[todayN()]||{}, wk=weekSec(p), pr=praiseLine();
  return `<div class="card progc">
    <div class="pg-top"><div><div class="small">⏱️ وقت المذاكرة اليوم</div><b id="todayMin">${minTxt(d.s)}</b></div><div><div class="small">📅 هذا الأسبوع</div><b>${minTxt(wk)}</b></div><div><div class="small">⏳ المجموع</div><b>${minTxt(p.tsec)}</b></div></div>
    <div class="pg-lv"><div class="pg-h"><span><b style="color:${L.col}">${L.name} · ${L.code}</b> <small>${esc(L.sub)}</small></span><span class="small">${L.done}/${L.tot} درس</span></div>
      <div class="pg-bar"><i style="width:${L.pct}%;background:${L.col}"></i></div>
      <div class="pg-h small"><span>التقدم في المستوى: ${L.pct}%</span><span>الكورس كله: ${L.allPct}%</span></div></div>
    ${pr?`<div class="pg-pr">${pr}</div>`:''}</div>`;
}
/* ملخص الأسبوع: يظهر من الجمعة إلى الأحد مرة لكل أسبوع */
function weekCard(){
  const p=curP(), t=todayN(), dow=new Date().getDay(); if(!(dow===5||dow===6||dow===0)) return '';
  const wk=Math.floor((t+4)/7);
  let a=0,c=0,s=0,best=-1,bestA=0; const dn=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  for(let i=0;i<7;i++){ const d=p.days[t-i]; if(!d) continue; a+=d.a||0; c+=d.c||0; s+=d.s||0; if((d.a||0)>bestA){ bestA=d.a; best=i; } }
  if(a<10) return '';
  const days=[...Array(7)].filter((_,i)=>p.days[t-i]&&p.days[t-i].a>0).length;
  const bd=best>=0?dn[new Date(Date.now()-best*864e5).getDay()]:'';
  const acc=Math.round(c/a*100), prev=weekAcc(p,7);
  return `<div class="card wkc" id="wkc"><div class="mh"><b>📊 ملخص أسبوعك</b></div>
    <div class="wk-g"><div><b>${minTxt(s)}</b><span>مذاكرة</span></div><div><b>${a}</b><span>سؤال</span></div><div><b>${acc}%</b><span>الدقة</span></div><div><b>${days}/7</b><span>أيام</span></div></div>
    <div class="small">${bd?`🌟 أفضل يوم: <b>${bd}</b> (${bestA} سؤال). `:''}${prev!==null?(acc>=prev?`الدقة ${acc>prev?'تحسّنت بـ '+(acc-prev)+'%':'ثابتة'} مقارنة بالأسبوع الماضي 👏`:`الدقة أقل قليلًا من الأسبوع الماضي — راجع أخطاءك في «المراجعة».`):''}</div></div>`;
}
function bindWeekCard(){}
/* إعلان الأوسمة الجديدة */
function checkBadges(){
  const p=curP(); if(!p.bseen){ p.bseen=badges(p).filter(b=>b[3]).map(b=>b[1]); persist(); return []; }
  const nw=badges(p).filter(b=>b[3] && !p.bseen.includes(b[1])); if(!nw.length) return [];
  nw.forEach(b=>p.bseen.push(b[1])); try{ achPush({e:nw[0][0],t:'وسام جديد: '+nw[0][1],s:nw[0][2],th:'b'}); }catch(e){} persist();
  nw.forEach((b,k)=>setTimeout(()=>toast(`<span class="tb-i">${b[0]}</span><div><b>وسام جديد: ${esc(b[1])}</b><small>${esc(b[2])}</small></div>`),600+k*2600));
  return nw;
}
/* 🔔 التذكير اليومي: نص متجدد + لا يظهر لو حققت هدف اليوم */
function remDefault(){ if(!IS_APP||!AndroidApp.setReminder||!STATE.onboarded) return; const s=STATE.settings; if(!s.remAuto){ s.remAuto=1; if(s.remind){ persist(); return; } s.remind=true; s.remindH=20; s.remindM=0; try{ AndroidApp.setReminder(20,0); }catch(e){} persist(); } }
function remSync(){ if(!IS_APP||!AndroidApp.setRemText) return; const p=curP(), st=streakOf(p), due=Math.min(dueCount(p),dailyCap(p)), g=p.goal||30, tc=todayCount();
  if(tc>=g && !(p.goalAt>=new Date().setHours(0,0,0,0))){ p.goalAt=Date.now(); persist(); }
  const si=streakInfo(p), body=st>0?`🔥 سلسلتك ${st} يوم${si.freezeLeft?'':' (الحماية استُخدمت هذا الأسبوع)'} — لا تضيّعها! ${due?`لديك ${due} سؤال مراجعة، و`:''}دقيقتان تكفيان ⚡`:(due?`لديك ${due} سؤال مراجعة مستحق — دقيقتين فقط ⚡`:'درس صغير اليوم يقرّبك من الطلاقة 🇧🇷');
  try{ AndroidApp.setRemText('وقت البرتغالي 🇧🇷', body, String(p.goalAt||0)); }catch(e){} iconSync(); }
/* 🦜 أيقونة متفاعلة — التطبيق يسجّل الحالة فقط، والأندرويد يغيّر الأيقونة لحظة الخروج من التطبيق وكل ساعة (لا تغيير أثناء الاستخدام):
   ⭐ فرحان جدًا: أنهيت أكثر من هدف اليوم (1.5×) · 😊 فرحان: أنهيت الهدف · 💔 زعلان: تركت درسًا اليوم قبل أن تكمله
   وبعد آخر استخدام (والهدف لم يكتمل): 3 ساعات ⏰ قلقان ← يوم 💔 زعلان ← يومان 😠 غضبان ← 4 أيام 🧊 متجمّد */
function iconLvl(){ const p=curP(), mid=new Date().setHours(0,0,0,0), g=p.goal||30; let tc=0; try{ tc=todayCount(); }catch(e){}
  /* المنهج الجديد: «المطلوب» = دروس اليوم في خطة اليوم (أو إكمال الخطة كلها)، و«أكثر من المطلوب» = درس زيادة */
  let nl=0, ng=1, plan=false; try{ nl=ncToday(); ng=Math.max(1,Math.ceil(ncGoal()/5)); plan=p.ncPlanD===todayN(); }catch(e){}
  const lvl=(nl>ng||tc>=Math.max(g*1.5,g+5))?'super':(nl>=ng||plan||tc>=g||p.goalAt>=mid)?'goal':'none';
  let inc=0; try{ const o=p.ncOpenL; if(o&&o.t>=mid&&!(ncDone()||{})[o.i]) inc=1; }catch(e){}
  return lvl+'|'+inc; }
function iconSync(force){ if(!IS_APP||!AndroidApp.setIcon) return; const on=STATE.settings.icon!==false; try{ AndroidApp.setIcon(iconLvl(), on); }catch(e){} }
document.addEventListener('visibilitychange',()=>{ if(document.hidden) try{ iconSync(); }catch(e){} });
window.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{ try{ if(typeof ncPage==='function'){ const op=ncPage; ncPage=function(i){ try{ const F=ncFlat(), L=F[i]; if(L&&!L.rev&&!L.all&&!(ncDone()||{})[i]) window.__ncIconLesson=i; }catch(e){} return op.apply(this,arguments); }; } iconSync(); }catch(e){} },1500));
let REM_T=0; function remSoon(){ clearTimeout(REM_T); REM_T=setTimeout(()=>{ try{ remSync(); }catch(e){} },3000); }
function toast(html){ const t=document.createElement('div'); t.className='toastb'; t.innerHTML=html; document.body.appendChild(t); requestAnimationFrame(()=>t.classList.add('on')); try{ sfxWin(); }catch(e){} setTimeout(()=>{ t.classList.remove('on'); setTimeout(()=>t.remove(),400); },2400); t.onclick=()=>t.remove(); }
const CHEERS=['أحسنت! كل درس يقرّبك من الكلام بثقة 💪','رائع! استمر بنفس الحماس 🌟','ممتاز! البرتغالي صار أسهل عليك 👏','عمل جميل! خطوة جديدة نحو الطلاقة 🚀','برافو! Muito bem! 🇧🇷','تقدّم رائع — لا تتوقف الآن 🔥'];
function resultExtra(n,first){
  const sec=(LS&&LS.sec)||0, nw=first?wordsOf(n).length:0, L=levelProg();
  return `<div class="rx"><div class="rx-g">${sec>=60?`<div><b>${minTxt(sec)}</b><span>وقت الدرس</span></div>`:''}${nw?`<div><b>+${nw}</b><span>كلمة جديدة</span></div>`:''}<div><b>${L.pct}%</b><span>من ${L.name}</span></div></div>
    <div class="pg-bar"><i style="width:${L.pct}%;background:${L.col}"></i></div><div class="rx-c">${CHEERS[Math.floor(Math.random()*CHEERS.length)]}</div></div>`;
}
