/* x-tools.js — الأدوات والتدريب على نقاط الضعف والموجّه الإضافي (جزء من extras.js سابقًا) */
/* ================= صفحة الأدوات ================= */
const TOOLS=[["kids","🧒","عالم الطفل","عالم للأطفال: صور وأصوات وألعاب"],["pod","🎧","بودكاست PortuBora","حلقة يومية قصيرة من كلماتك، تسمعها في أي مكان"],["celpe","🏛️","امتحان Celpe-Bras","امتحانات حقيقية سابقة وتصحيح بمعايير الامتحان"],["fam","👨‍👩‍👧","العائلة","تعلّموا معًا: من موبايلات مختلفة أو على نفس الجهاز"],["cult","🇧🇷","البرازيل في دقيقة","عادات وحياة يومية وما يهم المسلم هناك"],["lisc","🎧","الاستماع والفهم","نصوص جديدة من كلماتك على طريقة الآيلتس"],["slang","😎","العامية البرازيلية","كلام الشارع والواتساب واللهجات والتعبيرات"],["traps","🗣️","فخاخ النطق عند العرب","أصوات يخطئ فيها العرب: اسمع الفرق وانطقه"],["duel","⚔️","تحدّى صديقًا","تحدٍّ على درس أو مستوى أو كل ما تعلمته"],["notes","📌","ملاحظاتي","ملاحظاتك من المعلم مرتبة حسب الدروس"],["weak","🎯","تقوية نقاط الضعف","اختبار مخصص للكلمات والأسئلة التي تحتاج مراجعة"],["league","🏆","الدوري الأسبوعي","نافس متعلمين من كل مكان"],["placement","🎯","تحديد المستوى","نبدأ من أول المنهج ونحدّد من أين تبدأ"],["weekq","🆕","أسئلة الأسبوع","أسئلة جديدة كل أسبوع"],["challenge","⚡","تحدي اليوم","10 أسئلة جديدة كل يوم"],["exams","📝","الاختبارات","اختبار لكل وحدة ومستوى"],["dict","📖","القاموس","ابحث بالعربية أو بالبرتغالية"],["read","📰","نصوص القراءة","نصوص مناسبة لمستواك مع أسئلة"],["writing","✍️","مواضيع كتابة","اكتب والمعلم يصحح"],["play-listen","🎧","حوارات الاستماع","حوارات الدروس التي أنهيتها"],["play-shadow","🗣️","التظليل والنطق 🎙️","اسمع وكرر وقيّم نطقك"],["grammar","📐","مرجع القواعد","كل القواعد في مكان واحد"],["verbs","🔤","تصريف الأفعال","أهم 100 فعل في كل الأزمنة"],["arab","🌙","ركن العرب","كلمات أصلها عربي وأصوات صعبة علينا"],["resources","🔗","مصادر مفيدة","قنوات ومواقع برازيلية"]];
const SC_DEF=['league','weekq','challenge','exams','dict','verbs','pod'], SC_MAX=7;
function myShortcuts(){ const p=curP(); const ok=new Set(TOOLS.map(t=>t[0])); return (Array.isArray(p.shortcuts)?p.shortcuts:SC_DEF).filter(h=>ok.has(h)).slice(0,SC_MAX); }
function shortcutsHtml(){
  const sc=myShortcuts().map(h=>TOOLS.find(t=>t[0]===h));
  return `<div class="rowsb sch"><b>⚡ اختصاراتي</b><button class="pchip" id="scEdit">✏️ تعديل</button></div>
  <div class="grid3">${sc.map(([h,i,t])=>`<button class="tile" data-go="${h}">${i}<span>${t}</span></button>`).join('')}<button class="tile" data-go="tools">🧰<span>كل الأدوات</span></button></div>`;
}
function editShortcuts(done){
  let sel=myShortcuts().slice();
  const m=document.createElement('div'); m.className='modal';
  const draw=()=>{ m.innerHTML=`<div class="mbox"><b>⚡ اختر اختصاراتك (حتى ${SC_MAX})</b><div class="small" style="margin:4px 0 8px">اختصار «كل الأدوات» يبقى ظاهرًا دائمًا.</div>
    <div class="sclist">${TOOLS.map(([h,i,t])=>{ const on=sel.includes(h); return `<button class="scit ${on?'on':''}" data-sc="${h}"><span>${i}</span><b>${t}</b><i>${on?'✅':(sel.length>=SC_MAX?'🔒':'➕')}</i></button>`; }).join('')}</div>
    <div class="row2" style="margin-top:10px"><button class="btn" data-ok>حفظ (${sel.length}/${SC_MAX})</button><button class="btn sec" data-no>إلغاء</button></div><button class="link" data-def style="margin-top:6px">↩️ رجوع للاختصارات الأصلية</button></div>`;
    m.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{ const h=b.dataset.sc; if(sel.includes(h)) sel=sel.filter(x=>x!==h); else if(sel.length<SC_MAX) sel.push(h); draw(); });
    m.querySelector('[data-ok]').onclick=()=>{ curP().shortcuts=sel; persist(); m.remove(); done&&done(); };
    m.querySelector('[data-no]').onclick=()=>m.remove();
    m.querySelector('[data-def]').onclick=()=>{ sel=SC_DEF.slice(); draw(); }; };
  draw(); document.body.appendChild(m);
}
function toolsPage(){
  const p=curP();
  try{ if(typeof trOwnerSafe==='function'&&trOwnerSafe()&&!TOOLS.some(t=>t[0]==='ncadm')) TOOLS.unshift(['ncadm','📊','تقرير المتدربين وزر المشاكل','للمدير: احتياجات المتدربين، وأصعب الكلمات، ومن يرى زر 🐞']); }catch(e){}
  const it=TOOLS;
  shell('tools','الأدوات والتمارين',`<div class="why">🧰 كل أدوات التمرين الإضافية هنا. الدروس هي الأساس، وهذه الأدوات تقوّي كل مهارة: الاستماع، والكلام، والقراءة، والكتابة.</div><div class="toolgrid">${it.map(([h,i,t,s])=>`<button class="toolt" data-h="${h}"><span>${i}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>`);
  document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>go(b.dataset.h));
}

/* ================= dev11: targeted weak-points practice =================
   Select only material the learner has reached plus personally saved words.
   The original course exams, their thresholds and all audio code are unchanged. */
function weakPracticeData(limit){
  const p=curP(), t=todayN(), completed=Object.keys(p.done||{}).filter(k=>p.done[k]&&/^\d+$/.test(k)).map(Number).filter(n=>n>=0&&n<=LAST);
  const source=[];
  for(const n of completed) source.push(...poolOf(n));

  const uniq=new Map();
  for(const q of source){ if(q&&q.key&&!uniq.has(q.key)) uniq.set(q.key,q); }
  const qs=[...uniq.values()], units=new Set(), mistakes=new Set(), overdue=new Set();
  const score=q=>{
    const u=unitOf(q.key), st=(p.srs||{})[u], miss=(p.wrong||{})[q.key]||0;
    if(miss>0) mistakes.add(u);
    if(st&&st.d<=t) overdue.add(u);
    const needs=miss>0||(st&&st.d<=t)||(st&&(st.errors||0)>0&&(st.b||0)<3);
    if(needs) units.add(u);
    return needs;
  };
  const focused=qs.filter(score);
  // A new learner can still practice completed lessons even before any SRS item becomes due.
  const available=focused.length?focused:qs;
  const used=new Set(), count=Math.min(Math.max(1,limit||20),available.length);
  const chosen=priorityPick(available,count,used);
  if(chosen.length<count) chosen.push(...priorityPick(qs,count-chosen.length,used));
  return {qs:chosen, weak:units.size, mistakes:mistakes.size, due:overdue.size, available:qs.length, focused:focused.length};
}
function weakPracticePage(){
  const data=weakPracticeData(40), box=subPage('🎯 تدريب نقاط الضعف','tools');
  const renderStart=()=>{
    const info=weakPracticeData(40), doneN=Object.keys(curP().done||{}).filter(k=>curP().done[k]).length;
    box.innerHTML=`<div class="card"><h3>🎯 تقوية مخصصة لك</h3><p class="small">الأسئلة من الدروس المكتملة فقط؛ للحوار اختبار مستقل، بأولوية للأخطاء والكلمات المستحقة. يمكن أن تتكرر الكلمة بصيغ مختلفة، لكن السؤال نفسه لا يتكرر في الجلسة.</p><div class="statg"><div class="card st"><b>${info.mistakes}</b><span>كلمات أخطأت فيها</span></div><div class="card st"><b>${info.due}</b><span>كلمات مستحقة</span></div><div class="card st"><b>${doneN}</b><span>دروس مكتملة</span></div></div><p class="small">${info.focused?'سنركز على نقاط الضعف أولًا.':'لا توجد نقاط ضعف مسجلة حاليًا؛ يمكنك إجراء تدريب تثبيت.'}</p><div class="row2"><button class="btn" id="weak20" ${info.available?'':'disabled'}>ابدأ 20 سؤالًا</button><button class="btn sec" id="weak40" ${info.available?'':'disabled'}>ابدأ 40 سؤالًا</button></div></div><div id="weakQuiz"></div>`;
    [20,40].forEach(n=>{const b=$('#weak'+n);if(b)b.onclick=()=>{
      const run=weakPracticeData(n), qbox=$('#weakQuiz');
      if(!run.qs.length){qbox.innerHTML='<p class="warn">أكمل درسًا أو احفظ كلمات أولًا ليصبح لديك تدريب.</p>';return;}
      box.querySelector('.card').style.display='none';
      player(qbox,run.qs,{sessionId:'weak-'+n,xp:10,onDone:r=>{
        qbox.innerHTML=`<div class="card center"><h2>🎯 نتيجة التقوية</h2><div class="score">${r.right} / ${r.total}</div><p>كل إجابة تُحدّث مستوى المراجعة الخاص بك بشكل طبيعي.</p><button class="btn wide" id="weakAgain">جلسة تقوية جديدة</button><button class="btn sec wide" id="weakBack" style="margin-top:8px">رجوع للأدوات</button></div>`;
        $('#weakAgain').onclick=renderStart;$('#weakBack').onclick=()=>go('tools');
      }});
    };});
  };
  renderStart();
}

function extraRoute(h){
  if(h==='#backup') return PortuBoraBackup.backupPage(), true;
  if(h==='#weak') return weakPracticePage(), true;
  if(h==='#tools') return toolsPage(), true;
  if(h==='#read') return readPage(), true;
  if(h==='#exams') return examsPage(), true;
  if(h==='#grammar') return grammarPage(), true;
  { const m=/^#grammar-(\d+)$/.exec(h); if(m) return grammarPage(+m[1]), true; }
  if(h==='#verbs') return verbsPage(), true;
  if(h==='#arab') return arabPage(), true;
  if(h==='#resources') return resPage(), true;
  if(h==='#celpe') return celpePage(), true;
  if(h==='#pod') return podPage(), true;
  if(h==='#kids') return kidsPage(), true;
  if(h==='#writing') return writingPage(), true;
  if(h==='#challenge') return challengePage(), true;
  if(h==='#duel') return duelPage(), true;
  if(h==='#traps') return trapsPage(), true;
  if(h==='#lisc') return lisCorner(), true;
  if(h==='#cult') return cultPage(), true;
  if(h==='#fam') return famPage(), true;
  if(/^#fam-j-[0-9a-f]+$/.test(h)) return famJoinPage(h.slice(7)), true;
  if(/^#cult-\d+$/.test(h)) return cultPage(+h.slice(6)), true;
  if(/^#lis-u-\d+$/.test(h)) return lisUnitPage(+h.slice(7)), true;
  if(h==='#slang') return slangPage(), true;
  if(/^#slx-\d+$/.test(h)) return slxPage(h.slice(5)), true;
  if(/^#slang-/.test(h)) return slangPage(h.slice(7)), true;
  if(/^#trap-/.test(h)) return trapsPage(h.slice(6)), true;
  if(h==='#board') return boardPage(), true;
  if(h==='#admin') return adminPage(), true;
  if(h==='#league') return leaguePage(), true;
  if(h==='#weekq') return weekQPage(), true;
  if(h==='#dlgs') return dlgPage('mine'), true;
  if(h==='#gemkey') return gemKeyPage(), true;
  if(h==='#users') return usersPage(), true;
  if(h==='#mymsgs') return myMsgsPage(), true;
  if(h==='#help') return helpPage(), true;
  if(h==='#anotif') return admNotifPage(), true;
  if(h==='#bugs') return bugsPage('bug'), true;
  if(h==='#support'||h==='#sup-sug') return bugsPage('sug'), true;
  if(h==='#sup-edit') return bugsPage('edit'), true;
  if(h==='#sup-op') return bugsPage('op'), true;
  if(h==='#sup-acc') return bugsPage('acc'), true;
  if(h==='#dlgs-new') return dlgPage('new'), true;
  if(h==='#aihist') return histPage(), true;
  if(h==='#notes') return notesPage(), true;
  if(/^#lnk=/.test(h)&&typeof famFromLink==='function'){ let raw=''; try{ raw=decodeURIComponent(h.slice(5)); }catch(e){} const fid=famFromLink(raw); if(fid){ try{ history.replaceState(null,'',location.pathname+'#fam-j-'+fid); }catch(e){} return famJoinPage(fid), true; } }
  if(/^#lnk=/.test(h)){ const c=chalFromCode((()=>{ try{ return decodeURIComponent(h.slice(5)); }catch(e){ return ''; } })()); if(c){ try{ history.replaceState(null,'',location.pathname+c); }catch(e){} return friendChalPage(c), true; } return go('home'), true; }
  if(/^#chal-/.test(h)) return friendChalPage(h), true;
  return false;
}
