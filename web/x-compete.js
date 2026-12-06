/* x-compete.js — التحدي والدوري وأسئلة الأسبوع (جزء من extras.js سابقًا) */
/* ================= التحدي اليومي وترتيب العيلة ================= */
function seededShuffle(a, seed){ a=[...a]; let s=seed%2147483647||1; const rnd=()=>(s=s*16807%2147483647)/2147483647; for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function seededRng(seed){ let s=Math.abs(Math.floor(seed))%2147483647||1; return ()=>(s=s*16807%2147483647)/2147483647; }
function chalSrc(upto,from){ const src=[]; for(let i=Math.max(0,from||0);i<=Math.min(upto,LAST);i++) src.push(...poolOf(i).filter(q=>!q.speak&&!q.match&&(!q.write||q.ans.split(' ').length<=3))); return src; }
/* seed = يوم×100 + رقم الجولة — كل جولة أسئلة جديدة لا تتكرر في نفس اليوم، ومتنوعة الأنواع */
function challengeQs(seed, upto, n, from){
  /* نبني الأسئلة بعشوائية ثابتة من رقم التحدي، وبدون أولويات المستخدم → صديقك يحل نفس الأسئلة بالضبط */
  const R=Math.random, saved=Object.assign({},POOL), clr=()=>Object.keys(POOL).forEach(k=>delete POOL[k]);
  Math.random=seededRng((seed||1)*31+(upto||0)*7+(from||0)*13+5); window.__chalDet=1; clr();
  try{ return challengeQs0(seed, upto, n, from); } finally{ Math.random=R; window.__chalDet=0; clr(); Object.assign(POOL,saved); }
}
function challengeQs0(seed, upto, n, from){
  const t=todayN(); upto=upto==null?Math.max(3, maxDone()):upto; seed=seed||t*100; n=n||10; from=from||0;
  const day=Math.floor(seed/100), k=seed%100, all=chalSrc(upto,from), used=new Set(); let pick=[];
  for(let r=0;r<=k;r++){ const rnd=seededRng(day*7919+r*104729+upto+from*31), sh=a=>seededShuffle(a, Math.floor(rnd()*2147483646)+1);
    let src=all.filter(q=>!used.has(q.key)); if(src.length<n) src=all; pick=mixQs(src, n, sh); pick.forEach(q=>used.add(q.key)); }
  return pick.map(q=>({...q,noSrs:1}));
}
function challengePage(){
  const box=subPage('⚡ تحدي اليوم','home'), p=curP(), t=todayN(); p.chal=p.chal||{};
  const done=p.chal[t], rd=(done&&done.r)||(done?1:0), up=Math.max(3,maxDone()), RN=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر'], rn=k=>RN[k]||('رقم '+(k+1));
  const start=k=>{ needAudio(Math.max(0,maxDone())); const t0=Date.now(), pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, challengeQs(t*100+k, up), {xp:10, onDone:r=>{ const sec=Math.round((Date.now()-t0)/1000), c=p.chal[t]||{s:r.right,sec}; c.r=Math.max(c.r||1,k+1); p.chal[t]=c; addXp(p,r.right*5); const ks=Object.keys(p.chal); if(ks.length>60) ks.sort((a,b)=>a-b).slice(0,ks.length-60).forEach(x=>delete p.chal[x]); persist(); sfxWin();
      box.innerHTML=`<div class="center result"><div class="confetti">${'<i></i>'.repeat(20)}</div><div class="bigemo">⚡</div><div class="small">التحدي ${rn(k)}</div><h1>${r.right}/10</h1><p>في ${sec} ثانية · +${r.right*5} نقطة</p><button class="btn wide" id="cnx">⚡ التحدي ${rn(k+1)} (أسئلة جديدة)</button><button class="btn sec wide" id="cf" style="margin-top:8px">⚔️ تحدّى صاحبك على نفس الأسئلة</button>${k===0?'<button class="btn sec wide" id="lb2" style="margin-top:8px">🏆 ترتيب العائلة</button>':''}</div>`;
      $('#cnx').onclick=()=>start(k+1); const l2=$('#lb2'); if(l2) l2.onclick=()=>go('board'); $('#cf').onclick=()=>shareChallenge(t*100+k, up, r.right, sec); }}); };
  box.innerHTML=`<div class="why">⚡ <b>كل يوم تحدي جديد:</b> 10 أسئلة متنوعة على ما تعلمته، وتُحسب سرعتك. بعد كل تحدي تستطيع أن تبدأ التحدي التالي بأسئلة جديدة. ترتيب العائلة يكون على التحدي الأول.</div>${done?`<div class="done-box">✅ التحدي الأول: ${done.s}/10 في ${done.sec} ثانية${rd>1?` · أنهيت ${rd} تحديات اليوم`:''}</div><button class="btn wide" id="cnx0">⚡ التحدي ${rn(rd)} (أسئلة جديدة)</button><button class="btn sec wide" id="cf0" style="margin-top:8px">⚔️ تحدّى صاحبك على التحدي الأول</button><button class="btn sec wide" id="lb" style="margin-top:8px">🏆 ترتيب العائلة</button>`:`<button class="btn wide" id="cgo">⚡ ابدأ التحدي</button>`}`;
  const lb=$('#lb'); if(lb) lb.onclick=()=>go('board'); const cf0=$('#cf0'); if(cf0) cf0.onclick=()=>shareChallenge(t*100, up, done.s, done.sec);
  const n0=$('#cnx0'); if(n0) n0.onclick=()=>start(rd); const g=$('#cgo'); if(g) g.onclick=()=>start(0);
}
/* ⚔️ تحدّى صاحبك: الرابط يحمل كل شيء (بدون سيرفر) */
const hexEnc=s=>Array.from(new TextEncoder().encode(String(s).slice(0,20))).map(b=>b.toString(16).padStart(2,'0')).join('');
const hexDec=h=>{ try{ return new TextDecoder().decode(new Uint8Array((h.match(/../g)||[]).map(x=>parseInt(x,16)))); }catch(e){ return ''; } };
function chalCode(seed,upto,score,sec,nm,from,sx){ sx=sx||(typeof NC_SEX==='function'?NC_SEX():''); return `PB-${seed}-${upto}-${score}-${sec}-${hexEnc(nm)}${from?'-'+from:''}${sx==='f'?'-f':''}`; }
function chalFromCode(t){ /* تنظيف: مسافات/أسطر/رموز خفية/علامات الواتساب، والأرقام العربية */
  t=String(t||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[‐-―−]/g,'-').replace(/[\s\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF`*_~]/g,'');
  const m=/PB-(\d+)-(\d+)-(\d+)-(\d+)-([0-9a-f]*)(?:-(\d+))?(?:-([fm]))?/i.exec(t); return m?`#chal-${m[1]}-${m[2]}-${m[3]}-${m[4]}-${m[5].toLowerCase()}${m[6]?'-'+m[6]:''}${m[7]&&m[7].toLowerCase()==='f'?'-f':''}`:null; }
/* 🔗 رابط التحدي: يفتح التطبيق مباشرة (portubora://chal/<الكود>) */
window.ptOpenLink=function(enc){ let s=''; try{ s=decodeURIComponent(String(enc||'')); }catch(e){} const fid=typeof famFromLink==='function'?famFromLink(s):''; if(fid){ setTimeout(()=>{ location.hash='fam-j-'+fid; },60); return; } const h=chalFromCode(s); if(h) setTimeout(()=>{ location.hash=h; },60); };
async function chalLink(code){ if(!code) return ''; return 'https://portubora.github.io/d/?d='+encodeURIComponent(code); /* موقع البرنامج: يفتح التطبيق مباشرة */ const u=msgUrl(); const url=u+'?duel='+encodeURIComponent(code); /* الاسكريبت محدَّث — لا داعي للسؤال (كان يتأخر فيضيع الرابط) */
  try{ if(localStorage.getItem('ptLinkCap')==='2') return url; }catch(e){}
  try{ const r=await Promise.race([fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'caps'})}).then(r=>r.json()), new Promise(res=>setTimeout(()=>res(null),4000))]);
    if(r&&r.link>=2){ try{ localStorage.setItem('ptLinkCap','2'); }catch(e){} return url; } }catch(e){}
  return ''; }
