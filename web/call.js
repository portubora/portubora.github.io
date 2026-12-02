/* call.js — 📞 المكالمة: حوار صوتي بالكامل داخل مهمات الحوار.
   الشخصية تتكلم (بدون نص على الشاشة)، ثم يفتح المايك وحده، وعند السكوت يُرسَل الكلام وتردّ الشخصية.
   المتعلم يتحكم: 🔁 أعِد · 🐢 أبطأ · 👁️ اعرض الجملة · 📞 إنهاء. لا وقت محدد؛ «قصيرة» تعني أن الشخصية تختم بعد 3 دقائق تقريبًا.
   عند إنجاز أهداف المهمة: اختيار «أنهِ المكالمة» أو «كمّل الكلام». التقرير في النهاية من نفس الردود (بدون طلب إضافي). */
const CALL={};
const CALL_TW={
 pad:['the bread the student wants is sold out, offer another kind','the card machine is not working today, only Pix or cash','there is a special offer today (buy 10 rolls, pay 8)','you mishear the quantity and the student must correct you'],
 res:['the dish of the day is finished','you are not sure if a dish is halal and must check with the kitchen','the table is not ready, there is a short wait','you bring the bill with a mistake'],
 ube:['you cannot find the student and call to ask where they are','there is heavy traffic and you suggest another route','you ask if the student wants the air conditioning on','the app shows a different destination'],
 med:['you ask about allergies to medicine','you ask the student to do a blood test','you need the health card (cartão do SUS)','you recommend rest and ask about work'],
 ban:['the system is slow and you ask for another document','you offer a credit card the student did not ask for','you need proof of address (comprovante de residência)','you explain a monthly fee'],
 alu:['the apartment the student wants was just rented, you offer another','the owner asks for a guarantor (fiador)','explain if the rent includes condomínio or not','you can show it only on Saturday'],
 viz:['you complain gently about noise yesterday','you invite the student for coffee','you ask where the student is from and about their family','you warn that the water will be cut tomorrow'],
 esc:['the child forgot the homework','you invite the parent to a school meeting','the child was very good in class today','you ask how the child is adapting to Portuguese'],
 cli:['you think the price is high and want a discount','you need the product urgently','you ask about the guarantee','you want to pay in installments'],
 mer:['a fruit is not in season','you offer a free sample','prices drop at the end of the market (xepa)','you do not have change for a big bill']};
