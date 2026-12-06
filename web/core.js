/* ===== core.js — state, audio, SRS, stats, badges ===== */
const esc = s => String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const IS_APP = !!window.AndroidApp;
const WEB_URL = 'https://claude.ai/artifact/CUW8N2TuwvLvEwE92WVNLN';
const LVR=window.NEWLVR;
const UNITS=window.NEWUNITS;
const INT=[1,2,4,7,15,30,60];
function todayN(){ const d=new Date(); return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5); }
function levelOf(n){ return Math.max(0, LVR.findIndex(([a,b])=>n>=a&&n<=b)); }
function unitOfLesson(n){ return UNITS.findIndex(([a,b])=>n>=a&&n<=b); }
function lvColor(n){ return LVR[levelOf(n)][5]; }

/* ---------- state ---------- */
function pbDoneView(p){ if(!p||typeof p!=='object') return p; try{ delete p.done; Object.defineProperty(p,'done',{configurable:true,enumerable:false,get:function(){ try{ return typeof ncUnitsOf==='function'?ncUnitsOf(this):{}; }catch(e){ return {}; } },set:function(){}}); }catch(e){} return p; }
function newProfile(name,d,w){ return pbDoneView({name:name, wrong:w||{}, srs:{}, stats:{a:0,c:0}, days:{}, goal:30, xp:0, perfect:0, updated:Date.now()}); }
function normProfile(p){ const n=newProfile(p&&p.name||'أنا'); const out=Object.assign(n, p||{}, {wrong:(p&&p.wrong)||{}, srs:(p&&p.srs)||{}, stats:(p&&p.stats)||{a:0,c:0}, days:(p&&p.days)||{}, xp:(p&&p.xp)||0, perfect:(p&&p.perfect)||0});
  // Older versions stored ordering questions (L3o2) separately from the same word (L3u2).
  // Migrate just that known legacy variant without touching lessons, achievements or unrelated SRS entries.
  Object.keys(out.srs).forEach(k=>{ const m=/^(L\d+o\d+|S[a-z0-9]+[mrlwdockfs]\d+)$/.exec(k); if(!m) return; const dest=unitOf(k), old=out.srs[k], cur=out.srs[dest];
    if(old && typeof old==='object'){ if(!cur) out.srs[dest]={...old}; else { cur.b=Math.max(cur.b||0,old.b||0); cur.d=Math.min(Number.isFinite(cur.d)?cur.d:Infinity,Number.isFinite(old.d)?old.d:Infinity); if(!Number.isFinite(cur.d)) cur.d=todayN()+1; if(old.l!==undefined) cur.l=Math.max(cur.l||0,old.l); } }
    delete out.srs[k]; });
  return out; }
let STATE=null;
try{ STATE = JSON.parse(localStorage.getItem('ptState')||'null'); }catch(e){}
if(!STATE || !STATE.profiles || !Object.keys(STATE.profiles).length){
  let d={}, w={}; try{ d=JSON.parse(localStorage.getItem('ptDone')||'{}'); w=JSON.parse(localStorage.getItem('ptWrong')||'{}'); }catch(e){}
  STATE = {active:'p1', profiles:{p1:newProfile('أنا',d,w)}};
}
STATE.settings = Object.assign({rate:'normal', font:1, theme:'auto', sfx:true, remind:false, remindH:20, remindM:0}, STATE.settings||{});
Object.keys(STATE.profiles).forEach(k=>STATE.profiles[k]=normProfile(STATE.profiles[k]));
if(!STATE.profiles[STATE.active]) STATE.active=Object.keys(STATE.profiles)[0];
let done, wrong;
function useProfile(id){ STATE.active=id; const P=STATE.profiles[id]; done=P.done; wrong=P.wrong; if(typeof window.__portuResetProfileCaches==='function') window.__portuResetProfileCaches(); }
useProfile(STATE.active);
function curP(){ return STATE.profiles[STATE.active]; }
function persist(){ const P=curP(); P.updated=Date.now(); const s=JSON.stringify(STATE); try{ localStorage.setItem('ptState',s); return; }catch(e){}
  const F=[['ptBeforeCS','ptBeforeRestore','ptWFX','ptCorner'],['ptAutoBk']]; for(let i=0;i<F.length;i++){ F[i].forEach(k=>{ try{ localStorage.removeItem(k); }catch(e){} }); try{ localStorage.setItem('ptState',s); return; }catch(e){} }
  if(!window.__pbFullWarn){ window.__pbFullWarn=1; try{ toastMini('⚠️ مساحة التخزين ممتلئة، ولم يُحفظ تقدّمك الأخير. افتح «حفظ التقدّم» وارفع نسخة إلى السحابة.'); }catch(e){} } }