function duelScope(from,upto){ from=from||0; if(from===upto&&from>0) return 'على '+lessonLabel(from); if(from>0) return 'على الوحدات '+(from+1)+'–'+(upto+1); return ''; }
async function shareChallenge(seed, upto, score, sec, from, ch){
  let nm=curP().name; if(!nm||nm==='أنا'){ nm=await askText('اكتب اسمك (سيظهر لصاحبك في التحدي)',''); if(!nm) return; curP().name=nm.slice(0,20); persist(); }
  const code=chalCode(seed,upto,score,sec,nm,from), sc=duelScope(from,upto);
  if(!ch) try{ ch=chalTeacher(challengeQs(seed,upto,10,from)); }catch(e){ ch='yara'; }
  chalShare({kind:'new',nm,score,sec,scope:sc?sc.replace(/^على /,''):'كل ما تعلمته',code,ch});
}
/* 🔑 مفتاح Gemini الشخصي: شرح خطوة بخطوة */
function gemKeyPage(){
  const box=subPage('🔑 مفتاح Gemini الخاص بك','me'), k=gemUserKey();
  box.innerHTML=`<div class="why">المعلم الذكي مجاني بعدد محدد من الأسئلة كل يوم. إذا أردت أكثر، أنشئ مفتاحك المجاني من Google في دقيقتين، فيعمل المعلم على حصتك أنت ضمن حدود حسابك عند Google.</div>
  <div class="card"><ol style="line-height:2;padding-right:18px;margin:0">
  <li>افتح <b dir="ltr">aistudio.google.com</b> وادخل بحساب Gmail.</li><li>اضغط <b dir="ltr">Get API key</b> (في القائمة الجانبية).</li><li>اضغط <b dir="ltr">Create API key</b>، وإذا سألك اختر <b dir="ltr">Create in new project</b>.</li><li>انسخ المفتاح (يبدأ بـ <b dir="ltr">AQ.</b> أو <b dir="ltr">AIza</b>).</li><li>ارجع هنا والصقه واضغط «حفظ».</li></ol>
  <button class="btn wide" id="gkGuide" style="margin-top:8px">📸 الطريقة بالصور (5 خطوات)</button><button class="btn sec wide" id="gkOpen" style="margin-top:6px">🌐 افتح صفحة المفاتيح مباشرة</button><div class="small center" dir="ltr" style="margin-top:4px">aistudio.google.com/app/apikey</div></div>
  <div class="card"><b>مفتاحك</b><div class="small" style="margin:4px 0">${k?'✅ محفوظ: ••••'+esc(k.slice(-4)):'لا يوجد مفتاح محفوظ.'}</div><input class="inp" id="gkIn" dir="ltr" placeholder="AIza…" style="width:100%"><div class="row2"><button class="btn" id="gkSave">💾 حفظ</button>${k?'<button class="btn sec" id="gkDel">🗑️ حذف</button>':''}</div></div>`;
  $('#gkOpen').onclick=()=>openExt('https://aistudio.google.com/app/apikey'); $('#gkGuide').onclick=()=>keyGuide(0);
  $('#gkSave').onclick=()=>{ const v=$('#gkIn').value.trim(); if(!/^(AQ\.[\w.\-]{20,}|AIza[\w-]{20,})$/.test(v)){ toastMini('المفتاح يجب أن يبدأ بـ AQ. أو AIza'); return; } try{ localStorage.setItem('ptGemKey',v); }catch(e){} toastMini('✅ تم حفظ مفتاحك'); gemKeyPage(); };
  const d=$('#gkDel'); if(d) d.onclick=()=>{ try{ localStorage.removeItem('ptGemKey'); }catch(e){} gemKeyPage(); };
}
/* 📸 دليل إنشاء المفتاح بالصور */
const KG_STEPS=[['k1','افتح الرابط وادخل بحساب Gmail، ضع علامة ✓ في المربعين، ثم اضغط «يكمل».'],['k2','إذا ظهرت هذه الأسئلة، لا تختر شيئًا — اضغط «تخطّي» أسفل الشاشة.'],['k3','في صفحة «مفاتيح واجهة برمجة التطبيقات» اضغط «إنشاء مفتاح API». إذا سألك عن مشروع، اختر الموجود أو أنشئ مشروعًا جديدًا.'],['k4','ستظهر «تفاصيل مفتاح API». اضغط أيقونة النسخ بجانب المفتاح (يبدأ بـ AQ.).'],['k5','ارجع إلى PortuBora، الصق المفتاح في الخانة، واضغط «💾 حفظ». انتهى! 🎉']];
function keyGuide(i){ let m=document.querySelector('.kgmodal'); if(!m){ m=document.createElement('div'); m.className='modal kgmodal'; document.body.appendChild(m); }
  const [img,t]=KG_STEPS[i], N=KG_STEPS.length;
  m.innerHTML=`<div class="mbox" style="text-align:center;max-height:94vh;overflow:auto;padding:12px"><div class="rowsb"><b>📸 الخطوة ${i+1} من ${N}</b><button class="link" data-x style="font-size:1.2rem">✕</button></div>
    <img src="kguide/${img}.webp" alt="" style="width:100%;max-height:60vh;object-fit:contain;border-radius:14px;margin:8px 0;background:#111">
    <div style="font-weight:800;line-height:1.7;margin:4px 2px 10px">${t}</div><div style="margin-bottom:8px">${KG_STEPS.map((_,j)=>`<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 3px;background:${j===i?'#12A150':'#cfd8d3'}"></span>`).join('')}</div>
    <div class="row2">${i<N-1?`<button class="btn" data-n>التالي ←</button>`:`<button class="btn" data-x>✅ تم</button>`}${i>0?`<button class="btn sec" data-p>→ السابق</button>`:`<button class="btn sec" data-o>🌐 افتح الرابط</button>`}</div></div>`;
  m.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>m.remove()); const n=m.querySelector('[data-n]'), p=m.querySelector('[data-p]'), o=m.querySelector('[data-o]');
  if(n) n.onclick=()=>keyGuide(i+1); if(p) p.onclick=()=>keyGuide(i-1); if(o) o.onclick=()=>openExt('https://aistudio.google.com/app/apikey'); }
/* ---------- 🏆 الدوري الأسبوعي ---------- */
const LG_TIERS=[['🥉','البرونزي'],['🥈','الفضي'],['🥇','الذهبي'],['💎','الماسي']];
const LG_AV=['🦁','🐯','🦊','🐼','🐨','🐸','🦉','🦜','🐬','🐢','🦋','🐝','🌵','🌻','⚽','🚀','🎸','☕','🌴','🍉'];
function lgTs(){ const p=curP(); return (p.wtest&&p.wtest.w===lgWeek())?p.wtest.s:null; }
const LG_UPTO=[12,30,60,999];
function lgTestQs(tier){ return challengeQs((lgWeek()*10+tier)*100, Math.min(LG_UPTO[tier]||12,LAST), 20); }
function lgWx(){ const p=curP(); return (p.wxp&&p.wxp.w===lgWeek())?p.wxp.x:0; }
function lgId(){ const p=curP(); if(!p.uid){ p.uid=Date.now().toString(36)+Math.random().toString(36).slice(2,10); persist(); } return p.uid; }
let LG_T=0, LG_LAST=0;
function lgSoon(){ if(!IS_APP||!curP().lgOn||!msgUrl()) return; clearTimeout(LG_T); LG_T=setTimeout(()=>{ if(Date.now()-LG_LAST>120000) lgSync().catch(()=>{}); },15000); }
async function lgSync(){
  const p=curP(); LG_LAST=Date.now();
  const r=await fetch(msgUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'lg',uid:lgId(),name:p.lgName||'متعلم',av:p.lgAv||'🙂',xp:lgWx(),ts:lgTs()})}).then(x=>x.json());
  if(!r||!r.ok) throw {code:(r&&r.err)||'network'};
  try{ localStorage.setItem('ptLg_'+STATE.active, JSON.stringify(r)); }catch(e){}
  return r;
}
function lgCached(){ try{ return JSON.parse(localStorage.getItem('ptLg_'+STATE.active)||'null'); }catch(e){ return null; } }
function lgLeft(ends){ const ms=ends-Date.now(); if(ms<=0) return 'ينتهي الآن'; const d=Math.floor(ms/864e5), h=Math.floor(ms%864e5/36e5); return d?`باقي ${d} يوم و ${h} ساعة`:`باقي ${h} ساعة`; }
function leagueSetup(box, done){
  const p=curP(); let av=p.lgAv||LG_AV[Math.floor(Math.random()*LG_AV.length)];
  box.innerHTML=`<div class="center"><div class="bigemo">🏆</div><h2>الدوري الأسبوعي</h2><p>كل أسبوع تُوضَع في مجموعة من حوالي 30 متعلمًا. كل إجابة صحيحة تعطيك نقاطًا.<br>أول 10 يصعدون للدوري الأعلى، وآخر 5 ينزلون.</p>
  <div class="card" style="text-align:right"><b>اختر اسمًا مستعارًا</b><div class="small">لا تكتب اسمك الحقيقي. هذا الاسم فقط يظهر للآخرين.</div><input class="wi ar" id="lgn" maxlength="16" placeholder="مثال: نجم البرتغالي" value="${esc(p.lgName||'')}">
  <b style="display:block;margin-top:10px">واختر صورة</b><div class="lgav">${LG_AV.map(a=>`<button data-a="${a}" class="${a===av?'on':''}">${a}</button>`).join('')}</div></div>
  <button class="btn wide" id="lgok">ادخل الدوري</button></div>`;
  box.querySelectorAll('.lgav button').forEach(b=>b.onclick=()=>{ av=b.dataset.a; box.querySelectorAll('.lgav button').forEach(x=>x.classList.toggle('on',x===b)); });
  $('#lgok').onclick=()=>{ const n=$('#lgn').value.trim(); if(n.length<2){ toastMini('اكتب اسمًا من حرفين على الأقل'); return; } p.lgName=n.slice(0,16); p.lgAv=av; p.lgOn=1; persist(); done(); };
}
function leagueRender(box, r, err){
  const p=curP(); if(!r){ box.innerHTML=`<div class="center"><div class="bigemo">📡</div><p>${err?capFor(err):'جارٍ التحميل…'}</p>${err?'<button class="btn" id="lgre">حاول مرة أخرى</button>':''}</div>`; const b=$('#lgre'); if(b) b.onclick=()=>leagueLoad(box); return; }
  const T=LG_TIERS[r.tier]||LG_TIERS[0], L=r.list||[], n=L.length, up=r.tier<3?Math.min(10,n):0, dn=(r.tier>0&&n>=15)?5:0;
  let pv=''; if(r.prev){ const a=r.prev; try{ if(a.to>a.from && p.lgSh!==r.week){ p.lgSh=r.week; achPush({e:LG_TIERS[a.to][0],t:'صعدت للدوري '+LG_TIERS[a.to][1],s:`المركز ${a.rank} من ${a.of} الأسبوع الماضي`,th:'b'}); achShow(); } }catch(e){} pv=`<div class="card lgpv">${a.to>a.from?`🎉 صعدت إلى الدوري <b>${LG_TIERS[a.to][1]}</b>! كان ترتيبك ${a.rank} من ${a.of}`:a.to<a.from?`نزلت إلى الدوري <b>${LG_TIERS[a.to][1]}</b>. كان ترتيبك ${a.rank} من ${a.of}. هذا الأسبوع فرصتك! 💪`:`بقيت في نفس الدوري. كان ترتيبك ${a.rank} من ${a.of}`}</div>`; }
  box.innerHTML=`<div class="lghead"><div class="bigemo">${T[0]}</div><h2>الدوري ${T[1]}</h2><div class="small">⏳ ${lgLeft(r.ends)} · ${n} متعلم</div></div>${pv}
  <div class="lglist">${L.map((e,i)=>`${i===up&&up?'<div class="lgline up">⬆️ فوق هذا الخط يصعدون</div>':''}${dn&&i===n-dn?'<div class="lgline dn">⬇️ تحت هذا الخط ينزلون</div>':''}<div class="lgrow${e.me?' me':''}"><span class="lgr">${i<3?['🥇','🥈','🥉'][i]:i+1}</span><span class="lga">${esc(e.a)}</span><span class="lgn">${esc(e.n)}${e.me?' (أنت)':''}</span>${e.s!=null?`<span class="lgs">📝${e.s}/20</span>`:''}<b class="lgx">${e.x} XP</b></div>`).join('')}</div>
  ${n<2?'<p class="small center">أنت أول من دخل مجموعتك هذا الأسبوع. سينضم آخرون قريبًا.</p>':''}
  ${(()=>{ const ts=lgTs(); return `<div class="card lgtest"><b>📝 امتحان الأسبوع</b><div class="small">20 سؤالًا، نفس الأسئلة لكل من في مجموعتك. مرة واحدة في الأسبوع. كل إجابة صحيحة = 10 نقاط إضافية.</div>${ts!=null?`<div class="done-box">✅ نتيجتك: ${ts}/20</div>`:'<button class="btn wide" id="lgtest">📝 ابدأ امتحان الأسبوع</button>'}</div>`; })()}
  <button class="btn wide" id="lgplay">⚡ اجمع نقاطًا الآن</button><button class="btn sec wide" id="lgedit" style="margin-top:8px">✏️ تغيير الاسم أو الصورة</button>
  <p class="small center">النقاط تُحسب من كل إجابة صحيحة في أي درس أو تمرين. الأسبوع يبدأ يوم الاثنين.</p>`;
  $('#lgplay').onclick=()=>go('challenge'); const lt=$('#lgtest'); if(lt) lt.onclick=()=>leagueTest(box, r.tier); $('#lgedit').onclick=()=>leagueSetup(box,()=>leagueLoad(box));
}
function leagueTest(box, tier){
  const p=curP(), w=lgWeek(); if(p.wtest&&p.wtest.w===w) return; needAudio(Math.min(LG_UPTO[tier]||12,LAST)); box.innerHTML=''; const pl=document.createElement('div'); box.appendChild(pl);
  player(pl, lgTestQs(tier), {xp:10, onDone:r=>{ p.wtest={w,s:r.right}; addXp(p,r.right*10); persist(); sfxWin(); LG_LAST=0; lgSync().catch(()=>{}).finally(()=>leagueLoad(box)); }});
}
function leagueLoad(box){ const c=lgCached(); leagueRender(box, c&&c.week===lgWeek()?c:null); lgSync().then(r=>leagueRender(box,r)).catch(e=>{ if(!(c&&c.week===lgWeek())) leagueRender(box,null,(e&&e.code)||'network'); }); }
function leaguePage(){
  const box=subPage('🏆 الدوري الأسبوعي','tools');
  if(!IS_APP){ box.innerHTML=`<div class="center"><div class="bigemo">🏆</div><h2>الدوري الأسبوعي</h2><p>الدوري متاح في تطبيق الأندرويد فقط. نزّل التطبيق ونافس متعلمين من كل مكان كل أسبوع.</p></div>`; return; }
  if(!msgUrl()){ box.innerHTML='<div class="center"><p>الدوري غير مفعّل بعد.</p></div>'; return; }
  if(!curP().lgOn) leagueSetup(box,()=>leagueLoad(box)); else leagueLoad(box);
}

/* ---------- 🆕 أسئلة الأسبوع (جديدة كل أسبوع من المعلم الذكي) ---------- */
function wqBucket(){ const d=Math.max(2,maxDone()); return d<=20?d:Math.min(60,20+Math.floor((d-20)/5)); }
function wqUpto(b){ return Math.min(LAST-1, b<=20?b:20+(b-20)*5); }
const WQ_BASIC='o a os as um uma e é de do da dos das em no na nos nas eu você não sim com que me te se ao à'.split(' ');
function wqKnown(b){ const S=new Set(WQ_BASIC); for(let i=0;i<=wqUpto(b);i++) wordsOf(i).forEach(w=>w.p.toLowerCase().split(/[^a-zà-ÿ]+/).forEach(t=>t&&S.add(t))); return S; }
function wqTokOk(t,K){ if(!t||K.has(t)||K.has(t.replace(/s$/,''))) return true; if(t.length<4) return false; for(const k of K){ if(k.length<4||k[0]!==t[0]) continue; let c=0; while(c<k.length&&c<t.length&&k[c]===t[c]) c++; if(c>=Math.max(3,Math.min(t.length,k.length)-2)) return true; } return false; }
function wqFits(pt,K){ return String(pt||'').toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean).every(t=>wqTokOk(t,K)); }
let WQG={};
function wqTap(pt){ return esc(pt).replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'\-]*/g, w=>`<span class="wqw" data-w="${w}">${w}</span>`); }
function wqWords(b){ const all=[]; for(let i=0;i<=wqUpto(b);i++) all.push(...wordsOf(i).filter(w=>w.p.split(' ').length<=3)); const seen=new Set(); return all.filter(w=>{ const k=w.p.toLowerCase(); if(seen.has(k)) return false; seen.add(k); return true; }).slice(-450).map(w=>[w.p,w.m]); }
function wqBuild(raw, w, b){
  const K=wqKnown(b); raw.forEach(x=>{ if(x&&x.g&&typeof x.g==='object') Object.keys(x.g).forEach(k=>{ WQG[k.toLowerCase()]=String(x.g[k]); }); }); raw=raw.filter(x=>wqFits(x.pt,K)&&(x.t!=='c'||(x.d||[]).every(y=>wqFits(y,K)))&&(x.t!=='r'||(x.d||[]).every(y=>wqFits(y,K))));
  const out=[], rnd=seededRng(w*31+7), sh=a=>seededShuffle(a, Math.floor(rnd()*2147483646)+1), opt=(right,wr)=>{ const a=sh([right,...wr.slice(0,3)]); return {a, c:a.indexOf(right)}; };
  raw.forEach((x,i)=>{ const K=`W${w}`, pt=x.pt&&x.pt.trim();
    if(x.t==='m'){ out.push({key:K+'m'+i, q:`ما معنى الجملة؟<div class="cloze pt" dir="ltr">${wqTap(pt)}</div>`, say:pt, ...opt(x.ar,x.d)});
      const n=pt.replace(/[?!.,]/g,'').split(/\s+/).length; if(n>=3&&n<=8) out.push({key:K+'o'+i, order:1, q:'🎧🧩 اسمع ورتّب الكلمات', say:pt, ans:pt, extra:[], tr:x.ar});
      if(n>=2&&n<=6&&i%2===0) out.push({key:K+'x'+i, write:1, q:'🎧✍️ إملاء: اسمع الجملة واكتبها', say:pt, ans:pt, hint:x.ar}); }
    else if(x.t==='c'){ const re=new RegExp('(^|[^A-Za-zÀ-ÿ])('+x.ans.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=[^A-Za-zÀ-ÿ]|$)','i'), m=re.exec(pt); if(!m) return; const blank=pt.slice(0,m.index+m[1].length)+'____'+pt.slice(m.index+m[0].length);
      out.push({key:K+'c'+i, q:`🧩 أكمل الجملة بالكلمة الناقصة:<div class="cloze pt" dir="ltr">${wqTap(blank)}</div><div class="small">${esc(x.ar)}</div>`, sayAns:1, ...opt(m[2],x.d)}); }
    else if(x.t==='f') out.push({key:K+'f'+i, q:`صح أم خطأ؟ <b class="pt" style="color:var(--blue)" dir="ltr">${wqTap(pt)}</b> معناها «${esc(x.ar)}»`, say:pt, a:['✅ صح','❌ خطأ'], c:x.ok?0:1, tf:1});
    else if(x.t==='r') out.push({key:K+'r'+i, q:`«${esc(x.ar)}» بالبرتغالية؟`, sayAns:1, ...opt(pt,x.d)}); });
  if(out.length<20){ try{ out.push(...challengeQs((w*1000+b)*100, wqUpto(b), 20-out.length)); }catch(e){} }
  return out.map(q=>({...q,noSrs:1}));
}
function wqCached(){ try{ const v=JSON.parse(localStorage.getItem('ptWQ')||'null'); return v&&v.week===lgWeek()&&v.b===wqBucket()?v:null; }catch(e){ return null; } }
async function wqLoad(){
  const c=wqCached(); if(c) return c; const b=wqBucket();
  const r=await fetch(msgUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'wq',b,words:wqWords(b)})}).then(x=>x.json()).catch(()=>({ok:false,err:'network'}));
  if(!r||!r.ok) throw {code:(r&&r.err)||'network'}; const v={week:r.week,b,qs:r.qs}; try{ localStorage.setItem('ptWQ',JSON.stringify(v)); }catch(e){} return v;
}
function weekQPage(){
  const box=subPage('🆕 أسئلة الأسبوع','tools');
  if(!IS_APP){ box.innerHTML=`<div class="center"><div class="bigemo">🆕</div><h2>أسئلة الأسبوع</h2><p>أسئلة جديدة كل أسبوع متاحة في تطبيق الأندرويد.</p></div>`; return; }
  const show=v=>{ const qs=wqBuild(v.qs, v.week, v.b), p=curP(), best=(p.wqb&&p.wqb.w===v.week)?p.wqb:null;
    box.innerHTML=`<div class="center"><div class="bigemo">🆕</div><h2>أسئلة هذا الأسبوع</h2><p>${qs.length} سؤالًا على كلمات الدروس التي أنهيتها فقط، بجمل جديدة. تتجدد كل يوم اثنين ومع كل تقدّم لك.</p><div class="small">💡 اضغط على أي كلمة برتغالية في السؤال لترى معناها، أو لتضيفها لكلماتك إن كانت جديدة أو نسيتها.</div>${best?`<div class="done-box">أفضل نتيجة لك: ${best.s}/${qs.length}</div>`:''}<button class="btn wide" id="wqgo">${best?'🔁 حلّها مرة أخرى':'▶️ ابدأ'}</button></div>`;
    $('#wqgo').onclick=()=>{ box.innerHTML=''; const pl=document.createElement('div'); box.appendChild(pl);
      player(pl, shuffle(qs), {xp:10, onDone:r=>{ const o=(p.wqb&&p.wqb.w===v.week)?p.wqb.s:-1; p.wqb={w:v.week,s:Math.max(o,r.right)}; persist(); sfxWin(); show(v); }}); }; };
  const c=wqCached(); if(c) return show(c);
  box.innerHTML='<div class="center"><div class="bigemo">⏳</div><p>المعلم الذكي يجهّز أسئلة هذا الأسبوع…</p></div>';
  wqLoad().then(show).catch(e=>{ box.innerHTML=`<div class="center"><div class="bigemo">📡</div><p>${capFor((e&&e.code)||'network')}</p><button class="btn" id="wqre">حاول مرة أخرى</button></div>`; $('#wqre').onclick=weekQPage; });
}
/* كلمات جديدة يضيفها المتعلمون (لكل المستخدمين) + «نسيتها» (للمتعلم) */
let GWBY={};
function gwApply(list){ GWBY={}; (list||[]).forEach(x=>{ if(!x||!x[0]) return; const l=+x[3]||0; (GWBY[l]=GWBY[l]||[]).push({p:x[0],r:x[1]||'',m:x[2]||'',gw:1}); }); try{ for(const k in POOL) delete POOL[k]; }catch(e){} try{ DMAP=null; }catch(e){} }
try{ const c=JSON.parse(localStorage.getItem('ptGW')||'null'); if(c) gwApply(c.list); }catch(e){}
function gwFetch(){ const u=msgUrl(); if(!u) return; let c=null; try{ c=JSON.parse(localStorage.getItem('ptGW')||'null'); }catch(e){} if(c&&Date.now()-c.t<6*36e5) return;
  fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'gw'})}).then(r=>r.json()).then(r=>{ if(r&&r.ok){ try{ localStorage.setItem('ptGW',JSON.stringify({t:Date.now(),list:r.list})); }catch(e){} gwApply(r.list); } }).catch(()=>{}); }
function wqForget(w){ const b=bare(w); for(let i=0;i<=LAST;i++){ const q=poolOf(i).find(q=>q.wp&&bare(q.wp)===b&&/m\d+$/.test(q.key)); if(q){ wrong[q.key]=2; persist(); return true; } } return false; }
function wqWordBox(w){
  const bw=bare(w); let d=dmap()[bw], ph=null; if(!d){ for(let i=0;i<=LAST&&!d;i++){ const x=wordsOf(i).find(x=>bare(x.p).split(/[^a-z]+/).includes(bw)); if(x){ d=x; ph=x.p; } } }
  const g=WQG[w.toLowerCase()], m=document.createElement('div'); m.className='modal';
  m.innerHTML=`<div class="mbox"><div style="display:flex;align-items:center;gap:10px;justify-content:center"><button class="say" data-say="${esc(w)}">🔊</button><b class="pt" dir="ltr" style="font-size:1.5rem">${esc(w)}</b></div>
    <div class="center" style="margin:8px 0">${d?(ph?`${g?esc(g)+'<br>':''}<span class="small">من عبارة درستها: <b class="pt" dir="ltr">${esc(ph)}</b> = ${esc(d.m)}</span>`:`${esc(d.m)}<div class="small">${esc(d.r||'')}</div>`):(g?esc(g):'<span class="small">كلمة غير موجودة في دروسك</span>')}</div>
    ${d?`<button class="btn wide" data-f>😅 نسيتها — أضفها لـ«راجع أخطائك»</button>`:`<button class="btn wide" data-n>➕ كلمة جديدة — أضفها لكلماتي</button>`}<div class="small center" id="wqm" style="margin-top:6px"></div><button class="btn sec wide" data-x style="margin-top:8px">إغلاق</button></div>`;
  document.body.appendChild(m); const note=t=>{ m.querySelector('#wqm').textContent=t; };
  m.querySelector('[data-x]').onclick=()=>m.remove(); m.querySelector('.say').onclick=e=>{ e.stopPropagation(); speak(w); };
  const f=m.querySelector('[data-f]'); if(f) f.onclick=()=>{ if(wqForget(d.p)){ sfxOk(); note('✅ أضيفت لـ«راجع أخطائك» وستعود إليك حتى تثبت'); f.disabled=true; } else { saveSentence(d.p,d.m,d.r); note('✅ أضيفت لمراجعتك'); f.disabled=true; } };
  const n=m.querySelector('[data-n]'); if(n) n.onclick=()=>{ n.disabled=true; note('⏳ المعلم يتأكد من الكلمة…'); const ctx=(document.querySelector('.cloze,.pt')||{}).textContent||'';
    fetch(msgUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(aiAcc({op:'nw',uk:aiUk(),key:aiOwnKey(),uid:lgId(),p:w,l:Math.min(LAST,Math.max(0,maxDone()+1)),ctx}))}).then(r=>r.json()).then(r=>{
      if(!r||!r.ok){ n.disabled=false; note(r&&r.err==='notword'?'المعلم يقول إنها ليست كلمة برتغالية صحيحة.':capFor((r&&r.err)||'network')); return; }
      const x=r.w; saveSentence(x[0],x[2],x[1]); try{ const c=JSON.parse(localStorage.getItem('ptGW')||'{"t":0,"list":[]}'); if(!c.list.find(y=>y[0].toLowerCase()===x[0].toLowerCase())) c.list.push(x); localStorage.setItem('ptGW',JSON.stringify(c)); gwApply(c.list); }catch(e){}
      sfxOk(); m.querySelector('.center').innerHTML=`${esc(x[2])}<div class="small">${esc(x[1])}</div>`; note('✅ أضيفت لكلمات الدرس عند كل المتعلمين، ولمراجعتك أنت'); }).catch(()=>{ n.disabled=false; note(capFor('network')); }); };
}
document.addEventListener('click',e=>{ const s=e.target.closest&&e.target.closest('.wqw'); if(s){ e.preventDefault(); e.stopPropagation(); wqWordBox(s.dataset.w); } },true);
function friendChalPage(h){
  const m=/^#chal-(\d+)-(\d+)-(\d+)-(\d+)-([0-9a-f]*)(?:-(\d+))?(?:-([fm]))?$/.exec(h); if(!m) return go('home'); const F=m[7]==='f', ME=(typeof NC_SEX==='function'&&NC_SEX()==='f');
  const seed=+m[1], upto=Math.min(+m[2], LAST), hs=+m[3], hsec=+m[4], hn=hexDec(m[5])||'صاحبك', from=Math.min(+(m[6]||0),upto), sc=duelScope(from,upto);
  const box=subPage('⚔️ تحدٍّ من '+esc(hn),'home');
  box.innerHTML=`<div class="center"><div class="bigemo">⚔️</div><h2><b>${esc(hn)}</b> ${F?'تتحدّاك':'يتحدّاك'}${sc?' '+esc(sc):''}!</h2><p>${F?'حصلت':'حصل'} على <b>${hs}/10</b> في <b>${hsec}</b> ثانية في البرتغالي البرازيلي. نفس الأسئلة العشرة تمامًا… هل ${ME?'تستطيعين':'تستطيع'} أن ${F?'تغلبها':'تغلبه'}؟</p><button class="btn wide" id="fgo">⚡ ${ME?'اقبلي':'اقبل'} التحدي</button><div class="small" style="margin-top:10px">الكورس مجاني بالكامل 🇧🇷</div></div>`;
  $('#fgo').onclick=()=>{ needAudio(Math.min(upto,LAST)); const t0=Date.now(), pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, challengeQs(seed, upto, 10, from), {xp:10, onDone:r=>{ const sec=Math.round((Date.now()-t0)/1000), win=r.right>hs||(r.right===hs&&sec<hsec), tie=r.right===hs&&sec===hsec; sfxWin();
      box.innerHTML=`<div class="center result">${win?'<div class="confetti">'+'<i></i>'.repeat(24)+'</div>':''}<div class="bigemo">${win?'🏆':tie?'🤝':'💪'}</div><h1>${r.right}/10</h1><p>في ${sec} ثانية</p><h2>${win?'غلبت '+esc(hn)+'! 🎉':tie?'تعادل!':esc(hn)+(F?' فازت':' فاز')+' هذه المرة'}</h2>
        <button class="btn wide" id="fsend">📤 ${ME?'أرسلي':'أرسل'} النتيجة إلى ${esc(hn)} ${ME?'وتحدَّي':'وتحدَّ'}${F?'ها':'ه'}</button><button class="btn sec wide" id="fhome" style="margin-top:8px">🇧🇷 ابدأ تعلّم البرتغالي من البداية</button></div>`;
      $('#fsend').onclick=async()=>{ let nm=curP().name; if(!nm||nm==='أنا'){ nm=await askText('اكتب اسمك',''); if(!nm) return; curP().name=nm.slice(0,20); persist(); }
        const code=chalCode(seed,upto,r.right,sec,nm,from); let ch='yara'; try{ ch=chalTeacher(challengeQs(seed,upto,10,from)); }catch(e){}
        chalShare({kind:'reply',nm,score:r.right,sec,scope:sc?sc.replace(/^على /,''):'كل ما تعلمته',code,ch,opp:hn,oppScore:hs,oppSec:hsec,win,tie}); };
      $('#fhome').onclick=()=>go('home'); }}); };
}
function chalStreak(p){ let s=0, t=todayN(); const c=p.chal||{}; if(!c[t]) t--; while(c[t]){ s++; t--; } return s; }
function weekXp(p){ let s=0; const t=todayN(); for(let i=0;i<7;i++){ const d=p.days&&p.days[t-i]; if(d) s+=d.c||0; } return s; }
function boardPage(){
  const box=subPage('👨‍👩‍👧 العائلة','tools'), t=todayN(); if(typeof famTabs==='function') famTabs(box,'board');
  const ps=Object.entries(STATE.profiles).map(([id,p])=>({id,p,name:p.name==='أنا'?'أنا':p.name,today:p.chal&&p.chal[t],week:weekXp(p)}));
  const today=ps.filter(x=>x.today).sort((a,b)=>b.today.s-a.today.s||a.today.sec-b.today.sec);
  const week=[...ps].sort((a,b)=>b.week-a.week), all=[...ps].sort((a,b)=>(b.p.xp||0)-(a.p.xp||0));
  const med=i=>['🥇','🥈','🥉'][i]||(i+1)+'.';
  box.innerHTML=`<div class="why">🏆 هذا الترتيب بين الأشخاص الذين لهم ملف على <b>نفس الجهاز</b> (من زر 👥 في «حسابي»). كل واحد يدرس بملفه، وانظروا من الأمهر! التنافس الجميل يشجّع الجميع.</div>
  <div class="card"><b>⚡ تحدي اليوم</b>${today.length?`<table class="lbt">${today.map((x,i)=>`<tr><td>${med(i)}</td><td>${esc(x.name)}</td><td>${x.today.s}/10</td><td class="small">${x.today.sec}ث</td></tr>`).join('')}</table>`:'<p class="small">لم يقم أحد بتحدي اليوم بعد.</p>'}<button class="btn wide" id="gch">⚡ تحدي اليوم</button></div>
  <div class="card"><b>📅 هذا الأسبوع (إجابات صحيحة)</b><table class="lbt">${week.map((x,i)=>`<tr><td>${med(i)}</td><td>${esc(x.name)}</td><td>${x.week}</td><td class="small">🔥 ${streakOf(x.p)}</td></tr>`).join('')}</table></div>
  <div class="card"><b>⭐ إجمالي النقاط</b><table class="lbt">${all.map((x,i)=>`<tr><td>${med(i)}</td><td>${esc(x.name)}</td><td>${x.p.xp||0}</td><td class="small">📚 ${Object.keys(x.p.done).length}</td></tr>`).join('')}</table></div>
  ${ps.length<2?'<button class="btn sec wide" onclick="location.hash=\'me\'">➕ أضف فردًا من العائلة</button>':''}`;
  $('#gch').onclick=()=>go('challenge');
  box.insertAdjacentHTML('beforeend',`<div class="card"><b>📋 لوحة متابعة كل شخص</b><div class="tbl"><table><tr><th>الاسم</th><th>دروس</th><th>الدقة</th><th>🔥</th><th>كلمات</th></tr>${Object.values(STATE.profiles).map(pp=>`<tr><td>${esc(pp.name==='أنا'?'أنا':pp.name)}</td><td>${Object.keys(pp.done).length}</td><td>${accOf(pp)}%</td><td>${streakOf(pp)}</td><td>${wordsLearned(pp)}</td></tr>`).join('')}</table></div></div>`);
}

/* ⚔️ تحدّى صديق: من الأدوات/الرئيسية، أو بعد أي درس/مراجعة/اختبار — تلعب 10 أسئلة ثم ترسل الرابط */
function duelBtn(from,upto,label){ return `<button class="btn sec wide" data-duel="${from}:${upto}" style="margin-top:8px">⚔️ تحدّى صديقًا ${esc(label||'')}</button>`; }
function duelPlay(from,upto){ upto=Math.min(upto,LAST); from=Math.max(0,Math.min(from,upto)); const sc=duelScope(from,upto)||'على كل ما تعلمته', box=subPage('⚔️ تحدّى صديقًا','home');
  const seed=todayN()*100+50+Math.floor(Math.random()*49);
  box.innerHTML=`<div class="center"><div class="bigemo">⚔️</div><h2>تحدٍّ ${esc(sc)}</h2><p>أجب عن 10 أسئلة بأسرع ما يمكن، ثم أرسل الرابط لصديقك ليحل <b>نفس الأسئلة</b> ويحاول أن يغلبك.</p><button class="btn wide" id="dgo">ابدأ ⚡</button></div>`;
  $('#dgo').onclick=()=>{ needAudio(from); const t0=Date.now(), pl=document.createElement('div'); box.innerHTML=''; box.appendChild(pl);
    player(pl, challengeQs(seed, upto, 10, from), {xp:10, onDone:r=>{ const sec=Math.round((Date.now()-t0)/1000); addXp(curP(),r.right*3); persist(); sfxWin();
      box.innerHTML=`<div class="center result"><div class="confetti">${'<i></i>'.repeat(20)}</div><div class="bigemo">⚔️</div><h1>${r.right}/10</h1><p>في ${sec} ثانية</p><button class="btn wide" id="dsend">📤 أرسل التحدي لصديقك</button><button class="btn sec wide" id="dagain" style="margin-top:8px">🔁 تحدٍّ جديد بأسئلة أخرى</button><button class="btn sec wide" id="dhome" style="margin-top:8px">رجوع</button></div>`;
      $('#dsend').onclick=()=>shareChallenge(seed, upto, r.right, sec, from); $('#dagain').onclick=()=>duelPlay(from,upto); $('#dhome').onclick=()=>go('home'); }}); };
}
function duelPage(){ const box=subPage('⚔️ تحدّى صديقًا','tools'), md=Math.max(0,maxDone()), p=curP(), done=Object.keys(p.done||{}).map(Number).filter(n=>n<=LAST).sort((a,b)=>b-a);
  const lv=LVR.map((r,i)=>[i,r]).filter(([i,r])=>md>=r[0]);
  box.innerHTML=`<div class="why">⚔️ اختر الموضوع وأجب عن 10 أسئلة، ثم أرسل التحدي على واتساب. يصل صديقك رابط يفتح له نفس الأسئلة في التطبيق.</div>
  <button class="btn wide" data-dp="0:${md}">🌍 كل ما تعلمته</button>
  ${lv.map(([i,r])=>`<button class="btn sec wide" data-dp="${r[0]}:${Math.min(r[1],md)}" style="margin-top:8px">📚 ${r[2]} (${r[3]})</button>`).join('')}
  <div class="card" style="margin-top:10px"><b>📖 درس معيّن</b><select class="wi" id="dpL" style="margin-top:6px">${done.length?done.map(n=>`<option value="${n}">${esc(lessonLabel(n))}</option>`).join(''):'<option value="0">أنهِ درسًا أولًا</option>'}</select><button class="btn wide" id="dpLgo" style="margin-top:6px">⚔️ تحدٍّ على هذا الدرس</button></div>
  <details class="small" style="margin-top:14px;opacity:.85"><summary style="cursor:pointer">📥 وصلك تحدٍّ ولم يفتح؟</summary><div style="margin-top:6px">انسخ رسالة التحدي كلها والصقها هنا:</div><textarea class="wi" id="dcIn" dir="ltr" style="height:44px;margin-top:6px"></textarea><button class="btn sec wide" id="dcGo" style="margin-top:6px">⚔️ افتح التحدي</button></details>`;
  box.querySelectorAll('[data-dp]').forEach(b=>b.onclick=()=>{ const [a,c]=b.dataset.dp.split(':').map(Number); duelPlay(a,c); });
  $('#dpLgo').onclick=()=>{ const n=+$('#dpL').value; duelPlay(n,n); };
  $('#dcGo').onclick=()=>{ const h=chalFromCode($('#dcIn').value); if(!h){ toastMini('لم أجد تحديًا في هذا النص — انسخ الرسالة كما وصلتك'); return; } location.hash=h; }; }
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-duel]'); if(!b) return; const [a,c]=b.dataset.duel.split(':').map(Number); duelPlay(a,c); });