const CALL_FILL=['Hum…','Ah, tá.','Entendi…','Certo…','Ah, sim…','Tá bom…'];
const CALL_ROLES={pad:['الزبون','🧑‍🍳 الخبّاز'],res:['الزبون','🧑‍🍳 النادل'],ube:['الراكب','🚗 السائق'],med:['المريض','🩺 الطبيب'],ban:['العميل','🏦 موظف البنك'],alu:['تبحث عن سكن','🏠 موظف العقارات'],viz:['الجار الجديد','👋 جارك البرازيلي'],esc:['ولي الأمر','🏫 المعلمة'],cli:['البائع (أنت تعرض منتجك)','🤝 العميل البرازيلي'],mer:['الزبون','🛒 البائع']};
function callWho(m){ const r=m.who||CALL_ROLES[m.id]; return r?`<div class="clwho">👤 أنت: <b>${esc(r[0])}</b> · يكلّمك: <b>${esc(r[1])}</b></div>`:''; }
function callStart(m){
  const box=subPage('📞 مكالمة: '+m.e+' '+m.t,m.back||'tutor');
  box.innerHTML=`<div class="card center"><div class="clav">${m.e}</div><b>${m.t}</b>${callWho(m)}<div class="small" style="margin:6px 0">ستسمع الشخص الآخر فقط، بدون نص مكتوب. بعد أن ينتهي من كلامه يفتح المايك وحده، فتكلّم ثم اسكت ليصله ردك.</div>
    <div class="misbar">${m.g.map((x,i)=>`<span>${i+1}. ${x}</span>`).join('')}</div></div>
    <div class="small center" style="margin:8px 0 4px"><b>مدة المكالمة</b></div>
    <div class="row2"><button class="btn" id="clS">⏱ قصيرة<br><small>3 دقائق تقريبًا</small></button><button class="btn sec" id="clO">♾️ مفتوحة<br><small>حتى تنهيها أنت</small></button></div>
    ${micSupported()?'':'<div class="warn">المايك غير متاح في هذا الجهاز، فستكتب ردك بدل الكلام.</div>'}`;
  $('#clS').onclick=()=>callRun(m,true); $('#clO').onclick=()=>callRun(m,false);
}
function callRun(m,short){
  Object.assign(CALL,{tw:(CALL_TW[m.id]||[])[Math.floor(Math.random()*((CALL_TW[m.id]||[]).length||1))]||'',m,short,turns:[],got:[],t0:Date.now(),busy:false,live:true,free:false,wrap:false,show:false,ended:false,asked:false,tk:(CALL.tk||0)+1});
  const box=subPage('📞 مكالمة',m.back||'tutor');
  box.innerHTML=`<div class="clwrap"><div class="clav big" id="clAv">${m.e}</div><b>${m.t}</b>${callWho(m)}<div class="cltm" id="clTm">0:00</div>
    <div class="clst" id="clSt">📞 يتصل…</div><div class="cltx pt" id="clTx" dir="ltr"></div>
    <div class="clgoals" id="clG"></div>
    <div class="clctl"><button class="pdb" disabled id="clRe" title="أعِد">🔁</button><button class="pdb" disabled id="clSl" title="أبطأ">🐢</button><button class="pdb" disabled id="clEy" title="اعرض الجملة">👁️</button></div>
    <button class="clmic" id="clMic" style="display:none">🎙️ اضغط وتكلّم</button>
    <div id="clIn" style="display:none"><textarea class="wi" dir="ltr" id="clTa" placeholder="اكتب ردك بالبرتغالية…" style="min-height:50px"></textarea><button class="btn wide" id="clSend">أرسل ➤</button></div>
    <button class="clend" id="clEnd">📞 إنهاء</button><div id="clCh"></div></div>`;
  callGoals();
  const tk=CALL.tk, tm=setInterval(()=>{ const e=$('#clTm'); if(!e||CALL.tk!==tk||CALL.ended){ clearInterval(tm); return; } const s=Math.floor((Date.now()-CALL.t0)/1000); e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); },1000);
  $('#clRe').onclick=()=>callSay(false); $('#clSl').onclick=()=>callSay(true);
  $('#clEy').onclick=()=>{ CALL.show=!CALL.show; $('#clEy').classList.toggle('on',CALL.show); callTx(); };
  $('#clMic').onclick=()=>callListen();
  $('#clSend').onclick=()=>{ const v=$('#clTa').value.trim(); if(v){ $('#clTa').value=''; callHeard(v); } };
  $('#clEnd').onclick=()=>callEnd();
  if(!micSupported()) $('#clIn').style.display='';
  callBot();
}
function callGoals(){ const g=$('#clG'), m=CALL.m; if(!g) return; const s=new Set(CALL.got); g.innerHTML=m.g.map((x,i)=>`<span class="${s.has(i+1)?'on':''}">${s.has(i+1)?'✓':'○'} ${x}</span>`).join(''); }
function callSt(t){ const e=$('#clSt'); if(e) e.textContent=t; }
function callLast(){ return [...CALL.turns].reverse().find(t=>t.who==='bot'); }
function callTx(){ const e=$('#clTx'), l=callLast(); if(e) e.textContent=CALL.show&&l?l.pt:''; }
/* نطق جملة الشخصية ثم فتح المايك عند انتهائها */
/* نطق جملة ثم تنفيذ cb عند انتهائها فعلًا (إشارة من صوت الجهاز) */
let SAY_N=0, SAY_CB={};
function sayThen(t,rate,cb){ const id='call'+(++SAY_N); let fired=false; const fin=()=>{ if(fired) return; fired=true; delete SAY_CB[id]; cb&&cb(); }; SAY_CB[id]=fin;
  if(window.AndroidApp&&AndroidApp.podPlay&&(!AndroidApp.hasTts||AndroidApp.hasTts())){ try{ AndroidApp.podPlay(JSON.stringify([{id,l:'pt',t,r:rate}])); setTimeout(fin,4000+t.length*120/Math.max(.5,rate)); return id; }catch(e){} }
  if(window.speechSynthesis){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='pt-BR'; u.rate=rate; u.onend=fin; u.onerror=fin; speechSynthesis.speak(u); setTimeout(fin,4000+t.length*120/Math.max(.5,rate)); return id; }catch(e){} }
  speak(t); setTimeout(fin,1200+t.length*70); return id; }