function save(){ persist(); }
function saveWrong(){ persist(); }
function wrongCount(){ return Object.keys(wrong).length; }
function displayName(p){ p=p||curP(); return p.name==='أنا' ? 'صديقي' : p.name; }

/* ---------- audio ---------- */
let voice=null; const synth=window.speechSynthesis;
function pickVoice(){ if(!synth) return; const vs=synth.getVoices().filter(v=>/pt[-_]BR/i.test(v.lang)); voice=vs.find(v=>/google/i.test(v.name))||vs[0]||null; }
if(synth){ pickVoice(); synth.onvoiceschanged=pickVoice; setTimeout(pickVoice,800); }
function rateVal(){ return STATE.settings.rate==='slow' ? 0.6 : 0.95; }
function pbTtsEngine(){ try{ return (IS_APP&&AndroidApp.ttsEngine)?String(AndroidApp.ttsEngine()||''):''; }catch(e){ return ''; } }
function pbTtsTrusted(){ const e=pbTtsEngine(); return !e||/google|samsung|smt/i.test(e); }
function nativeTts(){ try{ return IS_APP && AndroidApp.hasTts(); }catch(e){ return false; } }
/* 🔊 صوت واحد واضح: محرك Google/Samsung على الجهاز (أو صوت Google في المتصفح) أولًا دائمًا؛ التسجيلات القديمة احتياط للأجهزة بلا محرك جيد فقط */
function pbGoodTts(){ try{ if(nativeTts()) return pbTtsTrusted(); return !IS_APP&&!!voice&&/google/i.test(voice.name||''); }catch(e){ return false; } }
function voiceSource(){ return nativeTts()||voice ? 'google' : 'rec'; }
const AUDIO_FILES=[['audio.js',0],['audio5.js',0],['audio6.js',0],['audio2.js',30],['audio3.js',60],['audio4.js',90],['audio7.js',0],['audio8.js',30],['audio9.js',0]];
const audLoaded={}; window.AUD=window.AUD||{};
function needAudio(n){ AUDIO_FILES.forEach(([f,start])=>{ if(start<=n && !audLoaded[f]){ audLoaded[f]=1; const sc=document.createElement('script'); sc.src=f; sc.onerror=()=>{audLoaded[f]=0}; document.head.appendChild(sc); } }); }
let audPlayer=null;
function speak(text, el, slowOnce){
  const key=String(text).trim(); if(!key) return;
  const slow=slowOnce||STATE.settings.rate==='slow';
  const mark=()=>{ if(el){ el.classList.add('playing'); setTimeout(()=>el.classList.remove('playing'),900); } };
  /* التسجيلات الجاهزة أولًا على كل الأجهزة (لا تعتمد على محرك النطق) */
  { const src0=window.AUD&&window.AUD[key]; if(src0&&!window.__pbTtsFirst&&!pbGoodTts()){ try{ if(audPlayer) audPlayer.pause(); audPlayer=new Audio(src0); audPlayer.playbackRate=slow?0.7:1; try{audPlayer.preservesPitch=true}catch(e){} mark(); const pr=audPlayer.play(); if(pr&&pr.catch) pr.catch(()=>{}); return; }catch(e){} } }
  /* محرك غير موثوق (ليس Google/Samsung): نركّب الجملة من التسجيلات أولًا */
  if(nativeTts()&&!pbTtsTrusted()&&speakStitch(key,slow)){ mark(); return; }
  if(nativeTts()){ try{ AndroidApp.speak(key, slowOnce?0.55:rateVal()); mark(); return; }catch(e){} }
  if(voice&&synth){ try{ synth.cancel(); const u=new SpeechSynthesisUtterance(key.replace(/ \/ /g,', ')); u.lang='pt-BR'; u.voice=voice; u.rate=slow?0.55:0.9; synth.speak(u); mark(); return; }catch(e){} }
  const src=window.AUD[key];
  if(src){ try{ if(audPlayer) audPlayer.pause(); audPlayer=new Audio(src); audPlayer.playbackRate=slow?0.7:1; try{audPlayer.preservesPitch=true}catch(e){} mark(); const pr=audPlayer.play(); if(pr&&pr.catch) pr.catch(()=>{}); return; }catch(e){} }
  if(!voice&&speakStitch(key,slow)){ mark(); return; }
  if(synth){ try{ synth.cancel(); const u=new SpeechSynthesisUtterance(key); u.lang='pt-BR'; u.rate=slow?0.55:0.9; synth.speak(u); }catch(e){} }
}
/* جهاز بلا صوت برتغالي: نركّب الجملة من التسجيلات الموجودة (أطول عبارة مسجّلة أولًا) */
let AUDN=null, AUDNn=0, stitchT=0;
function audNorm(s){ return String(s).toLowerCase().replace(/[^a-zà-ÿç0-9\s'-]/g,' ').replace(/\s+/g,' ').trim(); }
function speakStitch(key,slow){ try{ const ks=Object.keys(window.AUD||{}); if(!ks.length) return false; if(!AUDN||AUDNn!==ks.length){ AUDN=new Map(); ks.forEach(k=>{ const n=audNorm(k); if(n&&!AUDN.has(n)) AUDN.set(n,k); }); AUDNn=ks.length; }
  const w=audNorm(key).split(' ').filter(Boolean), parts=[]; let i=0;
  while(i<w.length){ let hit=null; for(let j=Math.min(w.length,i+8);j>i;j--){ const k=AUDN.get(w.slice(i,j).join(' ')); if(k){ hit=[k,j]; break; } } if(hit){ parts.push(hit[0]); i=hit[1]; } else i++; }
  if(!parts.length) return false; const my=++stitchT; let k=0;
  const next=()=>{ if(my!==stitchT||k>=parts.length) return; try{ if(audPlayer) audPlayer.pause(); audPlayer=new Audio(window.AUD[parts[k++]]); audPlayer.playbackRate=slow?0.7:1; audPlayer.onended=()=>setTimeout(next,90); const pr=audPlayer.play(); if(pr&&pr.catch) pr.catch(()=>{}); }catch(e){} };
  next(); return true; }catch(e){ return false; } }
document.addEventListener('click', e=>{ const sl=e.target.closest('[data-slow]'); if(sl){ e.stopPropagation(); speak(sl.dataset.slow, sl, true); return; } const t=e.target.closest('[data-say]'); if(t){ e.stopPropagation(); speak(t.dataset.say, t.classList.contains('say')?t:null); } }, true);

/* ---------- sfx ---------- */
let AC=null;
function tone(freqs, dur){ if(!STATE.settings.sfx) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); let t=AC.currentTime; freqs.forEach(f=>{ const o=AC.createOscillator(), g=AC.createGain(); o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.18,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+dur+0.02); t+=dur*0.8; }); }catch(e){} }
function sfxOk(){ tone([660,880],0.12); try{ navigator.vibrate&&navigator.vibrate(25); }catch(e){} }
function sfxBad(){ tone([300,220],0.16); try{ navigator.vibrate&&navigator.vibrate([60,40,60]); }catch(e){} }
function sfxWin(){ tone([523,659,784,1046],0.14); }

