/* podcast.js — 🎧 بودكاست PortuBora: حلقة يومية قصيرة من كلمات المتعلم نفسه.
   الترتيب: افتتاح ← مراجعة 5 كلمات (الأضعف أولًا) ← قصة من دروسه (ببطء ثم بسرعة عادية) ← أسئلة فهم ← كرّر ورائي ← ختام.
   بلا إنترنت وبلا رصيد: من المنهج ونصوص الاستماع المكتوبة يدويًا.
   على الهاتف: الحلقة كلها تُرسل مرة واحدة إلى صوت الجهاز فتستمر والشاشة مطفأة.
   العربي يقل مع المستوى: مبتدئ (معاني وروابط بالعربي) ← متوسط (معاني فقط) ← متقدم (كلها برتغالي). */
function podLv(){ const u=(typeof lisUnitNow==='function')?lisUnitNow():0; return u<40?0:u<96?1:2; }
function podRng(seed){ let x=seed%2147483647||7; return ()=>{ x=x*48271%2147483647; return (x-1)/2147483646; }; }
function podShuf(a,r){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function podMean(m){ return String(m||'').replace(/\s*\(.*?\)\s*/g,' ').split(/[،,]/)[0].trim(); }
function podHasAr(){ try{ return !!(window.AndroidApp&&AndroidApp.hasAr&&AndroidApp.hasAr()); }catch(e){ return false; } }

/* بناء الحلقة: قائمة مقاطع {l:'pt'|'ar', t, p:سكوت بعده بالملّي, r:السرعة, s:القسم, c:نص يظهر} */
function podBuild(seed){
  const r=podRng(seed), lv=podLv(), u=(typeof lisUnitNow==='function')?lisUnitNow():0, M=ncM(), L=ncLearned();
  if(L.length<5) return null;
  const S=[], A=(t,s,p)=>S.push({l:'ar',t,p:p||500,s}), P=(t,s,p,rt)=>S.push({l:'pt',t,p:p||600,s,r:rt||1});
  const link=(ar,pt,s)=>{ if(lv===0) A(ar,s,400); else P(pt,s,400); };
  /* الكلمات: الأضعف أولًا ثم عشوائي */
  const PH=(curP().podW=curP().podW||{}), td=todayN(), seen=new Set();
  /* تنويع: الكلمات التي سمعها في آخر 5 أيام تتأخر، والضعيفة والجديدة تتقدم */
  const W=L.filter(x=>x&&x.p&&x.m&&x.p.split(' ').length<=3&&x.p.replace(/[^a-zà-ÿ]/gi,'').length>=2).filter(x=>{ const k=x.p.toLowerCase(); if(seen.has(k)) return false; seen.add(k); return true; })
    .map(x=>({x,sc:(td-(PH[x.p.toLowerCase()]||-99)<5?100:0)+ncBars(M[x.p])*8+r()*12})).sort((a,b)=>a.sc-b.sc).map(o=>o.x).slice(0,lv?7:6);
  /* القصة: نص مكتوب يدويًا من وحدة وصل إليها، أو جمل من الدروس */
  const HK=Object.keys(typeof LIS_HAND!=='undefined'?LIS_HAND:{}).map(Number).sort((a,b)=>a-b), own=false; /* البودكاست يتبع تقدم المتعلم دائمًا، حتى للمدير */ let hk=HK.filter(k=>k<=u); const hu=podShuf(hk,r).sort((a,b)=>Math.abs(u-a)>12?1:Math.abs(u-b)>12?-1:0);
  const ST=hu.slice(0,2).map(k=>LIS_HAND[k]).map(H=>({t:H.t,lines:H.lines.map(([pt,ar])=>({pt,ar})),tf:H.tf||[]}));
  if(!ST.length){ const g=(typeof lisGen==='function')?lisGen(u,false):null; if(g) ST.push({t:g.t,lines:g.lines,tf:g.tf||[]}); }
  const DT=new Date().getDay()===5?'week':['story','cult','slang'][(Math.floor(seed/7))%3];
  if(DT!=='story') ST.splice(1);
  const story=ST[0];
  /* فقرة اليوم */
  let extra=[];
  if(DT==='cult'&&typeof CULT!=='undefined'){ const ks=Object.keys(CULT).map(Number).filter(k=>k<=u); const c=CULT[ks[Math.floor(r()*ks.length)]]; if(c) extra=[['cult',c]]; }
  if(DT==='slang'&&typeof SLANG!=='undefined'){ const it=[]; SLANG.forEach((U,ui)=>U.ls.forEach((Ls,li)=>{ if(U.u<=u) Ls.it.forEach(x=>it.push(x)); })); extra=podShuf(it,r).slice(0,2).map(x=>['slang',x]); }
  if(DT==='week'){ const PH2=curP().podW||{}, wk=L.filter(x=>x&&x.p&&td-(PH2[x.p.toLowerCase()]||-99)<7&&td-(PH2[x.p.toLowerCase()]||-99)>0).slice(0,8); if(wk.length>=3) extra=[['week',wk]]; }
  /* افتتاح */
  if(lv<2) A(`أهلًا بك في بودكاست بورتوبورا. اليوم نراجع ${W.length} كلمات${story?'، ثم نسمع '+(ST.length>1?'قصتين':'قصة'):''}.`,'intro',700);
  P('Olá! Bem-vindo ao podcast PortuBora.','intro',900);
  /* المراجعة */
  link('أولًا: مراجعة الكلمات. حاول أن تتذكر المعنى قبل أن تسمعه.','Primeiro, vamos revisar algumas palavras.','rev');
  W.forEach((w,i)=>{ P(w.p,'rev',lv===2?1800:3000,0.9);
    if(lv<2) A(podMean(w.m),'rev',500); else P(w.p,'rev',400,0.8);
    const ex=L.find(x=>x.p!==w.p&&x.p.split(' ').length>=3&&(' '+x.p.toLowerCase()+' ').includes(' '+w.p.toLowerCase().replace(/[?!.]/g,'')+' '));
    if(ex) P(ex.p,'rev',900,0.95); S[S.length-1].c=w.p+' — '+podMean(w.m)+(ex?'\n'+ex.p:''); });
  /* فقرة اليوم */
  extra.forEach(([k,x])=>{
    if(k==='cult'){ link('البرازيل في دقيقة.','O Brasil em um minuto.','day'); if(lv<2){ A(x.t,'day',500); S[S.length-1].c='🇧🇷 '+x.t; A(String(x.x).split(/[.!؟]/).slice(0,3).join('. '),'day',700); S[S.length-1].c=x.x; } if(x.s&&x.s[0]){ P(x.s[0],'day',700,.85); S[S.length-1].c=x.s[0]+(x.s[1]?'\n'+x.s[1]:''); P(x.s[0],'day',900,1); } }
    if(k==='slang'){ if(!S.some(z=>z.s==='day')) link('عامية اليوم: تعبير من الشارع.','Gíria do dia.','day'); P(x.p,'day',1500,.85); S[S.length-1].c='😎 '+x.p+' — '+x.m; if(lv<2) A(x.m,'day',500); if(x.ex&&x.ex[0]){ P(x.ex[0],'day',900,.9); S[S.length-1].c=x.ex[0]+'\n'+(x.ex[1]||''); } }
    if(k==='week'){ link('تحدي الأسبوع: هل تتذكر هذه الكلمات؟','Desafio da semana!','day'); x.forEach(w=>{ P(w.p,'day',2600,.9); S[S.length-1].c='🎯 '+w.p; if(lv<2) A(podMean(w.m),'day',400); else P(w.p,'day',300,.8); S[S.length-1].c='🎯 '+w.p+' — '+podMean(w.m); }); }
  });
  /* 📐 قاعدة اليوم: من القواعد التي وصل إليها، والأقل سماعًا أولًا */
  /* 📐 قاعدة اليوم: سلسلة من 3 حلقات لكل قاعدة، حسب ما وصل إليه المتعلم فقط */
  { const G=(typeof podGramPick==='function')?podGramPick(u):null;
    if(G){ const g=GRAM[G.k], nm=String(g[0]).split(' · '); extra.gram=G.k; extra.gs=G;
      A(G.rev?'قاعدة اليوم مراجعة: '+nm[0]+'.':'قاعدة اليوم: '+nm[0]+'. الجزء '+['الأول','الثاني','الثالث','الرابع'][G.part]+' من '+G.n+'.','gram',500); S[S.length-1].c='📐 '+g[0]+'\n'+(G.rev?'مراجعة':'الجزء '+(G.part+1)+' من '+G.n);
      POD_GS[G.k][G.part].forEach(([t,a,b])=>{
        if(t==='a'){ A(a,'gram',450); S[S.length-1].c='📐 '+a; }
        else if(t==='p'){ P(a,'gram',500,.8); S[S.length-1].c=a+'\n'+b; if(lv<2){ A(b,'gram',400); S[S.length-1].c=a+'\n'+b; } P(a,'gram',700,1); S[S.length-1].c=a+'\n'+b; }
        else if(t==='d'){ A(a,'gram',3200); S[S.length-1].c='🤔 '+a+' → ?'; P(b,'gram',500,.85); S[S.length-1].c='✅ '+a+' → '+b; P(b,'gram',800,1); S[S.length-1].c='✅ '+b; } });
      if(!G.rev&&G.part+1<G.n) A('وفي الحلقة القادمة نكمل هذه القاعدة.','gram',600); } }
  /* القصة */
  ST.forEach((story,si)=>{ link(si?'وقصة أخرى. أولًا ببطء.':'والآن قصة قصيرة. أولًا ببطء.',si?'Mais uma história. Primeiro, devagar.':'Agora, uma história. Primeiro, devagar.','story');
    story.lines.forEach(x=>{ P(x.pt,'story',500,0.75); S[S.length-1].c=x.pt; });
    link('مرة أخرى، بالسرعة العادية.','Mais uma vez, na velocidade normal.','story');
    story.lines.forEach(x=>{ P(x.pt,'story',350,1); S[S.length-1].c=x.pt; });
    /* أسئلة الفهم: صح أو خطأ أو غير مذكور (للمبتدئ والمتوسط) */
    if(lv<2&&story.tf.length){ A('سؤالان: صح أم خطأ أم غير مذكور؟','quiz',600);
      podShuf(story.tf,r).slice(0,2).forEach(([q,a])=>{ A(q,'quiz',4000); S[S.length-1].c='❓ '+q; A(['صح','خطأ','غير مذكور'][a]||'','quiz',800); S[S.length-1].c='✅ '+(['صح','خطأ','غير مذكور'][a]||''); }); }
    /* كرّر ورائي: أقصر 3 جمل */
    const rep=story.lines.map(x=>x.pt).filter(t=>t.split(' ').length<=9).sort((a,b)=>a.length-b.length).slice(0,3);
    if(rep.length){ link('كرّر ورائي بصوت عالٍ.','Repita comigo, em voz alta.','rep');
      rep.forEach(t=>{ P(t,'rep',Math.max(2500,t.split(' ').length*700),0.85); S[S.length-1].c='🗣️ '+t; }); } });
  /* ختام */
  const wd=W[0]; if(wd){ link('كلمة اليوم:','A palavra do dia é:','end'); P(wd.p,'end',700,0.85); S[S.length-1].c='⭐ '+wd.p+' — '+podMean(wd.m); }
  if(lv<2) A('أحسنت! نلتقي غدًا في حلقة جديدة.','end',300); P('Até amanhã! Tchau!','end',200);
  S.forEach((x,i)=>{ x.id='p'+i; if(!x.c) x.c=x.t; });
  return {seed,lv,words:W,gram:extra.gram,gs:extra.gs,story:ST.map(x=>x.t).join(' · '),segs:S};
}
const POD_SEC={intro:'👋 افتتاح',rev:'🔁 مراجعة الكلمات',day:'⭐ فقرة اليوم',gram:'📐 قاعدة اليوم',story:'📖 القصة',quiz:'❓ أسئلة',rep:'🗣️ كرّر ورائي',end:'⭐ ختام'};
function podMin(E){ const ms=E.segs.reduce((s,x)=>s+(x.p||0)+x.t.length*(x.l==='ar'?75:85)/(x.r||1),0); return Math.max(2,Math.round(ms/60000)); }

/* ---------- التشغيل ---------- */
const POD={E:null,i:0,on:false,slow:1,web:null};
function podSegs(from){ const ar=podHasAr(); return POD.E.segs.slice(from).map(x=>{ const o={id:x.id,l:x.l,t:x.t,p:x.p,r:(x.r||1)*POD.slow*(typeof rateVal==='function'&&x.l==='pt'?rateVal():1)}; if(x.l==='ar'&&!ar){ o.t=''; o.p=(x.p||0)+Math.min(2500,600+x.t.length*25); } return o; }); }
function podPlay(from){ if(!POD.E) return; try{ const PH=(curP().podW=curP().podW||{}), td=todayN(); POD.E.words.forEach(w=>PH[w.p.toLowerCase()]=td); if(POD.E.gram!=null){ const PG=(curP().podG=curP().podG||{}); PG[POD.E.gram]=td; } if(POD.E.gs&&typeof podGramDone==='function') podGramDone(POD.E.gs); const ks=Object.keys(PH); if(ks.length>600) ks.sort((a,b)=>PH[a]-PH[b]).slice(0,ks.length-600).forEach(k=>delete PH[k]); persist(); }catch(e){} POD.i=from||0; POD.on=true; podUi();
  const L=podSegs(POD.i);
  if(window.AndroidApp&&AndroidApp.podPlay){ try{ AndroidApp.podPlay(JSON.stringify(L)); return; }catch(e){} }
  /* المتصفح: تشغيل متتابع */
  const tk=POD.web={}; let k=0; const next=()=>{ if(POD.web!==tk||!POD.on) return; if(k>=L.length){ podProg('end'); return; } const x=L[k++]; podProg(x.id);
    const after=()=>setTimeout(next,x.p||0);
    if(!x.t||!window.speechSynthesis){ return after(); }
    const ut=new SpeechSynthesisUtterance(x.t); ut.lang=x.l==='ar'?'ar':'pt-BR'; ut.rate=x.r||1; ut.onend=after; ut.onerror=after; speechSynthesis.speak(ut); };
  try{ speechSynthesis.cancel(); }catch(e){} next(); }
function podStop(){ POD.on=false; POD.web=null; try{ if(window.AndroidApp&&AndroidApp.podStop) AndroidApp.podStop(); }catch(e){} try{ speechSynthesis.cancel(); }catch(e){} podUi(); }
window.podProg=function(id){ if(!POD.E) return; const i=POD.E.segs.findIndex(x=>x.id===id);
  if(i>=0){ POD.i=i; if(i===POD.E.segs.length-1) setTimeout(()=>{ if(POD.on&&POD.i===POD.E.segs.length-1) podDone(); },2500); }
  if(id==='end') podDone(); podUi(); };
function podDone(){ if(!POD.on) return; POD.on=false; const p=curP(); p.pod=p.pod||{}; const t=todayN(); if(p.pod.d!==t){ p.pod.d=t; p.pod.n=(p.pod.n||0)+1; } persist(); podUi(true); }

/* ---------- الصفحة ---------- */
function podPage(){ const box=subPage('🎧 بودكاست PortuBora','tools');
  const p=curP(), seed=todayN()*7+((p.podX||0)*131), E=POD.E&&POD.E.seed===seed?POD.E:podBuild(seed);
  if(!E){ box.innerHTML=`<div class="why">🎧 البودكاست يُبنى من الكلمات التي تعلمتها. أنهِ أول درسين ثم ارجع لتسمع حلقتك الأولى.</div><button class="btn wide" onclick="go('home')">ابدأ الدروس</button>`; return; }
  if(POD.E!==E){ podStop(); POD.E=E; POD.i=0; }
  const native=!!(window.AndroidApp&&AndroidApp.podPlay);
  box.innerHTML=`<div class="card pdtop center"><div class="pdic">🎧</div><b>حلقة اليوم</b><div class="small">${E.words.length} كلمات${E.story?' · '+esc(E.story):''} · ${podMin(E)} دقائق تقريبًا</div>
    <div class="pdcap" id="pdCap"></div><div class="pdbar"><i id="pdBar"></i></div>
    <div class="pdctl"><button class="pdb" id="pdBk" title="ارجع">⏪</button><button class="pdb big" id="pdPl">▶️</button><button class="pdb" id="pdSl" title="أبطأ">🐢</button></div>
    <div class="small" id="pdSec"></div></div>
  <div class="pdsecs" id="pdSecs">${Object.entries(POD_SEC).filter(([k])=>E.segs.some(x=>x.s===k)).map(([k,v])=>`<button class="chip" data-ps="${k}">${v}</button>`).join('')}</div>
  <div class="small center" style="margin-top:6px">${native?'🔒 يمكنك إطفاء الشاشة، والحلقة تكمل.':'اترك الشاشة مفتوحة أثناء الاستماع.'}${E.lv<2&&native&&!podHasAr()?'<br>ℹ️ لا يوجد صوت عربي في جهازك، فالكلام العربي يظهر مكتوبًا هنا.':''}</div>
  <button class="btn sec wide" id="pdNew">🔁 حلقة أخرى</button>`;
  $('#pdPl').onclick=()=>{ if(POD.on) podStop(); else podPlay(POD.i>=E.segs.length-1?0:POD.i); };
  $('#pdBk').onclick=()=>podPlay(Math.max(0,POD.i-3));
  $('#pdSl').onclick=()=>{ POD.slow=POD.slow<1?1:0.8; $('#pdSl').classList.toggle('on',POD.slow<1); if(POD.on) podPlay(POD.i); };
  box.querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>podPlay(E.segs.findIndex(x=>x.s===b.dataset.ps)));
  $('#pdNew').onclick=()=>{ podStop(); p.podX=(p.podX||0)+1; persist(); POD.E=null; podPage(); };
  $('#pdSl').classList.toggle('on',POD.slow<1); podUi(); }