function callSay(slow){ const l=callLast(); if(!l||CALL.ended) return; const my=CALL.spk=(CALL.spk||0)+1; callSt('🗣️ يتكلّم…'); $('#clAv').classList.add('talk');
  sayThen(l.pt,(slow?0.7:1)*(typeof rateVal==='function'?rateVal():1),()=>{ if(CALL.ended||CALL.spk!==my) return; const a=$('#clAv'); if(a) a.classList.remove('talk'); if(CALL.wrapNow) return callChoice(); callListen(); }); }
(function(){ const pp=window.podProg; window.podProg=function(id){ id=String(id); if(/^~?call/.test(id)){ if(id[0]==='~'&&SAY_CB[id.slice(1)]) setTimeout(SAY_CB[id.slice(1)],120); return; } return pp&&pp(id); }; })();
function callListen(){ if(CALL.ended||CALL.busy) return; const mic=$('#clMic');
  if(!micSupported()){ callSt('✍️ دورك: اكتب ردك'); return; }
  if(CALL.lst) return; CALL.lst=1; callSt('🎙️ دورك… تكلّم الآن'); if(mic){ mic.style.display=''; mic.disabled=true; mic.classList.add('rec'); mic.textContent='🎙️ أسمعك…'; }
  listenPt((a,err)=>{ CALL.lst=0; if(CALL.ended) return; const b=$('#clMic'); if(b){ b.disabled=false; b.classList.remove('rec'); b.textContent='🎙️ اضغط وتكلّم'; }
    if(a&&a[0]){ if(b) b.style.display='none'; callHeard(a[0]); }
    else { callSt(err==='no-speech'||err==='nomatch'||err==='timeout'?'لم أسمعك. اضغط 🎙️ وتكلّم':micErrText(err)); } }, null, 'pt-BR'); }
function callHeard(v){ CALL.turns.push({who:'me',pt:v}); try{ if(window.AndroidApp&&AndroidApp.podPlay) sayThen(CALL_FILL[Math.floor(Math.random()*CALL_FILL.length)],1,null); }catch(e){} const e=$('#clTx'); if(e) e.textContent=CALL.show?'🙋 '+v:''; callBot(); }
async function callBot(){ if(CALL.ended) return; const sample=await getSample(); if(!sample){ callSt('المعلم الذكي غير متاح الآن.'); return; }
  CALL.busy=true; callSt(CALL.turns.length?'💭 …':'📞 يتصل…'); const m=CALL.m, tk=CALL.tk;
  const nT=CALL.turns.length; setTimeout(()=>{ if(CALL.busy&&CALL.tk===tk&&CALL.turns.length===nT&&!CALL.ended) callSt('⏳ الاتصال بطيء قليلًا… لحظة'); },8000);
  const mins=(Date.now()-CALL.t0)/60000, allGot=CALL.got.length===m.g.length;
  CALL.wrapNow=false;
  const wrap=!CALL.free&&(allGot||(CALL.short&&mins>=3)), tr=CALL.turns.slice(-14).map(t=>(t.who==='me'?'Student: ':'You: ')+t.pt).join('\n')||'(the call just connected — greet the student naturally, as this person would answer or start the call)';
  try{ const r=await sample.json(`This is a VOICE PHONE-STYLE CALL. You are ${m.role} in Brazil, talking with an Arabic-speaking learner of Brazilian Portuguese at level ${lvText()}. The student only HEARS you: say 1-2 short, clear, natural spoken Brazilian Portuguese sentences, no emojis, no lists, no stage directions. Adapt to the level. The student's lines come from speech recognition, so ignore punctuation/capitalization and guess sensibly.
${CALL.free?'The task is finished; now keep a friendly, light, respectful small talk related to the situation (where the student is from, life in Brazil, work, family, food). Never romance, alcohol, music shows or religion debates. Ask one easy question each time.':`Student goals (Arabic): ${m.g.map((x,i)=>(i+1)+') '+String(x).replace(/<[^>]+>/g,'')).join('; ')}. Play your role so each goal can naturally happen.${CALL.tw?' Surprise in this call (bring it up naturally early, the student must deal with it): '+CALL.tw:''}`}
${wrap?'Now politely wrap up and say goodbye in this line.':''}
Conversation so far:\n${tr}
Reply with only JSON: {"reply_pt":"your line","done":[numbers of goals the student has ACHIEVED so far in the whole call by saying it in Portuguese; be fair],"end":true if your line closes the call}`, {modelTier:'quick',cache:false});
    if(CALL.tk!==tk||CALL.ended) return; CALL.busy=false;
    const lm=[...CALL.turns].reverse().find(t=>t.who==='me'); if(lm&&r.fix){ lm.fix=String(r.fix); lm.fix_ar=String(r.fix_ar||''); }
    if(Array.isArray(r.done)&&!CALL.free){ const s=new Set(CALL.got); r.done.map(Number).filter(n=>n>=1&&n<=m.g.length).forEach(n=>s.add(n)); CALL.got=[...s].sort((a,b)=>a-b); callGoals(); }
    CALL.turns.push({who:'bot',pt:String(r.reply_pt||'')}); callTx(); ['clRe','clSl','clEy'].forEach(i=>{ const e=$('#'+i); if(e) e.disabled=false; });
    if(wrap||r.end) CALL.wrapNow=true;
    callSay(false);
  }catch(e){ CALL.busy=false; if(CALL.tk!==tk||CALL.ended) return; CALL.quota=capFor(e&&e.code); if(CALL.turns.length>1) callEnd(); else callSt(CALL.quota); } }