/* ---------- SRS / stats ---------- */
function unitOf(key){ return String(key).replace(/^((?:L\d+|S[a-z0-9]+|D[a-z0-9]+))[mrlwdockfs](\d+)$/, '$1u$2'); }
function lgWeek(){ return Math.floor((Date.now()/864e5+3)/7); }
function addXp(p,n){ p.xp=(p.xp||0)+n; const lw=lgWeek(); if(!p.wxp||p.wxp.w!==lw) p.wxp={w:lw,x:0}; p.wxp.x+=n; try{ lgSoon(); }catch(e){} }
function recordAnswer(q, ok, xp){
  const p=curP(), t=todayN(); try{ remSoon(); }catch(e){}
  const d=p.days[t]=p.days[t]||{a:0,c:0}; d.a++; if(ok) d.c++;
  p.stats.a=(p.stats.a||0)+1; if(ok){ p.stats.c=(p.stats.c||0)+1; addXp(p,xp||10); }
  if(q && q.key){
    p.seen=p.seen||{}; p.seen[q.key]=t; const sk=Object.keys(p.seen); if(sk.length>2500) sk.sort((a,b)=>p.seen[a]-p.seen[b]).slice(0,500).forEach(k=>delete p.seen[k]);
    if(ok){ if(wrong[q.key]){ if(--wrong[q.key]<=0) delete wrong[q.key]; } } else wrong[q.key]=2;
    if(!q.noSrs){ const u=unitOf(q.key), s=p.srs[u]||{b:0,d:t};
      // A wrong answer steps back one interval, not all the way to zero; repeated mistakes
      // on the same day only cost one level. A recovered answer is reviewed tomorrow.
      if(!ok){ if(s.errDay!==t) s.b=Math.max(0,(s.b||0)-1); s.errDay=t; s.errors=(s.errors||0)+1; s.d=t+1; }
      else if(s.l!==t && s.errDay!==t){ s.b=Math.min((s.b||0)+1, INT.length-1); s.d=t+INT[s.b]; s.l=t; }
      p.srs[u]=s; }
  }
  const ks=Object.keys(p.days); if(ks.length>140) ks.map(Number).sort((a,b)=>a-b).slice(0,ks.length-120).forEach(k=>delete p.days[k]);
  persist();
}
function seedLesson(n){ const p=curP(), t=todayN(); poolOf(n).forEach(q=>{ const u=unitOf(q.key); if(!p.srs[u]) p.srs[u]={b:0,d:t+1}; }); }
function maxDone(p){ p=p||curP(); const k=Object.keys(p.done).map(Number); return k.length?Math.max(...k):-1; }
function nextLesson(p){ p=p||curP(); for(let i=0;i<=LAST;i++) if(!p.done[i]) return i; return LAST; }
/* السلسلة + 🧊 حماية: يوم واحد فائت في كل أسبوع لا يكسر السلسلة */
function streakInfo(p){ p=p||curP(); const t=todayN(), g=p.goal||30, met=k=>!!(p.days[k]&&p.days[k].a>=g), wk=k=>Math.floor((k+3)/7);
  let k=t; if(!met(k)) k--; let s=0; const used=new Set();
  while(true){ if(met(k)){ s++; k--; continue; } if((s>0||k===t-1) && met(k-1) && !used.has(wk(k))){ used.add(wk(k)); k--; continue; } break; }
  const cur=wk(t), atRisk=!met(t)&&!met(t-1)&&s>0;
  return {s, freezeUsed:used.has(cur), freezeLeft:!used.has(cur), atRisk}; }
