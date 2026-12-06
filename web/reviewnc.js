/* 🔁 صفحة المراجعة على المنهج الجديد: كل الأقسام تأخذ من الكلمات والجمل والحوارات التي تعلّمها المتعلم فعلًا (ncM) */
(function(){
  const has=()=>{ try{ return typeof ncLearned==='function'&&ncLearned().length>0; }catch(e){ return false; } };
  const L=()=>{ const F=ncFlat(), M=ncM(); return ncLearned(F).filter((x,i,a)=>x&&x.p&&M[x.p]&&a.findIndex(y=>y.p===x.p)===i); };
  window.ncDueItems=function(){ const M=ncM(), C=ncClock(); return L().filter(x=>{ const m=M[x.p]; return m.st<3&&m.due<=C; }).sort((a,b)=>(M[a.p].due-M[b.p].due)||((M[b.p].x||0)-(M[a.p].x||0))); };
  window.ncMistakeItems=function(){ const M=ncM(); return L().filter(x=>(M[x.p].x||0)>0&&(M[x.p].st<3||M[x.p].fix)).sort((a,b)=>(M[b.p].lx||0)-(M[a.p].lx||0)); };
  const weakest=()=>{ const M=ncM(); return L().sort((a,b)=>(ncBars(M[a.p])-ncBars(M[b.p]))||((M[a.p].ls||0)-(M[b.p].ls||0))); };
  function run(kind){ let pick=[], title='', n=2;
    if(kind==='daily'){ pick=ncDueItems(); if(pick.length<6) pick=pick.concat(weakest().filter(x=>!pick.includes(x))); pick=pick.slice(0,10); title='📅 مراجعة اليوم'; }
    else if(kind==='quick'){ pick=(ncDueItems().length?ncDueItems():weakest()).slice(0,3); title='⚡ دقيقتان فقط'; n=2; }
    else if(kind==='big'){ pick=shuffle(L()).slice(0,12); title='🔁 مراجعة شاملة'; }
    else if(kind==='mistakes'){ pick=ncMistakeItems().slice(0,10); title='❗ أخطاؤك'; }
    if(!pick.length){ shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">${kind==='mistakes'?'❗ أخطاؤك':'🔁 المراجعة'}</div></div><div class="stp"><div class="center"><div class="bigemo">🎉</div><h2>${kind==='mistakes'?'لا توجد أخطاء الآن':'لا يوجد شيء مستحق الآن'}</h2><button class="btn wide" id="bk">رجوع</button></div></div>`,{full:true});
      $('#lsX').onclick=$('#bk').onclick=()=>go(kind==='quick'?'home':'review'); return; }
    window.__ncNewPick=pick; window.__ncPickTitle=title; window.__ncPickN=n; window.__ncPickBack=kind==='quick'?'home':'review'; window.__ncPickAgain=()=>run(kind); ncPractice('pick'); }
  function cards(){ const pool=shuffle(L()).slice(0,15).map(x=>({p:x.p,m:x.m,r:x.r||''}));
    shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🃏 بطاقات سريعة</div></div><div id="stp" class="stp"></div>`,{full:true}); $('#lsX').onclick=()=>go('review');
    flashStep($('#stp'), pool, ()=>go('review'), ''); }
  /* جمل التظليل: جمل حوارات الدروس المنتهية + الجمل المتعلَّمة */
  window.ncShadowPool=function(){ const F=ncFlat(), D=ncDone(), out=[]; F.forEach((l,i)=>{ if(!D[i]||l.rev||l.all) return; try{ if(typeof l.dlg==='function'){ const d=l.dlg(); (d.lines||[]).forEach(([j,pt,ar])=>{ if(pt.split(' ').length>=2) out.push({p:pt,m:ar}); }); } }catch(e){}
      (l.items||[]).forEach(it=>{ const w=String(it.p).split(' ').length; if(w>=3&&w<=9&&!/[\/…]/.test(it.p)) out.push({p:it.p,m:it.m}); }); });
    return out.filter((x,i,a)=>a.findIndex(y=>y.p===x.p)===i); };
  const oShadow=window.shadowPage; window.shadowPage=function(){ if(!has()) return oShadow.apply(this,arguments); const pool=ncShadowPool();
    shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🗣️ تدريب التظليل</div></div><div id="stp" class="stp"></div>`,{full:true}); $('#lsX').onclick=()=>go('review');
    shadowStep($('#stp'), shuffle(pool).slice(0,8), ()=>go('review'), '', l=>`<div class="qbar"><button class="btn wide" id="nx">${l||'انتهيت ←'}</button></div>`, ()=>{}); };
  const oPlay=window.playPage; window.playPage=function(kind){ if(has()){ if(['daily','quick','big','mistakes'].includes(kind)) return run(kind); if(kind==='cards') return cards(); if(kind==='shadow') return shadowPage(); } return oPlay.apply(this,arguments); };
  const oTab=window.reviewTab; window.reviewTab=function(){ const r=oTab.apply(this,arguments); try{ if(has()){ const d=ncDueItems().length, m=ncMistakeItems().length;
      const s1=document.querySelector('[data-p="daily"] small'); if(s1) s1.textContent=d?d+' كلمة مستحقة اليوم':'الكلمات التي تحتاج مراجعة';
      const s2=document.querySelector('[data-p="mistakes"] small'); if(s2) s2.textContent=m?m+' كلمة أخطأت فيها':'لا توجد أخطاء الآن';
      const s3=document.querySelector('[data-p="big"] small'); if(s3) s3.textContent='أسئلة من كل الكلمات التي تعلّمتها'; } }catch(e){} return r; };
})();