function podUi(done){ const E=POD.E, pl=$('#pdPl'); if(!E||!pl) return; const x=E.segs[POD.i]||{};
  pl.textContent=POD.on?'⏸':'▶️'; const cap=$('#pdCap'); if(cap){ cap.textContent=done?'👏 أحسنت! انتهت حلقة اليوم.':(POD.on||POD.i?x.c:'اضغط ▶️ لتبدأ'); cap.dir=x.l==='pt'&&!done?'ltr':'rtl'; cap.className='pdcap'+(x.l==='pt'&&!done?' pt':''); }
  const b=$('#pdBar'); if(b) b.style.width=(done?100:Math.round(POD.i/Math.max(1,E.segs.length-1)*100))+'%';
  const sc=$('#pdSec'); if(sc) sc.textContent=done?'':(POD_SEC[x.s]||'');
  document.querySelectorAll('[data-ps]').forEach(c=>c.classList.toggle('on',c.dataset.ps===x.s&&!done)); }

/* كارت الصفحة الرئيسية: يظهر إذا لم يسمع حلقة اليوم */
function podHomeCard(){ try{ const p=curP(); if((p.pod||{}).d===todayN()||ncLearned().length<5) return ''; return `<a class="card rowcard" id="pdHome" href="#pod"><span class="rc-i">🎧</span><span class="rc-t"><b>بودكاست PortuBora: حلقة اليوم</b><small>دقائق قليلة من كلماتك. اسمعها وأنت في الطريق</small></span><span class="arr">‹</span></a>`; }catch(e){ return ''; } }
/* أي نطق عادي في التطبيق يوقف الحلقة (صوت الجهاز يمسح قائمته)، فنحدّث الحالة */
(function(){ if(typeof speak!=='function') return; const sp=speak; speak=function(){ if(POD.on){ POD.on=false; POD.web=null; } return sp.apply(this,arguments); }; })();