function streakOf(p){ return streakInfo(p).s; }
function todayCount(p){ p=p||curP(); const d=p.days[todayN()]; return d?d.a:0; }
function dueCount(p){ p=p||curP(); const t=todayN(); return Object.values(p.srs).filter(s=>s.d<=t).length; }
function accOf(p){ p=p||curP(); return p.stats.a? Math.round(p.stats.c/p.stats.a*100):0; }
function wordsLearned(p){ p=p||curP(); return Object.keys(p.srs).filter(u=>/^(?:L\d+|D[a-z0-9]+)u\d+$/.test(u) && p.srs[u] && p.srs[u].b>=1).length; }
function wordsMastered(p){ p=p||curP(); return Object.keys(p.srs).filter(u=>/^(?:L\d+|D[a-z0-9]+)u\d+$/.test(u) && p.srs[u] && p.srs[u].b>=3).length; }
function levelComplete(li,p){ p=p||curP(); const [a,b]=LVR[li]; for(let n=a;n<=b;n++) if(!p.done[n]) return false; return true; }
function bestStreak(p){ p=p||curP(); const g=p.goal||30; const ks=Object.keys(p.days).map(Number).filter(k=>p.days[k].a>=g).sort((a,b)=>a-b); let best=0,cur=0,prev=null; ks.forEach(k=>{ cur=(prev!==null&&k===prev+1)?cur+1:1; best=Math.max(best,cur); prev=k; }); return best; }
function badges(p){
  p=p||curP(); const nd=Object.keys(p.done).length, w=wordsLearned(p), bs=Math.max(bestStreak(p),streakOf(p));
  return [
    ['🌱','أول خطوة','أنهِ أول درس', nd>=1],
    ['🌟','بداية قوية','3 أيام متتالية', bs>=3],
    ['📘','10 دروس','أنهِ 10 دروس', nd>=10],
    ['📗','30 درسًا','أنهِ 30 درسًا', nd>=30],
    ['🔁','مراجع ممتاز','أنهِ أول مراجعة شاملة', Object.keys(p.rev||{}).length>=1],
    ['⏱️','ساعة تعلّم','ذاكر ساعة كاملة', (p.tsec||0)>=3600],
    ['⏳','10 ساعات','ذاكر 10 ساعات', (p.tsec||0)>=36000],
    ['🔥','أسبوع ناري','7 أيام متتالية', bs>=7],
    ['🏆','شهر كامل','30 يوم متتالي', bs>=30],
    ['💬','100 كلمة','تعلّم 100 كلمة', w>=100],
    ['🧠','500 كلمة','تعلّم 500 كلمة', w>=500],
    ['💯','1000 كلمة','تعلّم 1000 كلمة', w>=1000],
    ['🎯','قناص','5 دروس بدون أي خطأ', (p.perfect||0)>=5],
    ['⚡','1000 إجابة','أجب عن 1000 سؤال', (p.stats.a||0)>=1000],
    ['🟢','A1','أنهِ المستوى 1', levelComplete(0,p)],
    ['🔵','A2','أنهِ المستوى 2', levelComplete(1,p)],
    ['🟣','B1','أنهِ المستوى 3', levelComplete(2,p)],
    ['🟡','B2','أنهِ المستوى 4', levelComplete(3,p)]
  ];
}

