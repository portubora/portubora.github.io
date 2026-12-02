/* 🎯 اختبار تحديد المستوى (المنهج الجديد) — يبدأ من أول وحدة بالترتيب:
   1) خطوات واسعة: سؤالان من كل 10 وحدات، يتقدّم ما دام يجيب صحيحًا.
   2) تحديد دقيق: عند أول خطأ يرجع داخل المجموعة وحدةً وحدة حتى يعرف أول وحدة لا يعرفها.
   «🤷 لا أعلم» آخر اختيار دائمًا ويُحسب غير صحيح. */
function pbPlPool(){ const F=ncFlat(), U={}; F.forEach(l=>{ if(l.rev||l.all) return; l.items.forEach(it=>{ if(!it||!it.p||!it.m||it.p.replace(/[^A-Za-zÀ-ÿ]/g,'').length<2) return; (U[l.ui]=U[l.ui]||{u:l.ui,t:l.unit,ic:l.uic,it:[]}).it.push(it); }); }); return U; }
function pbPlQ(U,u,used){ const g=U[u]; if(!g||!g.it.length) return null; const fresh=g.it.filter(x=>!used.has(x.p)); const it=(fresh.length?fresh:g.it)[Math.floor(Math.random()*(fresh.length||g.it.length))]; used.add(it.p);
  const near=[]; for(let d=-6;d<=6;d++){ const h=U[u+d]; if(h) h.it.forEach(x=>{ if(x.p!==it.p&&x.m!==it.m) near.push(x); }); }
  const dis=shuffle(near).filter((x,i,a)=>a.findIndex(y=>y.m===x.m||y.p===x.p)===i).slice(0,3); const ty=['m','r','l'][Math.floor(Math.random()*3)];
  const opts=shuffle([it,...dis]); return {u, it, ty, opts, c:opts.indexOf(it)}; }