function callChoice(){ const c=$('#clCh'); if(!c||CALL.ended) return; callSt(CALL.got.length===CALL.m.g.length?'🏆 أنجزت كل أهداف المهمة!':'⏱ الشخصية تختم المكالمة');
  c.innerHTML=`<div class="row2"><button class="btn" id="clFin">📞 أنهِ المكالمة</button><button class="btn sec" id="clMore">💬 كمّل الكلام</button></div>`;
  $('#clFin').onclick=()=>callEnd(); $('#clMore').onclick=()=>{ c.innerHTML=''; CALL.free=true; CALL.wrapNow=false; CALL.turns.push({who:'me',pt:'(o aluno quer continuar conversando)'}); callBot(); }; }
function callEnd(){ if(CALL.ended) return; CALL.ended=true; try{ if(window.AndroidApp&&AndroidApp.podStop) AndroidApp.podStop(); }catch(e){} try{ speechSynthesis.cancel(); }catch(e){}
  const m=CALL.m, all=CALL.got.length===m.g.length; CALL.secs=Math.round((Date.now()-CALL.t0)/1000);
  if(all){ const p=curP(); p.missions=p.missions||{}; const o=p.missions[m.id]||{}; p.missions[m.id]=Object.assign({},o,{done:1,t:Date.now(),call:(o.call||0)+1}); persist(); try{ sfxWin(); }catch(e){} }
  const me=CALL.turns.filter(t=>t.who==='me'&&!/^\(o aluno/.test(t.pt)); CALL.fixing=me.length>0; callReport();
  if(me.length) (async()=>{ try{ const sample=await getSample(); if(!sample) throw 0;
    const r=await sample.json(`An Arabic speaker learning Brazilian Portuguese said these lines in a spoken conversation (speech-to-text, so ignore punctuation and capital letters). For each line with a REAL grammar or word mistake give the natural corrected Brazilian Portuguese and a very short explanation in simple Modern Standard Arabic. Lines:\n${me.map((t,i)=>i+') '+t.pt).join('\n')}\nReturn only JSON: {"fixes":[{"i":number,"fix":"corrected line","ar":"short Arabic explanation"}]} (only lines that need fixing).`, {modelTier:'quick',cache:false});
    (r&&r.fixes||[]).forEach(f=>{ const t=me[+f.i]; if(t&&f.fix&&String(f.fix).toLowerCase().replace(/[^a-zà-ÿ]/g,'')!==t.pt.toLowerCase().replace(/[^a-zà-ÿ]/g,'')){ t.fix=String(f.fix); t.fix_ar=String(f.ar||''); } });
    if(all){ const p=curP(), fx=me.filter(t=>t.fix).length, o=p.missions[m.id]||{}; o.best=Math.max(o.best||0,Math.round((me.length-fx)/me.length*100)); persist(); }
  }catch(e){} CALL.fixing=false; if($('#clRep')) callReport(); })(); }
function callReport(){ const m=CALL.m, me=CALL.turns.filter(t=>t.who==='me'&&!/^\(o aluno/.test(t.pt)), fx=me.filter(t=>t.fix), s=CALL.secs||0, all=CALL.got.length===m.g.length;
  const box=subPage('📞 تقرير المكالمة',m.back||'tutor');
  box.innerHTML=`<div id="clRep"></div><div class="card center"><div class="bigemo">${all?'🏆':'📞'}</div><b>${all?'أنجزت المهمة بالكلام فقط!':'انتهت المكالمة'}</b><div class="small">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} دقيقة · ${me.length} رد · ${CALL.fixing?'⏳ يراجع كلامك…':fx.length?fx.length+' تصحيح':'بدون أخطاء 👏'}</div>${CALL.quota?`<div class="warn" style="margin-top:6px">${CALL.quota}</div>`:''}
    <div class="misbar" style="margin-top:8px">${m.g.map((x,i)=>`<span class="${CALL.got.includes(i+1)?'on':''}">${CALL.got.includes(i+1)?'✓':'○'} ${x}</span>`).join('')}</div></div>
    <details class="card cbd" open><summary><b>💬 المكالمة كاملة</b></summary>${CALL.turns.filter(t=>!/^\(o aluno/.test(t.pt)).map(t=>t.who==='me'?`<div class="msg me"><div class="pt">${esc(t.pt)}</div>${t.fix?`<div class="fix">✏️ الأصح: <span class="pt">${esc(t.fix)}</span><br>${esc(t.fix_ar||'')}</div>`:''}</div>`:`<div class="msg bot"><span class="pt">${esc(t.pt)}</span> <button class="say sm" data-say="${esc(t.pt)}">🔊</button></div>`).join('')}</details>
    <div class="row2"><button class="btn" id="clAg">📞 مكالمة أخرى</button><button class="btn sec" id="clBk">رجوع</button></div>`;
  $('#clAg').onclick=()=>m.gen?callSurprise():callStart(m); $('#clBk').onclick=()=>go(m.back||'tutor'); }

/* 🎲 مكالمة مفاجئة: موقف جديد كل مرة */
const CALL_SUR=['a neighbor','a delivery man who cannot find the address','a clinic clerk calling to change an appointment','a mechanic about the car','a school secretary','a pharmacist','a hotel receptionist','a bus station clerk','a phone company attendant','a gas cylinder delivery man','a plumber who will come today','a landlord about the rent receipt','a supermarket employee','a taxi driver who found something the student forgot','a gym receptionist','a colleague asking for help at work','a shoe shop seller','a courier at the door with a package','a dentist clinic secretary','a person asking for directions in the neighborhood'];
async function callSurprise(){ const box=subPage('🎲 مكالمة مفاجئة','tutor'); box.innerHTML='<div class="card center">🎲 يجهّز موقفًا جديدًا…</div>';
  try{ const sample=await getSample(); if(!sample) throw {code:'noai'}; const who=CALL_SUR[Math.floor(Math.random()*CALL_SUR.length)];
    const r=await sample.json(`Create a short, realistic everyday phone/voice situation in Brazil for an Arabic-speaking learner of Brazilian Portuguese (level ${lvText()}). The other person is ${who}. Respectful content only (no romance, alcohol, parties). Return only JSON: {"e":"one emoji","t":"short title in simple Modern Standard Arabic","me":"who the student is, short Arabic","him":"who the other person is, short Arabic","role":"English description of the other person and situation for role-play","g":["3 or 4 concrete goals the student must achieve, each in short simple Modern Standard Arabic"]}`, {modelTier:'quick',cache:false});
    if(!r||!r.role||!Array.isArray(r.g)||!r.g.length) throw {code:'ai_err'};
    callStart({id:'sur',gen:1,e:r.e||'📞',t:String(r.t||'مكالمة مفاجئة'),role:String(r.role),who:[String(r.me||'أنت'),String(r.him||'')],g:r.g.slice(0,4).map(x=>esc(String(x)))}); }
  catch(e){ box.innerHTML=`<div class="warn">${capFor(e&&e.code)}</div><button class="btn wide" id="clSR">🔁 حاول مرة أخرى</button>`; $('#clSR').onclick=callSurprise; } }