/* ---------- daily SRS builder ---------- */
/* المراجعة تكبر مع الأخطاء: دقة آخر 7 أيام أقل = أسئلة أكثر */
function acc7(p){ p=p||curP(); const t=todayN(); let a=0,c=0; for(let i=0;i<7;i++){ const d=p.days[t-i]; if(d){ a+=d.a||0; c+=d.c||0; } } return a>=20?c/a:1; }
function dailyCap(p){ const x=acc7(p); return 30+(x<0.7?15:x<0.85?8:0); }
function buildDaily(){
  const p=curP(), t=todayN(), cap=dailyCap(p);
  // Oldest due and weakest vocabulary must not get buried in a random overdue queue.
  let units=shuffle(Object.keys(p.srs).filter(u=>/^L\d+u/.test(u) && p.srs[u] && p.srs[u].d<=t))
    .sort((a,b)=>(p.srs[a].d-p.srs[b].d)||((p.srs[a].b||0)-(p.srs[b].b||0))||((p.srs[b].errors||0)-(p.srs[a].errors||0)))
    .slice(0,cap);
  if(units.length<15){ const doneL=shuffle(Object.keys(p.done).map(Number)); outer: for(const n of doneL){ for(const q of shuffle(poolOf(n))){ const u=unitOf(q.key); if(!p.srs[u] && !units.includes(u)){ units.push(u); if(units.length>=20) break outer; } } } }
  if(units.length<15){ const soon=Object.keys(p.srs).filter(u=>/^L\d+u/.test(u) && !units.includes(u)).sort((a,b)=>p.srs[a].d-p.srs[b].d).slice(0,15-units.length); units.push(...soon); }
  const byUnit={}; new Set(units.map(u=>+(/^L(\d+)/.exec(u)||[0,0])[1])).forEach(n=>poolOf(n).forEach(q=>{ (byUnit[unitOf(q.key)]=byUnit[unitOf(q.key)]||[]).push(q); })); 
  const main=units.map(u=>{ const arr=byUnit[u]||[]; if(!arr.length)return null;
    const s=p.srs[u]; let pool=arr.filter(q=>(p.seen||{})[q.key]!==t);
    if(!pool.length)pool=arr;
    // More recall/production at higher SRS stages; different prompt shapes across sessions.
    if(s&&s.b>=2){const w=pool.filter(q=>q.write||q.speak||q.order);if(w.length)pool=w;}
    return pool[Math.floor(Math.random()*pool.length)];
  }).filter(Boolean);
  let mk=[]; try{ const A=ALLQ(), mu=new Set(main.map(q=>unitOf(q.key))); mk=shuffle(Object.keys(wrong).filter(k=>/^L\d/.test(k)).map(k=>A[k]).filter(q=>q&&!mu.has(unitOf(q.key)))).slice(0, acc7(p)<0.85?10:5); }catch(e){}
  return [...mk, ...main];
}

/* ---------- dictionary ---------- */
let DICT=null;
const normPt=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const normAr=t=>String(t).replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
function buildDict(){ if(DICT) return DICT; const seen=new Set(); DICT=[]; for(let n=0;n<=LAST;n++){ getDay(n).body.forEach(([t,c])=>{ if(t==='words') c.forEach(([p,r,m])=>{ const k=p+'|'+m; if(seen.has(k)) return; seen.add(k); DICT.push({p,r,m,n,np:normPt(p),nm:normAr(m)}); }); }); } return DICT; }
function wordOfDay(){ buildDict(); const md=Math.max(1,maxDone()+1); const pool=DICT.filter(e=>e.n<=md && e.p.split(' ').length<=3 && !/[\/…]/.test(e.p) && /[\u0600-\u06FF]/.test(e.m)); const arr=pool.length?pool:DICT; return arr[todayN()%arr.length]; }

