/* kidsabc.js — 🔤🔢 (7.0.9) دروس الحروف والأرقام داخل مسار الطفل
   تُدرج بين دروس الكلام في كل مرحلة. درس الحرف: الحرف وصوته ← 3 كلمات تبدأ به ← ارسمه بإصبعك ← أي كلمة تبدأ به؟ ← اسمع واختر الحرف.
   درس الأرقام: عدّ بالترتيب على أشياء ← كم شيئًا؟ ← رتّب الأرقام. تقدّم الأطفال السابق يُنقل إلى المواضع الجديدة. */
(function(){
  /* [المرحلة، بعد الدرس رقم (في الترتيب القديم)، الدرس الجديد] */
  const INS=[[0,0,{a:'a'}],[0,1,{n:[1,3]}],[0,3,{a:'e'}],
             [1,0,{a:'i'}],[1,1,{n:[4,6]}],[1,2,{a:'o'}],
             [2,0,{a:'u'}],[2,1,{n:[7,10]}],
             [3,0,{a:'m'}],[3,1,{a:'p'}],
             [4,0,{a:'b'}],[4,1,{a:'t'}],[4,2,{n:[1,10]}],
             [5,0,{a:'d'}],[5,1,{a:'l'}]];
  /* صوت الحرف للطفل العربي */
  const SND={a:['«آ»','آذان'],e:['«إيه»','إيمان'],i:['«إي»','إيد'],o:['«أو»','أوضة'],u:['«أو» قصيرة','أوزّة'],m:['«مـ»','ماما'],p:['«پـ» مثل الباء لكن بلا صوت من الحلق','—'],b:['«بـ»','بابا'],t:['«تـ»','تفاحة'],d:['«دُ»','دار'],l:['«لـ»','ليمون']};
  const NUMOBJ=['🍎','⭐','🎈','🐟','🍌','🌸','🚗','🧸','🍓','⚽'];
  const strip=s=>String(s||'').toLowerCase().replace(/^(o|a|os|as|um|uma)\s+/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const ABC=()=>{ const u=KID_U.find(x=>x.id==='abc'); return u?u.w:[]; };
  const abcOf=ch=>ABC().find(w=>strip(w[4])[0]===ch&&w[1]===('k:L_'+ch.toUpperCase()))||ABC().find(w=>w[1]==='k:L_'+ch.toUpperCase());
  /* كلمات تبدأ بالحرف من مفردات الطفل (مثال الحرف أولًا) */
  function wordsFor(ch){ const out=[], seen={}; const add=(pt,img,ar)=>{ const k=strip(pt); if(!pt||!img||/\s|[!?.]/.test(k)||k[0]!==ch||seen[k]) return; seen[k]=1; out.push([pt,img,ar]); };
    const A=abcOf(ch); if(A) add(A[4],A[5],A[6]);
    KID_U.forEach(u=>{ if(u.id!=='abc'&&u.id!=='num') (u.w||[]).forEach(w=>add(w[0],w[1],w[2])); }); KID_PATH.forEach(S=>S.ls.forEach(L=>(L.w||[]).forEach(w=>add(w[0],w[1],w[2]))));
    return out.slice(0,3); }
  const NUMW=()=>{ const u=KID_U.find(x=>x.id==='num'); return u?u.w:[]; };
  /* بناء المسار الجديد + خريطة المواضع القديمة */
  const MAP={};
  KID_PATH.forEach((S,s)=>{ const old=S.ls.slice(), nl=[]; MAP[s]={};
    old.forEach((L,o)=>{ MAP[s][o]=nl.length; nl.push(L); INS.filter(x=>x[0]===s&&x[1]===o).forEach(x=>{ const d=x[2];
      if(d.a){ const A=abcOf(d.a); nl.push({e:A?A[1]:'🔤',t:'حرف '+d.a.toUpperCase(),abc:d.a,w:wordsFor(d.a)}); }
      else nl.push({e:'k:n'+Math.min(9,d.n[1]),t:'أعدّ من '+d.n[0]+' إلى '+d.n[1],num:d.n,w:NUMW().slice(d.n[0]-1,d.n[1])}); }); });
    S.ls=nl; });
  /* نقل تقدّم الطفل (مفاتيح «المرحلة-الدرس») إلى المواضع الجديدة مرة واحدة */
  const st0=kpSt; kpSt=function(){ const K=st0(); if(!K.v2){ const D={}; Object.keys(K.done).forEach(k=>{ const m=/^(\d+)-(\d+)$/.exec(k); if(!m) return; const s=+m[1], o=+m[2], n=MAP[s]&&MAP[s][o]; D[s+'-'+(n!=null?n:o)]=K.done[k]; }); K.done=D; K.v2=1; try{ persist(); }catch(e){} } return K; };
  /* الدروس المُدرجة قبل موضع وصل إليه الطفل لا تقفل ما بعدها */
  const op0=kpOpen; kpOpen=function(s,l){ if(op0(s,l)) return true; const K=kpSt(), S=KID_PATH[s]; if(!S||l===0) return false; for(let j=l;j<S.ls.length;j++) if(K.done[kpKey(s,j)]) return true; return false; };

  /* ===== التشغيل ===== */
  const kl0=kpLesson; kpLesson=function(s,l){ const S=KID_PATH[s], L=S&&S.ls[l]; if(!L||!(L.abc||L.num)) return kl0(s,l); if(!kpOpen(s,l)) return go('kid');
    const done=()=>{ const K=kpSt(); K.done[kpKey(s,l)]=1; kidSt().kidD=todayN(); persist(); kidShell(L.t,'','kid'); kpPraise($('#kdB'),()=>go('kid')); };
    const steps=L.abc?['letter','words','trace','start','hear']:['count','howmany','order'];
    let i=0; const next=()=>{ i++; run(); }; kpBackArm(()=>window.__kpPrev&&window.__kpPrev());
    const run=()=>{ const stp=steps[i]; if(!stp) return done(); window.__kpPrev=()=>{ if(i>0){ i--; run(); } else go('kid'); };
      kidShell(L.t,`<div class="kpprog">${steps.map((_,j)=>`<i class="${j<i?'on':j===i?'cur':''}"></i>`).join('')}</div><div id="kpA"></div>`,'kid');
      const A=$('#kpA');
      (L.abc?ABCSTEP:NUMSTEP)[stp](A,L,next); };
    run(); };

  const UP=ch=>ch.toUpperCase();
  const big=(html,col)=>`<div class="kdcard" style="padding:14px" id="kbC">${html}</div>`;
  const nextBtn=id=>`<button class="kdbig" id="${id||'kbN'}" style="margin-top:12px">←</button>`;
  const color=(w,ch)=>{ const s=String(w); const i=s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').search(/[a-z]/); return i<0?esc(s):esc(s.slice(0,i))+`<span style="color:#E65100">${esc(s[i])}</span>`+esc(s.slice(i+1)); };
  const opts=(items,cls)=>`<div class="kdopts" style="display:grid;grid-template-columns:repeat(${items.length},minmax(0,1fr));gap:8px;margin-top:12px">${items.join('')}</div>`;
  const fb=t=>{ const f=$('#kbF'); if(f) f.textContent=t; };
  const ABCSTEP={
    letter(A,L,next){ const ch=L.abc, X=abcOf(ch), nm=X?X[0]:ch, S=SND[ch]||['',''];
      A.innerHTML=big(`<div style="font-size:96px;font-weight:900;color:#E65100;line-height:1" dir="ltr">${UP(ch)} ${ch}</div><div class="kdarbig">صوته ${S[0]}${S[1]&&S[1]!=='—'?' مثل أول «'+S[1]+'»':''}</div><div class="small">🔊 المس الحرف لتسمعه</div>`)+nextBtn();
      const say=()=>{ kReplay($('#kbC')); speak(nm); }; setTimeout(say,300); $('#kbC').onclick=say; $('#kbN').onclick=next; },
    words(A,L,next){ const W=L.w.length?L.w:[];
      A.innerHTML=`<div class="kdarbig sm">كلمات تبدأ بحرف <b dir="ltr">${UP(L.abc)}</b></div>`+opts(W.map((w,q)=>`<button class="kdopt" data-q="${q}">${kImg(w[1],'kimg')}<b class="pt" dir="ltr" style="font-size:1.1rem">${color(w[0],L.abc)}</b><small>${esc(w[2])}</small></button>`))+nextBtn();
      A.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const w=W[+b.dataset.q]; kidSay(w[0],w[2]); }); let k=0; const auto=()=>{ if(k<W.length&&$('#kpA')===A){ const w=W[k++]; speak(w[0]); setTimeout(auto,1600); } }; setTimeout(auto,400); $('#kbN').onclick=next; },
    trace(A,L,next){ A.innerHTML=`<div class="kdarbig sm">✍️ ارسم الحرف بإصبعك</div><div class="kdcard" style="padding:8px;position:relative"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:170px;font-weight:900;color:#EEE;pointer-events:none" dir="ltr">${UP(L.abc)}</div><canvas id="kbCv" style="position:relative;width:100%;height:230px;touch-action:none;display:block"></canvas></div><div class="kdrow2"><button class="kdbig sec" id="kbX">🧽 امسح</button><button class="kdbig" id="kbN">←</button></div>`;
      const cv=$('#kbCv'), r=cv.getBoundingClientRect(), dp=window.devicePixelRatio||1; cv.width=r.width*dp; cv.height=r.height*dp; const g=cv.getContext('2d'); g.scale(dp,dp); g.lineWidth=14; g.lineCap='round'; g.lineJoin='round'; g.strokeStyle='#FB8C00';
      let on=false; const pt=e=>{ const b=cv.getBoundingClientRect(), t=e.touches?e.touches[0]:e; return [t.clientX-b.left,t.clientY-b.top]; };
      const st=e=>{ e.preventDefault(); on=true; const [x,y]=pt(e); g.beginPath(); g.moveTo(x,y); }, mv=e=>{ if(!on) return; e.preventDefault(); const [x,y]=pt(e); g.lineTo(x,y); g.stroke(); }, en=()=>{ on=false; };
      cv.addEventListener('touchstart',st,{passive:false}); cv.addEventListener('touchmove',mv,{passive:false}); cv.addEventListener('touchend',en); cv.addEventListener('mousedown',st); cv.addEventListener('mousemove',mv); window.addEventListener('mouseup',en);
      $('#kbX').onclick=()=>g.clearRect(0,0,cv.width,cv.height); $('#kbN').onclick=()=>{ kidCheer(1); next(); }; },
    start(A,L,next){ const ch=L.abc, mine=L.w.slice(); const others=[]; 'abcdefgilmnoprstuv'.split('').filter(c=>c!==ch).forEach(c=>{ const w=wordsFor(c)[0]; if(w) others.push(w); });
      const rounds=Math.min(2,mine.length); let r=0;
      const round=()=>{ if(r>=rounds) return next(); const ok=mine[r], ch3=shuffle([ok].concat(shuffle(others.slice()).slice(0,2)));
        A.innerHTML=`<div class="kdarbig sm">🔎 أي كلمة تبدأ بحرف <b dir="ltr">${UP(ch)}</b>؟</div>`+opts(ch3.map((w,q)=>`<button class="kdopt" data-q="${q}">${kImg(w[1],'kimg')}<small>${esc(w[2])}</small></button>`))+`<div class="kdfb" id="kbF">المس الصورة لتسمعها</div>`;
        { const X=abcOf(ch); speak(X?X[0]:ch); } A.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const w=ch3[+b.dataset.q]; speak(w[0]); if(w===ok){ b.classList.add('ok'); kidCheer(1); fb('🎉 '+w[0]); r++; setTimeout(round,1400); } else { b.classList.add('no'); fb('🤔 '+w[0]+' — اسمع أول صوت فيها'); setTimeout(()=>b.classList.remove('no'),700); } }); };
      round(); },
    hear(A,L,next){ const ch=L.abc, pool='aeioumpbtdlnsfvr'.split('').filter(c=>c!==ch); let r=0;
      const round=()=>{ if(r>=2) return next(); const c3=shuffle([ch].concat(shuffle(pool.slice()).slice(0,2))), X=abcOf(ch), nm=X?X[0]:ch;
        A.innerHTML=`<div class="kdarbig sm">🎧 اسمع واختر الحرف</div><button class="kdbig sec" id="kbS" style="margin:8px auto;display:block;width:auto;padding:10px 28px">🔊 اسمع</button>`+opts(c3.map((c,q)=>`<button class="kdopt" data-q="${q}"><b dir="ltr" style="font-size:3rem;line-height:1.2">${UP(c)}</b></button>`))+`<div class="kdfb" id="kbF"></div>`;
        const say=()=>speak(nm); setTimeout(say,300); $('#kbS').onclick=say;
        A.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const c=c3[+b.dataset.q]; if(c===ch){ b.classList.add('ok'); kidCheer(1); fb('🎉 '+UP(ch)); r++; setTimeout(round,1200); } else { b.classList.add('no'); fb('🤔 اسمع مرة أخرى'); say(); setTimeout(()=>b.classList.remove('no'),700); } }); };
      round(); }
  };
  const NUMSTEP={
    count(A,L,next){ const [a,b]=L.num, W=NUMW(); let n=a; const obj=NUMOBJ[(a-1)%NUMOBJ.length];
      const draw=()=>{ const w=W[n-1]; A.innerHTML=big(`<div style="font-size:34px;line-height:1.3;letter-spacing:2px">${obj.repeat(n)}</div>${kImg(w[1],'kimg big')}<div class="kdarbig">${esc(w[2])}</div><div class="kdw pt" dir="ltr">${esc(w[0])}</div>`)+`<div class="kdnav"><button class="kdbig sec" id="kbP">→</button><span dir="ltr">${n} / ${b}</span><button class="kdbig" id="kbN">←</button></div>`;
        const say=()=>{ kReplay($('#kbC')); speak(w[0]); }; setTimeout(say,250); $('#kbC').onclick=say; $('#kbP').onclick=()=>{ if(n>a){ n--; draw(); } else window.__kpPrev&&window.__kpPrev(); }; $('#kbN').onclick=()=>{ n++; n<=b?draw():next(); }; }; draw(); },
    howmany(A,L,next){ const [a,b]=L.num, W=NUMW(); let r=0;
      const round=()=>{ if(r>=3) return next(); const k=a+Math.floor(Math.random()*(b-a+1)), obj=NUMOBJ[Math.floor(Math.random()*NUMOBJ.length)], pool=[]; for(let x=Math.max(1,a-1);x<=Math.min(10,b+1);x++) if(x!==k) pool.push(x); const c3=shuffle([k].concat(shuffle(pool).slice(0,2)));
        A.innerHTML=`<div class="kdarbig sm">كم ${obj} هنا؟</div><div class="kdcard" style="font-size:40px;line-height:1.3;padding:12px">${obj.repeat(k)}</div>`+opts(c3.map((c,q)=>`<button class="kdopt" data-q="${q}">${kImg(W[c-1][1],'kimg')}</button>`))+`<div class="kdfb" id="kbF"></div>`;
        A.querySelectorAll('[data-q]').forEach(bt=>bt.onclick=()=>{ const c=c3[+bt.dataset.q]; speak(W[c-1][0]); if(c===k){ bt.classList.add('ok'); kidCheer(1); fb('🎉 '+W[c-1][0]+' · '+W[c-1][2]); r++; setTimeout(round,1400); } else { bt.classList.add('no'); fb('🤔 عُدّ مرة أخرى بإصبعك'); setTimeout(()=>bt.classList.remove('no'),700); } }); };
      round(); },
    order(A,L,next){ const [a,b]=L.num, W=NUMW(), seq=[]; for(let x=a;x<=b;x++) seq.push(x); const sh=shuffle(seq.slice()); let want=a;
      A.innerHTML=`<div class="kdarbig sm">🪜 المس الأرقام بالترتيب: من ${a} إلى ${b}</div><div style="display:grid;grid-template-columns:repeat(${Math.min(5,sh.length)},minmax(0,1fr));gap:8px;margin-top:12px">${sh.map(x=>`<button class="kdopt" data-x="${x}" style="padding:6px">${kImg(W[x-1][1],'kimg')}</button>`).join('')}</div><div class="kdfb" id="kbF">ابدأ بالرقم ${a}</div>`;
      A.querySelectorAll('[data-x]').forEach(bt=>bt.onclick=()=>{ const x=+bt.dataset.x; if(x===want){ speak(W[x-1][0]); bt.classList.add('ok'); bt.disabled=true; want++; fb(want<=b?'👍 والآن: '+want:'🎉 ممتاز!'); if(want>b){ kidCheer(1); setTimeout(next,1300); } } else { bt.classList.add('no'); fb('🤔 أي رقم يأتي بعد '+(want-1>=a?want-1:'البداية')+'؟'); setTimeout(()=>bt.classList.remove('no'),600); } }); }
  };
})();