function placementPage(){
  shell('','',`<div class="lsbar"><button class="x" id="lsX">✕</button><div class="stitle" style="margin:0;flex:1">🎯 تحديد المستوى</div></div><div id="stp" class="stp"></div>`,{full:true});
  $('#lsX').onclick=()=>go(STATE.onboarded?'home':'welcome');
  const box=$('#stp'), U=pbPlPool(), units=Object.keys(U).map(Number).sort((a,b)=>a-b), LASTU=units[units.length-1], G=10;
  box.innerHTML=`<div class="center"><div class="bigemo">🎯</div><h2>اختبار تحديد المستوى</h2><p>نبدأ من أول المنهج ونتقدّم خطوة خطوة حتى نعرف بالضبط من أين تبدأ. عدد الأسئلة يتغيّر حسب مستواك (من 3 إلى 10 دقائق).</p><p><b>هذا ليس درسًا</b>، وبعده تبدأ دروسك مباشرة.</p><p class="small">لا تخمّن: إن لم تعرف الإجابة اختر <b>«🤷 لا أعلم»</b> لتكون النتيجة دقيقة.</p><button class="btn wide" id="pgo">ابدأ التقييم</button></div>`;
  $('#pgo').onclick=()=>{ const used=new Set(); let n=0, ok=0, phase=1, g=0, k=0, gu=0, miss=0, start=null;
    const groupUnits=gi=>units.filter(u=>u>=gi*G&&u<gi*G+G);
    const next=()=>{ let q=null;
      if(phase===1){ const gs=groupUnits(g); if(!gs.length){ if(g*G>LASTU){ start=LASTU+1; return done(); } g++; return next(); } q=pbPlQ(U,gs[Math.floor(Math.random()*gs.length)],used); }
      else { const gs=groupUnits(g); if(gu>=gs.length){ phase=1; g++; k=0; return next(); } q=pbPlQ(U,gs[gu],used); }
      if(!q) return done(); ask(q); };
    const answer=(q,right)=>{ n++; if(right) ok++;
      if(phase===1){ if(right){ k++; if(k>=2){ k=0; g++; } } else { phase=2; gu=0; miss=0; } }
      else { if(right){ miss=0; gu++; } else { miss++; if(miss>=2){ start=groupUnits(g)[gu]; return done(); } } }
      next(); };
    const ask=q=>{ const it=q.it, pt=s=>`<b class="pt" dir="ltr">${esc(s)}</b>`;
      const qq=q.ty==='r'?`كيف تقول «${esc(it.m)}» بالبرتغالية؟`:q.ty==='l'?'🔊 اسمع واختر المعنى':`ما معنى ${pt(it.p)}؟`;
      const lab=o=>q.ty==='r'?`<span dir="ltr">${esc(o.p)}</span>`:esc(o.m);
      box.innerHTML=`<div style="background:#FFF4CC;border-radius:10px;padding:6px 10px;text-align:center;font-weight:800;font-size:13px;margin-bottom:6px">🎯 اختبار تحديد المستوى — ليس درسًا</div><div class="small center" style="margin:4px 0 10px">السؤال ${n+1} · ${phase===1?'نتقدّم في المنهج':'نحدّد نقطة البداية بدقة'}</div>
        <div class="card" style="text-align:center;font-size:1.15rem;font-weight:800;padding:18px 12px">${qq}${q.ty==='l'?`<div><button class="btn sec" id="plSay" style="margin-top:10px">🔊 استمع مرة أخرى</button></div>`:''}</div>
        <div class="opts">${q.opts.map((o,j)=>`<button class="opt" data-pj="${j}">${lab(o)}</button>`).join('')}<button class="opt" data-pj="-1" style="border:2px dashed #B8C2BC !important;box-shadow:none !important;color:#5E6B62 !important;background:transparent !important">🤷 لا أعلم</button></div><button class="link" id="plQuit" style="display:block;margin:14px auto 0">إنهاء والبدء من الدرس الأول</button>`;
      box.querySelector('#plQuit').onclick=()=>{ curP().ncAskPl=0; STATE.onboarded=true; persist(); go('lesson-0'); };
      if(q.ty==='l'){ const say=()=>{ try{ speak(it.p); }catch(e){} }; setTimeout(say,250); box.querySelector('#plSay').onclick=say; }
      box.querySelectorAll('[data-pj]').forEach(b=>b.onclick=()=>{ box.querySelectorAll('[data-pj]').forEach(x=>x.disabled=true); answer(q,+b.dataset.pj===q.c); }); };
    const done=()=>{ if(start==null) start=0; const F=ncFlat(), L=F.find(l=>l.ui===start&&!l.rev&&!l.all), p=curP();
      p.placement={unit:start,asked:n,right:ok,at:Date.now(),v:2}; p.ncAskPl=0; STATE.onboarded=true; persist();
      const all=start>LASTU, info=U[start]||{};
      box.innerHTML=`<div class="center"><div class="bigemo">✅</div><h2>انتهى الاختبار!</h2><p class="small">${start>0&&!all?'الآن تبدأ دروسك من الوحدة '+(start+1)+'.':'الآن تبدأ دروسك.'}</p><div class="card"><div class="small">أجبت صحيحًا عن ${ok} من ${n} سؤالًا</div>
        ${all?'<p><b>ممتاز! أنت تعرف محتوى المنهج كله تقريبًا.</b></p>':start===0?'<p>نقترح أن تبدأ من <b>أول المنهج</b>، وستتقدّم بسرعة في ما تعرفه.</p>':`<p>نقترح أن تبدأ من<br><b style="font-size:1.2rem">${esc(info.ic||'')} الوحدة ${start+1}: ${esc(info.t||'')}</b>${L?`<br><span class="small">الدرس الأول فيها: ${esc(L.t)}</span>`:''}</p>`}</div>
        ${start>0&&!all?`<p class="small">ستُفتح لك الوحدات من 1 إلى ${start} كمكتملة، وتدخل كلماتها في المراجعة، ويمكنك الرجوع إليها في أي وقت.</p>`:''}
        ${start>0?`<button class="btn wide" id="ps">${all?'افتح المنهج كله':'ابدأ من الوحدة '+(start+1)}</button>`:''}<button class="btn ${start>0?'sec ':''}wide" id="p0" style="margin-top:8px">أبدأ من أول المنهج</button></div>`;
      const ps=$('#ps'); if(ps) ps.onclick=()=>{ if(typeof ncPlace==='function') ncPlace(Math.min(start,LASTU+1)); go('lesson-'+Math.min(start,LASTU)); };
      $('#p0').onclick=()=>{ curP().ncAskPl=0; persist(); go('lesson-0'); }; };
    next(); };
}