/* ---------- Claude sample (web only) ---------- */
const getSample=()=> (window.claude && claude.use) ? claude.use('sample') : Promise.resolve(gemSample());
/* المعلم الذكي في تطبيق الأندرويد: Gemini (مفتاح المستخدم الخاص إن وُجد، وإلا عبر Google Script الخاص بالمالك) */
function aiAcc(o){ try{ const a=typeof accGet==='function'&&accGet(); if(a&&a.e){ o.qe=a.e; o.qpk=a.pk; } }catch(e){} return o; }
function gemUserKey(){ try{ return localStorage.getItem('ptGemKey')||''; }catch(e){ return ''; } }
/* للطلبات: المدير الذي اختار خدمة مدفوعة أساسية (غير Gemini) لا يُرسل مفتاحه الشخصي، ويُرسل مفتاح المدير ليعمل بمفاتيحه المدفوعة بلا حد يومي */
function aiOwnPaid(){ try{ return typeof trOwnerSafe==='function'&&trOwnerSafe()&&(localStorage.getItem('ptPrim')||'gem')!=='gem'; }catch(e){ return false; } }
function aiUk(){ return aiOwnPaid()?undefined:(gemUserKey()||undefined); }
function aiOwnKey(){ try{ return (typeof trOwnerSafe==='function'&&trOwnerSafe()&&typeof adminGet==='function')?adminGet('ptAdminKey','')||undefined:undefined; }catch(e){ return undefined; } }
function aiAltTake(){ const a=!!window.__aiAlt; window.__aiAlt=0; return a; }
async function gemDirect(key, prompt, json){
  const ML=['gemini-flash-latest','gemini-2.5-flash','gemini-flash-lite-latest'], alt=aiAltTake();
  for(const m of (alt?ML.slice(1).concat(ML[0]):ML)){
    let r; const ac=(typeof AbortController!=='undefined')?new AbortController():null, tm=ac?setTimeout(()=>ac.abort(),60000):0; try{ r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{role:'user',parts:[{text:String(prompt).slice(0,8000)}]}],generationConfig:json?{responseMimeType:'application/json'}:{}}),signal:ac?ac.signal:undefined}); }catch(e){ throw {code:(e&&e.name==='AbortError')?'busy':'network'}; } finally{ clearTimeout(tm); }
    if(r.ok){ const j=await r.json(); const ct=((j.candidates||[])[0]||{}).content; return ct&&ct.parts?ct.parts.map(p=>p.text||'').join(''):''; }
    if(r.status===400||r.status===401||r.status===403) throw {code:'badkey'};
  }
  throw {code:'busy'};
}
/* 📖 مرجع الدروس: أي كلمة/جملة من الدروس تظهر في الطلب تُرسل مع نطقها ومعناها كما في الدروس، فلا يخالفها أي معلم */
const TSTD_C='TEACHING STANDARD (always follow, whatever model you are): '+
 '(1) Language = contemporary Brazilian Portuguese. Spelling = the official Brazilian orthography (Acordo Ortografico 1990, mandatory in Brazil since 2016; reference: VOLP of the Academia Brasileira de Letras). Never use European Portuguese spelling, vocabulary or grammar unless the student asks; if Brazil and Portugal differ, say so briefly. '+
 '(2) Grammar = Brazilian norma-padrao (Bechara; Cunha & Cintra) for writing. You may teach very common spoken forms (a gente, pra, te with voce, ter for haver) but label them clearly as spoken/informal. '+
 '(3) Pronunciation = neutral Brazilian accent of Rio de Janeiro / Sao Paulo national TV. When writing pronunciation in Arabic letters, use the app scheme: L at the end of a syllable = و (Qual [كواو], Brasil [برازيو]); final -de/-te = دژي/تشي, di/ti = دژي/تشي (Bom dia [بوⁿ دژيا], cidade [سيدادژي], noite [نويتشي]); j and g before e/i = ژ (gente [ژيⁿتشي]); v = ڤ; p = پ; unstressed final -o = و, final -e = ي; initial R and RR = هـ; nh = نْي, lh = لْي; nasal vowels marked with ⁿ (bom [بوⁿ], não [ناوⁿ], quando [كواⁿدو]); unstressed initial de-/des-/dez- sounds دژي (depois [دژيپويس], desculpa [دژيسكووپا], dezoito [دژيزويتو]); s before a voiced consonant = ز (desde [ديزدژي], mesmo [ميزمو]); ç and ss = س; s between vowels = ز; x usually = ش. '+
 '(4) If the request includes an APP REFERENCE list, its transcriptions and meanings are authoritative: copy them exactly and never contradict them. '+
 '(5) Grammar terms: give the Arabic name and the Portuguese name (e.g. الماضي التام · pretérito perfeito). '+
 '(7) Nouns: whenever you mention a Portuguese noun on its own (word lists, vocabulary, explanations, corrections), always write it WITH its definite article and say its gender, e.g. a água (مؤنث), o livro (مذكر), os olhos, as férias. Watch the classic traps: o dia, o mapa, o problema, o sistema, a mão, a foto. For nouns used for both sexes (o/a estudante) show both. '+
 '(6) Explanations in simple Modern Standard Arabic, no dialect. Be accurate; never invent rules or words; if unsure, say so. Keep content respectful of Muslim values (no alcohol/pork/romance promotion, no religious mockery).\n\n';