/* 📖 القاموس على المنهج الجديد: كل كلمات الدروس + جمل الأمثلة والحوارات + القاموس القديم، مع بحث تقريبي «هل تقصد؟» وسؤال المعلم عند عدم الوجود */
(function(){
  let ND=null;
  function build(){ if(ND) return ND; const F=ncFlat(), seen=new Set(), out=[];
    const add=(p,r,m,i,kind)=>{ p=String(p||'').trim(); m=String(m||'').trim(); if(!p||!m) return; const k=normPt(p)+'|'+normAr(m); if(seen.has(k)) return; seen.add(k); out.push({p,r:r||'',m,i,kind,np:normPt(p),nm:normAr(m),t:F[i]?F[i].t:''}); };
    F.forEach((l,i)=>{ if(l.rev||l.all) return; (l.items||[]).forEach(it=>add(it.p,it.r,it.m,i,'w')); (l.intro||[]).forEach(st=>(st.ex||[]).forEach(ex=>{ if(Array.isArray(ex)&&ex.length>=3) add(ex[0],ex[1],ex[2],i,'s'); }));
      try{ if(typeof l.dlg==='function'){ const d=l.dlg(); (d.lines||[]).forEach(([j,pt,ar])=>add(pt,'',ar,i,'s')); } }catch(e){} });
    try{ buildDict(); DICT.forEach(e=>add(e.p,e.r,e.m,-1,'o')); }catch(e){}
    ND=out; return ND; }
  const lev=(a,b)=>typeof q2Lev==='function'?q2Lev(a,b):(a===b?0:9);
  /* فتح الدرس من نتيجة البحث بنفس قواعد صفحة الدروس */
  window.pbOpenLesson=function(n){ const F=ncFlat(); let lim=Infinity; try{ lim=ncOpenIdx(F); }catch(e){} if(n>lim&&!(typeof ownerBypass==='function'&&ownerBypass())){ toastMini('🔒 يُفتح بعد اجتياز الامتحان السابق'); return; } go('newc-'+n); };
  /* محرك البحث المشترك: القاموس وصفحة كلمات الدروس — onlyWords: كلمات الدروس فقط */
  window.pbSearchBind=function(inp,out,onlyWords,emptyHtml){ const D0=build(); let D=D0; if(onlyWords){ const own=(()=>{ try{ return (typeof ownerBypass==='function'&&ownerBypass()); }catch(e){ return false; } })(), DN=ncDone(); D=D0.filter(e=>e.kind==='w'&&(own||(e.i>=0&&DN[e.i]))); }
    const row=e=>`<div class="w"><button class="say" data-say="${esc(e.p)}">🔊</button><div class="txt"><div class="p pt" dir="ltr">${esc(e.p)}</div>${e.r?`<div class="r">${esc(e.r)}</div>`:''}<div class="m">${esc(e.m)}</div>${e.i>=0?`<a href="javascript:void 0" class="link small" data-ol="${e.i}" style="display:inline-block;margin-top:4px">📍 الدرس ${e.i+1}: ${esc(e.t)} ←</a>`:''}</div></div>`;
    const run=()=>{ const q=inp.value.trim(); if(q.length<2){ out.innerHTML=emptyHtml||''; if(typeof out.__bindEmpty==='function') out.__bindEmpty(); return; } const qp=normPt(q), qa=normAr(q), ar=/[؀-ۿ]/.test(q);
      const qs0=qp.replace(/\s+/g,''); let res=D.filter(e=>ar?e.nm.includes(qa):(e.np.includes(qp)||(qs0.length>=3&&e.np.replace(/\s+/g,'').includes(qs0)))); /* «ovovo» تجد «o vovô» */
      res.sort((a,b)=>(a.kind==='w'?0:1)-(b.kind==='w'?0:1)||a.p.length-b.p.length||(a.i<0?1e6:a.i)-(b.i<0?1e6:b.i)); res=res.slice(0,80);
      let html=res.map(row).join('');
      if(!res.length&&!ar){ const toks=new Map(); D.forEach(e=>e.np.split(/[^a-z0-9-]+/).forEach(t=>{ if(t.length>=3&&!toks.has(t)) toks.set(t,e); }));
        const sug=[...toks.keys()].map(t=>[t,lev(t,qp)]).filter(([t,d])=>d<=Math.max(1,Math.min(2,Math.floor(qp.length/4)))).sort((a,b)=>a[1]-b[1]).slice(0,5).map(x=>x[0]);
        if(sug.length) html+=`<div class="card small">🔎 هل تقصد: ${sug.map(x=>`<a href="javascript:void 0" class="link" data-sg="${esc(x)}" dir="ltr">${esc(x)}</a>`).join(' · ')}</div>`; }
      if(!res.length) html+=`<div class="card small">لا توجد في الدروس. <button class="btn sec sm" id="dAi">🤖 اسأل المعلم عن «${esc(q)}»</button><div id="dAiO"></div></div>`;
      out.innerHTML=html;
      out.querySelectorAll('[data-sg]').forEach(a=>a.onclick=()=>{ inp.value=a.dataset.sg; run(); });
      out.querySelectorAll('[data-ol]').forEach(a=>a.onclick=()=>pbOpenLesson(+a.dataset.ol));
      const ai=out.querySelector('#dAi'); if(ai) ai.onclick=async()=>{ const o=out.querySelector('#dAiO'); o.textContent='يفكر… 🤔'; try{ const sm=await getSample(); if(!sm){ o.textContent='المعلم الذكي غير متاح الآن.'; return; }
          const t=await sm(`An Arabic-speaking beginner looks up "${q}" in a Brazilian Portuguese dictionary. If it is misspelled, give the correct spelling first. Then give: the word with its article if it is a noun (o/a), the meaning in simple Modern Standard Arabic, Arabic-letter pronunciation, and one short Brazilian example sentence with its Arabic translation. Answer in Arabic, 4-6 short lines, no dialect.`);
          o.innerHTML=typeof aiHtml==='function'?aiHtml(String(t)):esc(String(t)); }catch(e){ o.textContent='تعذّر الآن.'; } }; };
    let tm; inp.addEventListener('input',()=>{ clearTimeout(tm); tm=setTimeout(run,200); }); return run; };
  window.dictPage=function(){ const D=build(); const nw=D.filter(e=>e.kind==='w').length;
    shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">📖 القاموس</div></div><div class="stp"><input class="wi" id="dIn" dir="auto" placeholder="ابحث بالعربية أو بالبرتغالية…"><div class="small" style="margin:6px 0">${nw} كلمة من الدروس + ${D.length-nw} جملة ومثال</div><div id="dOut" class="words"></div></div>`,{full:true});
    $('#lsX').onclick=()=>history.length>1?history.back():go('home');
    pbSearchBind($('#dIn'),$('#dOut'),false); };
  /* 💪 قوّة كلماتي: بحث في كل كلمات الدروس فوق القائمة */
  const oW=window.ncWords; window.ncWords=function(){ oW.apply(this,arguments); try{ const card=document.querySelector('#view .card, .page .card')||document.querySelector('.card'); if(!card) return;
      const w=document.createElement('div'); w.innerHTML='<input class="wi" id="wsIn" dir="auto" placeholder="🔎 ابحث في كلماتك (عربي أو برتغالي)…" style="margin:6px 0"><div id="wsOut" class="words"></div>'; card.parentNode.insertBefore(w,card);
      const out=w.querySelector('#wsOut'), inp=w.querySelector('#wsIn'); inp.addEventListener('input',()=>{ card.style.display=inp.value.trim().length>=2?'none':''; }); pbSearchBind(inp,out,true); }catch(e){} };
})();