let APPREF=null;
function appRefMap(){ if(APPREF) return APPREF; const M=new Map(); try{ (typeof ncFlat==='function'?ncFlat():[]).forEach(l=>(l.items||[]).forEach(x=>{ if(!x||!x.p||!x.r) return; const k=String(x.p).toLowerCase().replace(/[.!?¿¡,;:]+/g,'').trim(); if(k.length>1&&!M.has(k)) M.set(k,x); })); }catch(e){} APPREF=M; return M; }
function appRef(prompt){ try{ const M=appRefMap(); if(!M.size) return ''; const t=' '+String(prompt).toLowerCase().replace(/[.!?¿¡,;:"«»()\[\]]+/g,' ').replace(/\s+/g,' ')+' '; const out=[], seen=new Set();
    const ws=t.trim().split(' '); for(let n=6;n>=1;n--) for(let i=0;i+n<=ws.length;i++){ const k=ws.slice(i,i+n).join(' '); if(seen.has(k)) continue; const x=M.get(k)||M.get(k.replace(/^(o|a|os|as) /,'')); if(x&&!seen.has(x.p)){ seen.add(k); seen.add(x.p); { const ar=typeof ncArt==='function'?ncArt(x.p):''; out.push(`${ar?ar+' ':''}${x.p} = [${x.r}] (${x.m||''}${ar?(/^(a|as)$/.test(ar)?'، مؤنث':'، مذكر'):''})`); } if(out.length>=30) break; } }
    return out.length?'\n\nAPP REFERENCE (from this app\'s lessons — use exactly these transcriptions and meanings):\n'+out.join('\n'):''; }catch(e){ return ''; } }
function gemSample(){
  if(!(typeof IS_APP!=='undefined' && IS_APP)) return null;
  const url=(typeof msgUrl==='function')?msgUrl():''; const uk=gemUserKey(); if(!url && !uk) return null;
  const call=async(prompt,json,smart)=>{
    const viaPaid=url&&typeof trOwnerSafe==='function'&&trOwnerSafe()&&(()=>{ try{ const v=localStorage.getItem('ptPrim'); return v&&v!=='gem'; }catch(e){ return false; } })();
    if(uk&&!viaPaid) return await gemDirect(uk,(typeof TSTD_C!=='undefined'?TSTD_C:'')+prompt+appRef(prompt),json); // مفتاح المستخدم وحده؛ لا تحويل صامت إلى الرصيد المشترك
    let r; const ac=(typeof AbortController!=='undefined')?new AbortController():null, tm=ac?setTimeout(()=>ac.abort(), smart?60000:45000):0; try{ r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(aiAcc({op:'ai',uid:(typeof lgId==='function'?lgId():''),prompt:String(prompt)+appRef(prompt),json:!!json,smart:!!smart,alt:aiAltTake(),key:(typeof trOwnerSafe==='function'&&trOwnerSafe()&&typeof adminGet==='function')?adminGet('ptAdminKey',''):undefined})),signal:ac?ac.signal:undefined}).then(x=>x.json()); }catch(e){ throw {code:(e&&e.name==='AbortError')?'busy':'network'}; } finally{ clearTimeout(tm); }
    if(r&&r.lim) try{ localStorage.setItem('ptAiLeft',JSON.stringify({d:todayN(),left:r.left!=null?r.left:0,lim:r.lim})); }catch(e){}
    if(!r||!r.ok) throw {code:(r&&r.err)||'ai_err'}; return String(r.text||''); };
  const s=async(prompt,opts)=>{ const t=await call(prompt,false,!!(opts&&opts.smart===true)); if(opts&&opts.onText) opts.onText({text:t}); return t; };
  s.json=async(prompt,smart)=>{ if(smart&&typeof smart==='object') smart=smart.modelTier==='smart'; /* {modelTier:'quick'} = سريع وطلب واحد */ const t=await call(prompt+'\nReturn ONLY valid JSON, no markdown.',true,smart); try{ return JSON.parse(t); }catch(e){ const m=String(t).match(/\{[\s\S]*\}/); if(m){ try{ return JSON.parse(m[0]); }catch(_){} } throw {code:'ai_err'}; } };
  return s;
}
function capFor(code){ if((code==='quota'||code==='quota_all')&&aiOwnPaid()) return '⚠️ المدير لا يُفترض أن يصل للحد اليومي: حدّث كود الـ Script إلى أحدث نسخة (Deploy ← Manage deployments ← ✏️ ← New version) ليعمل حسابك المدفوع بلا حد.';
  if(code==='quota'||code==='quota_all') setTimeout(()=>{ if(!document.querySelector('.qmodal')){ const m=document.createElement('div'); m.className='modal qmodal'; m.innerHTML=`<div class="mbox center"><div class="bigemo">🔑</div><b>${code==='quota'?'انتهت طلبات المعلم المجانية لليوم':'المعلم المجاني مزدحم اليوم'}</b><p class="small">رصيدك يتجدد غدًا. يمكنك المتابعة الآن بمفتاح Gemini الخاص بك ضمن حدود حسابك عند Google. <b>حوارك مع المعلم يبقى مفتوحًا كما هو.</b></p><button class="btn wide" id="qmGo">🔑 أنشئ مفتاحي (دقيقتان)</button><div id="qmBox" hidden style="text-align:right;margin-top:8px"><div class="small">١) افتح صفحة المفاتيح وادخل بحساب Gmail ← <b dir="ltr">Create API key</b> ← انسخ المفتاح.<br>٢) ارجع هنا والصقه واضغط «احفظ وتابع».</div><button class="btn sec wide" id="qmOpen" style="margin-top:6px">🌐 افتح صفحة المفاتيح</button><button class="link" id="qmGuide" style="display:block;margin:4px auto">📸 الطريقة بالصور</button><input class="inp" id="qmIn" dir="ltr" placeholder="AIza… أو AQ." style="width:100%"><button class="btn wide" id="qmSave" style="margin-top:6px">💾 احفظ وتابع الحوار</button></div><button class="btn sec wide" id="qmNo" style="margin-top:6px">لاحقًا</button></div>`; document.body.appendChild(m);
    m.querySelector('#qmGo').onclick=()=>{ m.querySelector('#qmBox').hidden=false; m.querySelector('#qmGo').hidden=true; };
    m.querySelector('#qmOpen').onclick=()=>{ try{ openExt('https://aistudio.google.com/app/apikey'); }catch(e){} };
    m.querySelector('#qmGuide').onclick=()=>{ try{ keyGuide(0); }catch(e){} };
    m.querySelector('#qmSave').onclick=()=>{ const v=m.querySelector('#qmIn').value.trim(); if(!/^(AQ\.[\w.\-]{20,}|AIza[\w-]{20,})$/.test(v)){ toastMini('المفتاح يجب أن يبدأ بـ AQ. أو AIza'); return; } try{ localStorage.setItem('ptGemKey',v); }catch(e){} m.remove(); toastMini('✅ حُفظ مفتاحك — اضغط «حاول مرة أخرى» لتكمل الحوار'); };
    m.querySelector('#qmNo').onclick=()=>m.remove(); } },50);
  return ({quota:'انتهت طلبات المعلم المجانية لليوم. يمكنك المتابعة بمفتاحك الخاص.',quota_all:'وصل المعلم المجاني إلى حد الطلبات اليومي. يمكنك المتابعة بمفتاحك الخاص.',network:'تعذّر الاتصال. تأكد من الإنترنت وحاول مرة أخرى.',busy:'المعلم مشغول الآن (الحصة المجانية لليوم انتهت أو الطلبات كثيرة). حاول بعد قليل، أو ضع مفتاح Gemini الخاص بك من «حسابي».',nokey:'المعلم الذكي لم يُفعَّل بعد من PortuBora.',acct:'المعلم الذكي متوقف لأن حسابك غير مفعّل حاليًا.',badkey:'مفتاح Gemini الخاص بك غير صحيح. راجعه من «حسابي».',ai_err:'حدث خطأ بسيط، حاول مرة أخرى.',not_granted:'يجب أن توافق على أن تستخدم الصفحة Claude من حسابك.',rate_limited:'طلبات كثيرة متتالية. انتظر قليلًا وحاول مرة أخرى.',session_expired:'سجّل الدخول مرة أخرى في Claude.',invalid_json:'الرد لم يأتِ صحيحًا. حاول مرة أخرى.',refused:'هذا الطلب رُفض. جرّب صيغة أخرى.',sampling_disabled:'المعلم الذكي غير متاح لهذا الحساب.'})[code] || 'حدثت مشكلة. حاول مرة أخرى.'; }
function lvText(){ const m=maxDone(); const li=levelOf(Math.max(0,m)); return LVR[li][3]+(m<5?' (absolute beginner)':''); }

/* منع تحرّك الصفحة الخلفية أثناء فتح أي نافذة */
(function(){ let y=0; const sync=()=>{ const open=!!document.querySelector('body>.modal'); const b=document.body; if(open&&!b.classList.contains('modal-open')){ y=window.scrollY; b.style.top=(-y)+'px'; b.classList.add('modal-open'); } else if(!open&&b.classList.contains('modal-open')){ b.classList.remove('modal-open'); b.style.top=''; window.scrollTo(0,y); } };
  const start=()=>new MutationObserver(sync).observe(document.body,{childList:true}); if(document.body) start(); else window.addEventListener('DOMContentLoaded',start); })();
